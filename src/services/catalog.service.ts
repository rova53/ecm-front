import { apiClient } from '@/lib/api-client';
import { BaseApiService, ApiResponse, QueryParams, PaginatedResponse } from './api.service';
import { Product } from '@/types';

/**
 * Interfaces pour le catalogue
 */

export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    parentId?: string;
    children?: Category[];
    productsCount?: number;
    order?: number;
    isActive?: boolean;
}

export interface ProductFilters extends Record<string, string | number | boolean | string[] | number[] | undefined> {
    categoryId?: string;
    categorySlug?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    brands?: string[];
    colors?: string[];
    sizes?: string[];
    tags?: string[];
    rating?: number;
    featured?: boolean;
    onSale?: boolean;
}

export interface ProductSearchParams extends QueryParams {
    filters?: ProductFilters;
}

export interface FacetValue {
    value: string;
    count: number;
    selected?: boolean;
}

export interface Facet {
    name: string;
    label: string;
    type: 'checkbox' | 'range' | 'radio' | 'color' | 'size';
    values: FacetValue[];
}

export interface ProductSearchResult {
    products: Product[];
    facets: Facet[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
    sort: {
        sortBy: string;
        sortOrder: 'asc' | 'desc';
    };
}

export interface Brand {
    id: string;
    name: string;
    slug: string;
    logo?: string;
    description?: string;
    isActive?: boolean;
}

export interface ProductReview {
    id: string;
    productId: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    rating: number;
    title: string;
    comment: string;
    images?: string[];
    helpful?: number;
    verified?: boolean;
    createdAt: string;
}

export interface CreateReviewData {
    productId: string;
    rating: number;
    title: string;
    comment: string;
    images?: string[];
}

/**
 * Service Produits
 */
class ProductApiService extends BaseApiService<Product> {
    constructor() {
        // Cache activé pour les produits avec TTL de 10 minutes
        super('/products', true, 10 * 60 * 1000);
    }

    /**
     * Recherche avancée de produits avec filtres et facettes
     */
    async searchProducts(params: ProductSearchParams): Promise<ProductSearchResult> {
        const url = this.buildUrl('/search', params as QueryParams);
        const response = await apiClient.get<ApiResponse<ProductSearchResult>>(url);
        return response.data;
    }

    /**
     * Récupérer un produit par slug
     */
    async getBySlug(slug: string): Promise<Product> {
        const response = await apiClient.get<ApiResponse<Product>>(
            `${this.endpoint}/slug/${slug}`
        );
        return response.data;
    }

    /**
     * Récupérer les produits en vedette
     */
    async getFeaturedProducts(limit = 8): Promise<Product[]> {
        const params: QueryParams = { limit, filters: { featured: true } };
        return this.getAll(params);
    }

    /**
     * Récupérer les nouveaux produits
     */
    async getNewProducts(limit = 12): Promise<Product[]> {
        const params: QueryParams = {
            limit,
            sortBy: 'createdAt',
            sortOrder: 'desc'
        };
        return this.getAll(params);
    }

    /**
     * Récupérer les produits en promotion
     */
    async getOnSaleProducts(limit = 12): Promise<Product[]> {
        const params: QueryParams = { limit, filters: { onSale: true } };
        return this.getAll(params);
    }

    /**
     * Récupérer les produits similaires
     */
    async getSimilarProducts(productId: string, limit = 4): Promise<Product[]> {
        const response = await apiClient.get<ApiResponse<Product[]>>(
            `${this.endpoint}/${productId}/similar`,
            { params: { limit } }
        );
        return response.data;
    }

    /**
     * Récupérer les produits fréquemment achetés ensemble
     */
    async getFrequentlyBoughtTogether(productId: string, limit = 3): Promise<Product[]> {
        const response = await apiClient.get<ApiResponse<Product[]>>(
            `${this.endpoint}/${productId}/frequently-bought-together`,
            { params: { limit } }
        );
        return response.data;
    }

    /**
     * Récupérer les avis d'un produit
     */
    async getProductReviews(
        productId: string,
        params?: QueryParams
    ): Promise<PaginatedResponse<ProductReview>> {
        const url = this.buildUrl(`/${productId}/reviews`, params);
        return apiClient.get<PaginatedResponse<ProductReview>>(url);
    }

