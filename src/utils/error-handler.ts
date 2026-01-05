import { useErrorStore } from '@/store/error.store';
import { useNotificationStore } from '@/store/notification.store';

export interface ApiErrorResponse {
    message: string;
    code?: string | number;
    errors?: Record<string, string[]>;
    status?: number;
}

/**
 * Classe d'erreur API personnalisée
 */
export class ApiError extends Error {
    status: number;
    code?: string | number;
    errors?: Record<string, string[]>;
    response?: any;

    constructor(
        message: string,
        status: number,
        code?: string | number,
        errors?: Record<string, string[]>,
        response?: any
    ) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.code = code;
        this.errors = errors;
        this.response = response;
    }
}

/**
 * Classe d'erreur réseau
 */
export class NetworkError extends Error {
    constructor(message = 'Erreur de connexion réseau') {
        super(message);
        this.name = 'NetworkError';
    }
}

/**
 * Classe d'erreur de validation
 */
export class ValidationError extends Error {
    field?: string;
    errors?: Record<string, string[]>;

    constructor(message: string, field?: string, errors?: Record<string, string[]>) {
        super(message);
        this.name = 'ValidationError';
        this.field = field;
        this.errors = errors;
    }
}

/**
 * Extraire le message d'erreur d'une réponse API
 */
export const extractErrorMessage = (error: any): string => {
    if (typeof error === 'string') {
        return error;
    }

    if (error?.response?.data?.message) {
        return error.response.data.message;
    }

    if (error?.response?.data?.error) {
        return error.response.data.error;
    }

    if (error?.message) {
        return error.message;
    }

    return 'Une erreur inattendue est survenue';
};

/**
 * Déterminer le type d'erreur
 */
export const getErrorType = (error: any): 'api' | 'network' | 'validation' | 'auth' | 'unknown' => {
    if (error instanceof ApiError) {
        if (error.status === 401 || error.status === 403) {
            return 'auth';
        }
        if (error.status === 422 || error.status === 400) {
            return 'validation';
        }
        return 'api';
    }

    if (error instanceof NetworkError || error?.code === 'NETWORK_ERROR') {
        return 'network';
    }

    if (error instanceof ValidationError) {
        return 'validation';
    }

    if (error?.response?.status === 401 || error?.response?.status === 403) {
        return 'auth';
    }

    return 'unknown';
};

/**
 * Traiter une erreur et l'ajouter au store
 */
export const handleError = (
    error: any,
    options?: {
        showNotification?: boolean;
        context?: string;
        retry?: () => void | Promise<void>;
    }
): string => {
    const { showNotification = true, context, retry } = options || {};

    const message = extractErrorMessage(error);
    const type = getErrorType(error);
    const addError = useErrorStore.getState().addError;

    // Ajouter au store d'erreurs
    const errorId = addError({
        message,
        type,
        severity: error?.severity || 'medium',
        code: error?.status || error?.code,
        details: error?.response?.data || error?.errors,
        stack: error?.stack,
        context: {
            ...error?.context,
            component: context,
        },
        retry,
    });

    // Afficher une notification si demandé
    if (showNotification && typeof window !== 'undefined') {
        const addNotification = useNotificationStore.getState().addNotification;
        addNotification(message, { type: 'error', duration: 5000 });
    }

    return errorId;
};

/**
 * Wrapper pour les appels API avec gestion d'erreurs
 */
export const withErrorHandling = async <T>(
    apiCall: () => Promise<T>,
    options?: {
        showNotification?: boolean;
        context?: string;
        onError?: (error: any) => void;
        retry?: () => void | Promise<void>;
    }
): Promise<T | null> => {
    try {
        return await apiCall();
    } catch (error: any) {
        const errorId = handleError(error, {
            showNotification: options?.showNotification,
            context: options?.context,
            retry: options?.retry,
        });

        if (options?.onError) {
            options.onError(error);
        }

        // Retourner null en cas d'erreur
        return null;
    }
};

/**
 * Intercepteur fetch pour gérer les erreurs HTTP
 */
export const createErrorInterceptor = (originalFetch: typeof fetch) => {
    return async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        try {
            const response = await originalFetch(input, init);

            // Si la réponse n'est pas OK, lancer une erreur
            if (!response.ok) {
                let errorData: ApiErrorResponse;

                try {
                    errorData = await response.clone().json();
                } catch {
                    errorData = {
                        message: response.statusText || 'Erreur inconnue',
                        status: response.status,
                    };
                }

                throw new ApiError(
                    errorData.message,
                    response.status,
                    errorData.code,
                    errorData.errors,
                    errorData
                );
            }

            return response;
        } catch (error: any) {
            // Erreur réseau
            if (!error.status && error.name !== 'ApiError') {
                throw new NetworkError();
            }

            throw error;
        }
    };
};

/**
 * Traduire les codes d'erreur HTTP en messages utilisateur
 */
export const getHttpErrorMessage = (statusCode: number): string => {
    const messages: Record<number, string> = {
        400: 'Requête invalide',
        401: 'Non autorisé - Veuillez vous connecter',
        403: 'Accès refusé',
        404: 'Ressource non trouvée',
        408: 'Délai d\'attente dépassé',
        422: 'Données de validation invalides',
        429: 'Trop de requêtes - Veuillez réessayer plus tard',
        500: 'Erreur serveur interne',
        502: 'Passerelle incorrecte',
        503: 'Service temporairement indisponible',
        504: 'Délai d\'attente de la passerelle dépassé',
    };

    return messages[statusCode] || `Erreur HTTP ${statusCode}`;
};

/**
 * Vérifier si une erreur peut être retentée
 */
export const isRetryableError = (error: any): boolean => {
    if (error instanceof NetworkError) {
        return true;
    }

    if (error instanceof ApiError) {
        // Erreurs serveur (5xx) peuvent être retentées
        return error.status >= 500 && error.status < 600;
    }

    return false;
};

/**
 * Logger les erreurs en production (peut être envoyé à un service externe)
 */
export const logErrorToService = (error: any, context?: any): void => {
    if (process.env.NODE_ENV === 'production') {
        // TODO: Envoyer à un service de logging (Sentry, LogRocket, etc.)
        console.error('[Error Service]', {
            message: extractErrorMessage(error),
            type: getErrorType(error),
            timestamp: new Date().toISOString(),
            context,
            userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'N/A',
        });
    }
};
