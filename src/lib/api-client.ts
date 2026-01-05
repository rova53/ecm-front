import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';

import config from '@/config';
import { useErrorStore } from '@/store/error.store';
import { ApiError, NetworkError, extractErrorMessage } from '@/utils/error-handler';

/**
 * Client API configuré avec Axios
 */
class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: config.api.baseUrl,
            timeout: config.api.timeout,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Intercepteurs pour gérer les tokens, erreurs, etc.
        this.setupInterceptors();
    }

    private setupInterceptors() {
        // Intercepteur de requête
        this.client.interceptors.request.use(
            (config) => {
                // Ajouter le token d'authentification si disponible
                const token = localStorage.getItem('auth_token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Intercepteur de réponse
        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                // Transformer les erreurs Axios en erreurs typées
                if (error.response) {
                    // Erreur HTTP avec réponse
                    const status = error.response.status;
                    const data: any = error.response.data;
                    const message = extractErrorMessage(data);

                    // Log dans le store d'erreurs
                    const addError = useErrorStore.getState().addApiError;
                    addError(message, status, data);

                    // Gérer les erreurs d'authentification
                    if (status === 401) {
                        localStorage.removeItem('auth_token');
                        if (typeof window !== 'undefined') {
                            window.location.href = '/login';
                        }
                    }

                    // Créer une ApiError typée
                    const apiError = new ApiError(
                        message,
                        status,
                        data?.code,
                        data?.errors,
                        error.response
                    );

                    return Promise.reject(apiError);
                } else if (error.request) {
                    // Erreur réseau (pas de réponse)
                    const addError = useErrorStore.getState().addNetworkError;
                    addError('Impossible de contacter le serveur');

                    return Promise.reject(new NetworkError());
                } else {
                    // Erreur de configuration
                    const addError = useErrorStore.getState().addError;
                    addError({
                        message: error.message || 'Erreur de configuration',
                        type: 'unknown',
                        severity: 'medium',
                    });

                    return Promise.reject(error);
                }
            }
        );
    }

    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.get<T>(url, config);
        return response.data;
    }

    async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.post<T>(url, data, config);
        return response.data;
    }

    async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.put<T>(url, data, config);
        return response.data;
    }

    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.client.delete<T>(url, config);
        return response.data;
    }
}

export const apiClient = new ApiClient();
