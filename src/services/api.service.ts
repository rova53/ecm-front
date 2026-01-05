import { AxiosRequestConfig } from 'axios';
import { apiClient } from '@/lib/api-client';

/**
 * Interface pour la pagination
 */
export interface PaginationParams {
    page?: number;
    limit?: number;
    offset?: number;
}

/**
 * Interface pour les filtres
 */
export interface FilterParams {
    [key: string]: string | number | boolean | string[] | number[] | undefined;
}

/**
 * Interface pour le tri
 */
export interface SortParams {
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

/**
 * Interface pour les paramètres de requête
 */
export interface QueryParams extends PaginationParams, SortParams {
    search?: string;
    filters?: FilterParams;
}

/**
 * Interface pour la réponse paginée
 */
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

/**
 * Interface pour la réponse API standard
 */
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    errors?: Record<string, string[]>;
    meta?: Record<string, unknown>;
}

/**
 * Options pour le cache
 */
interface CacheOptions {
    ttl?: number; // Time to live en ms
    key?: string; // Clé de cache personnalisée
}

/**
 * Options pour le retry
 */
interface RetryOptions {
    maxRetries?: number;
    retryDelay?: number;
    retryableStatuses?: number[];
}

/**
 * Cache simple en mémoire
 */
class SimpleCache {
    private cache: Map<string, { data: any; timestamp: number; ttl: number }> = new Map();

    set(key: string, data: any, ttl: number = 5 * 60 * 1000) {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
            ttl,
        });
    }

    get(key: string): any | null {
        const entry = this.cache.get(key);
        if (!entry) return null;

        const isExpired = Date.now() - entry.timestamp > entry.ttl;
        if (isExpired) {
            this.cache.delete(key);
            return null;
        }

        return entry.data;
    }

    invalidate(pattern?: string) {
        if (!pattern) {
            this.cache.clear();
            return;
        }

        // Invalider les clés correspondant au pattern
        const keysToDelete: string[] = [];
        this.cache.forEach((_, key) => {
            if (key.includes(pattern)) {
                keysToDelete.push(key);
            }
        });
        keysToDelete.forEach((key) => this.cache.delete(key));
    }
}

const cache = new SimpleCache();

/**
 * Service API générique avec support CRUD, pagination, cache, retry
 */
export class BaseApiService<T = any> {
    protected endpoint: string;
    protected cacheEnabled: boolean;
    protected defaultCacheTTL: number;

    constructor(endpoint: string, cacheEnabled = false, cacheTTL = 5 * 60 * 1000) {
        this.endpoint = endpoint;
        this.cacheEnabled = cacheEnabled;
        this.defaultCacheTTL = cacheTTL;
    }

    /**
     * Construire l'URL avec les query params
     */
    protected buildUrl(path: string = '', params?: QueryParams): string {
        const url = `${this.endpoint}${path}`;
        if (!params) return url;

        const queryParams = new URLSearchParams();

        // Pagination
        if (params.page) queryParams.append('page', params.page.toString());
        if (params.limit) queryParams.append('limit', params.limit.toString());
        if (params.offset) queryParams.append('offset', params.offset.toString());

        // Tri
        if (params.sortBy) queryParams.append('sortBy', params.sortBy);
        if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);

        // Recherche
        if (params.search) queryParams.append('search', params.search);