    /**
     * Créer un avis produit
     */
    async createReview(data: CreateReviewData): Promise<ProductReview> {
        const response = await apiClient.post<ApiResponse<ProductReview>>(
            `${this.endpoint}/${data.productId}/reviews`,
            data
        );
        return response.data;
    }

    /**
     * Marquer un avis comme utile
     */
    async markReviewHelpful(productId: string, reviewId: string): Promise<void> {
        await apiClient.post(`${this.endpoint}/${productId}/reviews/${reviewId}/helpful`);
    }

    /**
     * Vérifier la disponibilité du stock
     */
    async checkStock(productId: string, quantity = 1): Promise<{ available: boolean; stock: number }> {
        const response = await apiClient.get<ApiResponse<{ available: boolean; stock: number }>>(
            `${this.endpoint}/${productId}/stock`,
            { params: { quantity } }
        );
        return response.data;
    }

    /**
     * Obtenir la fourchette de prix pour les filtres
     */
    async getPriceRange(filters?: ProductFilters): Promise<{ min: number; max: number }> {
        const response = await apiClient.get<ApiResponse<{ min: number; max: number }>>(
            `${this.endpoint}/price-range`,
            { params: filters }
        );
        return response.data;
    }
}

/**
 * Service Catégories
 */
class CategoryApiService extends BaseApiService<Category> {
    constructor() {
        // Cache activé pour les catégories avec TTL de 30 minutes
        super('/categories', true, 30 * 60 * 1000);
    }

    /**
     * Récupérer toutes les catégories avec hiérarchie
     */
    async getTree(): Promise<Category[]> {
        const cacheKey = this.getCacheKey('GET', `${this.endpoint}/tree`);

        // Vérifier le cache
        if (this.cacheEnabled) {
            const cached = (this as any).cache?.get(cacheKey);
            if (cached) return cached;
        }

        const response = await apiClient.get<ApiResponse<Category[]>>(`${this.endpoint}/tree`);

        // Mettre en cache
        if (this.cacheEnabled && response.data) {
            (this as any).cache?.set(cacheKey, response.data, this.defaultCacheTTL);
        }

        return response.data;
    }

    /**
     * Récupérer une catégorie par slug
     */
    async getBySlug(slug: string): Promise<Category> {
        const response = await apiClient.get<ApiResponse<Category>>(
            `${this.endpoint}/slug/${slug}`
        );
        return response.data;
    }

    /**
     * Récupérer les catégories principales (sans parent)
     */
    async getRootCategories(): Promise<Category[]> {
        const response = await apiClient.get<ApiResponse<Category[]>>(
            `${this.endpoint}/root`
        );
        return response.data;
    }

    /**
     * Récupérer les sous-catégories d'une catégorie
     */
    async getChildren(categoryId: string): Promise<Category[]> {
        const response = await apiClient.get<ApiResponse<Category[]>>(
            `${this.endpoint}/${categoryId}/children`
        );
        return response.data;
    }

    /**
     * Récupérer le breadcrumb d'une catégorie
     */
    async getBreadcrumb(categoryId: string): Promise<Category[]> {
        const response = await apiClient.get<ApiResponse<Category[]>>(
            `${this.endpoint}/${categoryId}/breadcrumb`
        );
        return response.data;
    }
}

/**
 * Service Marques
 */
class BrandApiService extends BaseApiService<Brand> {
    constructor() {
        // Cache activé pour les marques avec TTL de 1 heure
        super('/brands', true, 60 * 60 * 1000);
    }

    /**
     * Récupérer une marque par slug
     */
    async getBySlug(slug: string): Promise<Brand> {
        const response = await apiClient.get<ApiResponse<Brand>>(
            `${this.endpoint}/slug/${slug}`
        );
        return response.data;
    }

    /**
     * Récupérer les produits d'une marque
     */
    async getBrandProducts(
        brandId: string,
        params?: QueryParams
    ): Promise<PaginatedResponse<Product>> {
        const url = this.buildUrl(`/${brandId}/products`, params);
        return apiClient.get<PaginatedResponse<Product>>(url);
    }

    /**
     * Récupérer les marques populaires
     */
    async getPopularBrands(limit = 10): Promise<Brand[]> {
        const response = await apiClient.get<ApiResponse<Brand[]>>(
            `${this.endpoint}/popular`,
            { params: { limit } }
        );
        return response.data;
    }
}

// Export singletons
export const productApi = new ProductApiService();
export const categoryApi = new CategoryApiService();
export const brandApi = new BrandApiService();
