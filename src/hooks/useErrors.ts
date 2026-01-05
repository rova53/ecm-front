import { useCallback, useEffect, useState } from 'react';
import { useErrorStore, type AppError, type ErrorType } from '@/store/error.store';
import { handleError, withErrorHandling } from '@/utils/error-handler';

/**
 * Hook pour gérer les erreurs dans un composant
 * 
 * @example
 * const { error, setError, clearError, hasError } = useErrorHandler();
 * 
 * try {
 *   await someAction();
 * } catch (err) {
 *   setError(err);
 * }
 */
export const useErrorHandler = (context?: string) => {
    const [error, setErrorState] = useState<AppError | null>(null);
    const addError = useErrorStore((state) => state.addError);
    const clearErrorById = useErrorStore((state) => state.clearError);

    const setError = useCallback(
        (err: any, options?: { showNotification?: boolean; retry?: () => void }) => {
            const errorId = handleError(err, {
                showNotification: options?.showNotification ?? true,
                context,
                retry: options?.retry,
            });

            const errorData = useErrorStore.getState().getErrorById(errorId);
            if (errorData) {
                setErrorState(errorData);
            }

            return errorId;
        },
        [context]
    );

    const clearError = useCallback(() => {
        if (error) {
            clearErrorById(error.id);
        }
        setErrorState(null);
    }, [error, clearErrorById]);

    const hasError = error !== null;

    return {
        error,
        setError,
        clearError,
        hasError,
    };
};

/**
 * Hook pour gérer les appels API avec gestion d'erreurs automatique
 * 
 * @example
 * const { execute, loading, error, data } = useApiError();
 * 
 * const handleSubmit = async () => {
 *   const result = await execute(() => apiClient.post('/endpoint', data));
 *   if (result) {
 *     // Succès
 *   }
 * };
 */
export const useApiError = <T = any>(options?: {
    showNotification?: boolean;
    context?: string;
    onSuccess?: (data: T) => void;
    onError?: (error: any) => void;
}) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<T | null>(null);
    const { error, setError, clearError } = useErrorHandler(options?.context);

    const execute = useCallback(
        async (apiCall: () => Promise<T>): Promise<T | null> => {
            setLoading(true);
            clearError();

            const result = await withErrorHandling(apiCall, {
                showNotification: options?.showNotification ?? true,
                context: options?.context,
                onError: options?.onError,
            });

            setLoading(false);

            if (result !== null) {
                setData(result);
                if (options?.onSuccess) {
                    options.onSuccess(result);
                }
            } else {
                // Récupérer la dernière erreur du store
                const errors = useErrorStore.getState().errors;
                const lastError = errors[errors.length - 1];
                if (lastError) {
                    setError(lastError);
                }
            }

            return result;
        },
        [setError, clearError, options]
    );

    const reset = useCallback(() => {
        setLoading(false);
        setData(null);
        clearError();
    }, [clearError]);

    return {
        execute,
        loading,
        error,
        data,
        reset,
        hasError: error !== null,
    };
};

/**
 * Hook pour écouter les erreurs du store
 * 
 * @example
 * const unresolvedErrors = useErrorListener('api');
 */
export const useErrorListener = (type?: ErrorType) => {
    const errors = useErrorStore((state) => state.errors);
    const [filteredErrors, setFilteredErrors] = useState<AppError[]>([]);

    useEffect(() => {
        if (type) {
            setFilteredErrors(errors.filter((e) => e.type === type && !e.resolved));
        } else {
            setFilteredErrors(errors.filter((e) => !e.resolved));
        }
    }, [errors, type]);

    return filteredErrors;
};

/**
 * Hook pour obtenir les statistiques d'erreurs
 * 
 * @example
 * const stats = useErrorStats();
 * console.log(`Total errors: ${stats.total}`);
 */
export const useErrorStats = () => {
    const getStats = useErrorStore((state) => state.getStats);
    const [stats, setStats] = useState(getStats());

    useEffect(() => {
        setStats(getStats());
    }, [getStats]);

    return stats;
};