        // Filtres
        if (params.filters) {
            Object.entries(params.filters).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    if (Array.isArray(value)) {
                        value.forEach((v) => queryParams.append(`${key}[]`, v.toString()));
                    } else {
                        queryParams.append(key, value.toString());
                    }
                }
            });
        }

        const query = queryParams.toString();
        return query ? `${url}?${query}` : url;
    }

    /**
     * Générer une clé de cache
     */
    protected getCacheKey(method: string, url: string, data?: any): string {
        const dataKey = data ? JSON.stringify(data) : '';
        return `${method}:${url}:${dataKey}`;
    }

    /**
     * GET - Récupérer une ressource
     */
    async get(id: string | number, config?: AxiosRequestConfig): Promise<T> {
        const url = `${this.endpoint}/${id}`;
        return apiClient.get<T>(url, config);
    }

    /**
     * GET ALL - Récupérer toutes les ressources
     */
    async getAll(params?: QueryParams, config?: AxiosRequestConfig): Promise<T[]> {
        const url = this.buildUrl('', params);
        const cacheKey = this.getCacheKey('GET', url);

        // Vérifier le cache
        if (this.cacheEnabled) {
            const cached = cache.get(cacheKey);
            if (cached) return cached;
        }

        const data = await apiClient.get<T[]>(url, config);

        // Mettre en cache
        if (this.cacheEnabled) {
            cache.set(cacheKey, data, this.defaultCacheTTL);
        }

        return data;
    }

    /**
     * GET PAGINATED - Récupérer les ressources avec pagination
     */
    async getPaginated(
        params?: QueryParams,
        config?: AxiosRequestConfig
    ): Promise<PaginatedResponse<T>> {
        const url = this.buildUrl('', params);
        const cacheKey = this.getCacheKey('GET', url);

        // Vérifier le cache
        if (this.cacheEnabled) {
            const cached = cache.get(cacheKey);
            if (cached) return cached;
        }

        const response = await apiClient.get<PaginatedResponse<T>>(url, config);

        // Mettre en cache
        if (this.cacheEnabled) {
            cache.set(cacheKey, response, this.defaultCacheTTL);
        }

        return response;
    }

    /**
     * POST - Créer une ressource
     */
    async create(data: Partial<T>, config?: AxiosRequestConfig): Promise<T> {
        const response = await apiClient.post<ApiResponse<T>>(this.endpoint, data, config);

        // Invalider le cache
        if (this.cacheEnabled) {
            cache.invalidate(this.endpoint);
        }

        return response.data;
    }

    /**
     * PUT - Mettre à jour une ressource
     */
    async update(
        id: string | number,
        data: Partial<T>,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const url = `${this.endpoint}/${id}`;
        const response = await apiClient.put<ApiResponse<T>>(url, data, config);

        // Invalider le cache
        if (this.cacheEnabled) {
            cache.invalidate(this.endpoint);
        }

        return response.data;
    }

    /**
     * PATCH - Mettre à jour partiellement une ressource
     */
    async patch(
        id: string | number,
        data: Partial<T>,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const url = `${this.endpoint}/${id}`;
        const response = await apiClient.post<ApiResponse<T>>(url, data, {
            ...config,
            headers: { ...config?.headers, 'X-HTTP-Method-Override': 'PATCH' },
        });

        // Invalider le cache
        if (this.cacheEnabled) {
            cache.invalidate(this.endpoint);
        }

        return response.data;
    }

    /**
     * DELETE - Supprimer une ressource
     */
    async delete(id: string | number, config?: AxiosRequestConfig): Promise<void> {
        const url = `${this.endpoint}/${id}`;
        await apiClient.delete(url, config);

        // Invalider le cache
        if (this.cacheEnabled) {
            cache.invalidate(this.endpoint);
        }
    }

    /**
     * DELETE MANY - Supprimer plusieurs ressources
     */
    async deleteMany(ids: (string | number)[], config?: AxiosRequestConfig): Promise<void> {
        await apiClient.post(`${this.endpoint}/bulk-delete`, { ids }, config);

        // Invalider le cache
        if (this.cacheEnabled) {
            cache.invalidate(this.endpoint);
        }
    }

    /**
     * SEARCH - Rechercher des ressources
     */
    async search(query: string, params?: QueryParams, config?: AxiosRequestConfig): Promise<T[]> {
        const url = this.buildUrl('/search', { ...params, search: query });
        return apiClient.get<T[]>(url, config);
    }

    /**
     * COUNT - Compter les ressources
     */
    async count(filters?: FilterParams, config?: AxiosRequestConfig): Promise<number> {
        const url = this.buildUrl('/count', { filters });
        const response = await apiClient.get<{ count: number }>(url, config);
        return response.count;
    }

    /**
     * EXISTS - Vérifier l'existence d'une ressource
     */
    async exists(id: string | number, config?: AxiosRequestConfig): Promise<boolean> {
        try {
            await this.get(id, config);
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Invalider le cache
     */
    invalidateCache(pattern?: string) {
        cache.invalidate(pattern || this.endpoint);
    }

    /**
     * Exécuter une requête avec retry
     */
    async withRetry<R>(
        fn: () => Promise<R>,
        options: RetryOptions = {}
    ): Promise<R> {
        const {
            maxRetries = 3,
            retryDelay = 1000,
            retryableStatuses = [408, 429, 500, 502, 503, 504],
        } = options;

        let lastError: any;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                return await fn();
            } catch (error: any) {
                lastError = error;

                // Ne pas retry si ce n'est pas une erreur retryable
                const isRetryable = error.status && retryableStatuses.includes(error.status);
                if (!isRetryable || attempt === maxRetries) {
                    throw error;
                }

                // Attendre avant de retry (backoff exponentiel)
                const delay = retryDelay * Math.pow(2, attempt);
                await new Promise((resolve) => setTimeout(resolve, delay));
            }
        }

        throw lastError;
    }
}

/**
 * Helper pour créer une instance de service
 */
export function createApiService<T>(
    endpoint: string,
    cacheEnabled = false,
    cacheTTL?: number
): BaseApiService<T> {
    return new BaseApiService<T>(endpoint, cacheEnabled, cacheTTL);
}

/**
 * Export du cache pour usage externe
 */
export { cache };
