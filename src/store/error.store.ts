import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';
export type ErrorType = 'api' | 'validation' | 'network' | 'auth' | 'unknown';

export interface AppError {
    id: string;
    message: string;
    type: ErrorType;
    severity: ErrorSeverity;
    code?: string | number;
    details?: any;
    timestamp: number;
    stack?: string;
    context?: {
        url?: string;
        method?: string;
        statusCode?: number;
        component?: string;
        action?: string;
    };
    resolved?: boolean;
    retry?: () => void | Promise<void>;
}

interface ErrorState {
    // État actuel
    errors: AppError[];
    currentError: AppError | null;
    isErrorBoundaryActive: boolean;

    // Statistiques
    totalErrors: number;
    errorsByType: Record<ErrorType, number>;

    // Actions
    addError: (error: Omit<AppError, 'id' | 'timestamp'>) => string;
    removeError: (id: string) => void;
    clearError: (id: string) => void;
    clearAllErrors: () => void;
    markAsResolved: (id: string) => void;

    // Erreurs API spécifiques
    addApiError: (
        message: string,
        statusCode?: number,
        details?: any,
        retry?: () => void | Promise<void>
    ) => string;

    // Erreurs de validation
    addValidationError: (message: string, field?: string) => string;

    // Erreurs réseau
    addNetworkError: (message?: string) => string;

    // Erreurs d'authentification
    addAuthError: (message: string, code?: string) => string;

    // Error Boundary
    setErrorBoundary: (active: boolean, error?: AppError) => void;

    // Utilitaires
    getErrorById: (id: string) => AppError | undefined;
    getErrorsByType: (type: ErrorType) => AppError[];
    getUnresolvedErrors: () => AppError[];
    hasUnresolvedErrors: () => boolean;
    getStats: () => {
        total: number;
        byType: Record<ErrorType, number>;
        bySeverity: Record<ErrorSeverity, number>;
        unresolved: number;
    };
}

// Générateur d'ID unique
const generateId = () => `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Déterminer la sévérité selon le type et le contexte
const determineSeverity = (type: ErrorType, statusCode?: number): ErrorSeverity => {
    if (type === 'auth') return 'high';
    if (type === 'network') return 'medium';
    if (type === 'validation') return 'low';

    if (statusCode) {
        if (statusCode >= 500) return 'critical';
        if (statusCode >= 400) return 'medium';
    }

    return 'medium';
};

export const useErrorStore = create<ErrorState>()(
    devtools(
        (set, get) => ({
            errors: [],
            currentError: null,
            isErrorBoundaryActive: false,
            totalErrors: 0,
            errorsByType: {
                api: 0,
                validation: 0,
                network: 0,
                auth: 0,
                unknown: 0,
            },

            addError: (errorData) => {
                const id = generateId();
                const error: AppError = {
                    ...errorData,
                    id,
                    timestamp: Date.now(),
                    resolved: false,
                };

                set(
                    (state) => ({
                        errors: [...state.errors, error],
                        currentError: error,
                        totalErrors: state.totalErrors + 1,
                        errorsByType: {
                            ...state.errorsByType,
                            [error.type]: state.errorsByType[error.type] + 1,
                        },
                    }),
                    false,
                    'error/add'
                );

                // Log en console en développement
                if (process.env.NODE_ENV === 'development') {
                    console.error(`[${error.type.toUpperCase()}] ${error.message}`, error);
                }

                // Auto-nettoyage des erreurs après 5 minutes
                setTimeout(() => {
                    get().removeError(id);
                }, 5 * 60 * 1000);

                return id;
            },

            removeError: (id) => {
                set(
                    (state) => ({
                        errors: state.errors.filter((e) => e.id !== id),
                        currentError: state.currentError?.id === id ? null : state.currentError,
                    }),
                    false,
                    'error/remove'
                );
            },

            clearError: (id) => {
                get().removeError(id);
            },

            clearAllErrors: () => {
                set(
                    {
                        errors: [],
                        currentError: null,
                    },
                    false,
                    'error/clearAll'
                );
            },

            markAsResolved: (id) => {
                set(
                    (state) => ({
                        errors: state.errors.map((e) =>
                            e.id === id ? { ...e, resolved: true } : e
                        ),
                    }),
                    false,
                    'error/resolve'
                );
            },

            addApiError: (message, statusCode, details, retry) => {
                const severity = determineSeverity('api', statusCode);

                return get().addError({
                    message,
                    type: 'api',
                    severity,
                    code: statusCode,
                    details,
                    retry,
                    context: {
                        statusCode,
                    },
                });
            },

            addValidationError: (message, field) => {
                return get().addError({
                    message,
                    type: 'validation',
                    severity: 'low',
                    details: { field },
                });
            },

            addNetworkError: (message = 'Erreur de connexion réseau') => {
                return get().addError({
                    message,
                    type: 'network',
                    severity: 'medium',
                    code: 'NETWORK_ERROR',
                });
            },

            addAuthError: (message, code) => {
                return get().addError({
                    message,
                    type: 'auth',
                    severity: 'high',
                    code: code || 'AUTH_ERROR',
                });
            },

            setErrorBoundary: (active, error) => {
                set(
                    {
                        isErrorBoundaryActive: active,
                        currentError: error || null,
                    },
                    false,
                    'error/boundary'
                );
            },

            getErrorById: (id) => {
                return get().errors.find((e) => e.id === id);
            },

            getErrorsByType: (type) => {
                return get().errors.filter((e) => e.type === type);
            },

            getUnresolvedErrors: () => {
                return get().errors.filter((e) => !e.resolved);
            },

            hasUnresolvedErrors: () => {
                return get().errors.some((e) => !e.resolved);
            },

            getStats: () => {
                const state = get();
                const bySeverity = state.errors.reduce(
                    (acc, err) => {
                        acc[err.severity] = (acc[err.severity] || 0) + 1;
                        return acc;
                    },
                    {} as Record<ErrorSeverity, number>
                );

                return {
                    total: state.totalErrors,
                    byType: state.errorsByType,
                    bySeverity,
                    unresolved: state.getUnresolvedErrors().length,
                };
            },
        }),
        {
            name: 'ErrorStore',
            enabled: process.env.NODE_ENV === 'development',
        }
    )
);