/**
 * Hook pour retry automatique en cas d'erreur
 * 
 * @example
 * const { execute, retryCount } = useRetry(fetchData, { maxRetries: 3, delay: 1000 });
 */
export const useRetry = <T = any>(
    fn: () => Promise<T>,
    options?: {
        maxRetries?: number;
        delay?: number;
        onRetry?: (attempt: number) => void;
        onMaxRetriesReached?: () => void;
    }
) => {
    const maxRetries = options?.maxRetries ?? 3;
    const delay = options?.delay ?? 1000;
    const [retryCount, setRetryCount] = useState(0);
    const [isRetrying, setIsRetrying] = useState(false);
    const { execute, loading, error, data } = useApiError<T>();

    const executeWithRetry = useCallback(async (): Promise<T | null> => {
        let attempt = 0;

        while (attempt <= maxRetries) {
            const result = await execute(fn);

            if (result !== null) {
                setRetryCount(0);
                return result;
            }

            attempt++;

            if (attempt <= maxRetries) {
                setRetryCount(attempt);
                setIsRetrying(true);

                if (options?.onRetry) {
                    options.onRetry(attempt);
                }

                // Attendre avant de réessayer
                await new Promise((resolve) => setTimeout(resolve, delay * attempt));
            }
        }

        setIsRetrying(false);

        if (options?.onMaxRetriesReached) {
            options.onMaxRetriesReached();
        }

        return null;
    }, [fn, execute, maxRetries, delay, options]);

    return {
        execute: executeWithRetry,
        loading,
        error,
        data,
        retryCount,
        isRetrying,
    };
};

/**
 * Hook pour gérer les erreurs de validation de formulaire
 * 
 * @example
 * const { errors, setFieldError, clearFieldError, hasFieldError } = useValidationErrors();
 */
export const useValidationErrors = () => {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const setFieldError = useCallback((field: string, message: string) => {
        setErrors((prev) => ({ ...prev, [field]: message }));
    }, []);

    const clearFieldError = useCallback((field: string) => {
        setErrors((prev) => {
            const newErrors = { ...prev };
            delete newErrors[field];
            return newErrors;
        });
    }, []);

    const clearAllErrors = useCallback(() => {
        setErrors({});
    }, []);

    const hasFieldError = useCallback(
        (field: string) => {
            return field in errors;
        },
        [errors]
    );

    const getFieldError = useCallback(
        (field: string) => {
            return errors[field];
        },
        [errors]
    );

    const hasErrors = Object.keys(errors).length > 0;

    return {
        errors,
        setFieldError,
        clearFieldError,
        clearAllErrors,
        hasFieldError,
        getFieldError,
        hasErrors,
    };
};

/**
 * Hook pour gérer les timeouts avec gestion d'erreur
 * 
 * @example
 * const result = useTimeout(() => fetchData(), 5000);
 */
export const useTimeout = <T = any>(
    fn: () => Promise<T>,
    timeout: number,
    options?: {
        onTimeout?: () => void;
    }
) => {
    const { execute, loading, error, data } = useApiError<T>();

    const executeWithTimeout = useCallback(async (): Promise<T | null> => {
        const timeoutPromise = new Promise<null>((_, reject) => {
            setTimeout(() => {
                reject(new Error(`L'opération a dépassé le délai de ${timeout}ms`));
                if (options?.onTimeout) {
                    options.onTimeout();
                }
            }, timeout);
        });

        try {
            return await Promise.race([execute(fn), timeoutPromise]);
        } catch (err) {
            return null;
        }
    }, [fn, execute, timeout, options]);

    return {
        execute: executeWithTimeout,
        loading,
        error,
        data,
    };
};

export default {
    useErrorHandler,
    useApiError,
    useErrorListener,
    useErrorStats,
    useRetry,
    useValidationErrors,
    useTimeout,
};
