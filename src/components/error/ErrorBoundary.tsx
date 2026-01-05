'use client';

import React, { Component, ReactNode, ErrorInfo } from 'react';
import { useErrorStore } from '@/store/error.store';

interface Props {
    children: ReactNode;
    fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode);
    onError?: (error: Error, errorInfo: ErrorInfo) => void;
    resetKeys?: any[];
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

/**
 * Error Boundary pour capturer les erreurs React
 * 
 * @example
 * <ErrorBoundary>
 *   <MyComponent />
 * </ErrorBoundary>
 * 
 * @example
 * <ErrorBoundary fallback={(error, reset) => (
 *   <div>
 *     <h1>Une erreur est survenue</h1>
 *     <button onClick={reset}>Réessayer</button>
 *   </div>
 * )}>
 *   <MyComponent />
 * </ErrorBoundary>
 */
class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
            errorInfo: null,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        // Log l'erreur dans le store
        useErrorStore.getState().addError({
            message: error.message,
            type: 'unknown',
            severity: 'critical',
            stack: error.stack,
            details: errorInfo,
            context: {
                component: errorInfo.componentStack ?? undefined,
            },
        });

        // Log en console
        console.error('ErrorBoundary caught an error:', error, errorInfo);

        // Callback personnalisé
        if (this.props.onError) {
            this.props.onError(error, errorInfo);
        }

        this.setState({
            errorInfo,
        });

        // Activer l'error boundary dans le store
        useErrorStore.getState().setErrorBoundary(true, {
            id: `boundary_${Date.now()}`,
            message: error.message,
            type: 'unknown',
            severity: 'critical',
            timestamp: Date.now(),
            stack: error.stack,
            details: errorInfo,
        });
    }

    componentDidUpdate(prevProps: Props): void {
        // Reset si les resetKeys changent
        if (
            this.state.hasError &&
            this.props.resetKeys &&
            prevProps.resetKeys &&
            this.props.resetKeys.some((key, i) => key !== prevProps.resetKeys?.[i])
        ) {
            this.resetErrorBoundary();
        }
    }

    resetErrorBoundary = (): void => {
        useErrorStore.getState().setErrorBoundary(false);
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
    };

    render(): ReactNode {
        if (this.state.hasError && this.state.error) {
            // Fallback personnalisé
            if (this.props.fallback) {
                if (typeof this.props.fallback === 'function') {
                    return this.props.fallback(this.state.error, this.resetErrorBoundary);
                }
                return this.props.fallback;
            }

            // Fallback par défaut
            return <DefaultErrorFallback error={this.state.error} reset={this.resetErrorBoundary} />;
        }

        return this.props.children;
    }
}

/**
 * Fallback UI par défaut
 */
const DefaultErrorFallback: React.FC<{ error: Error; reset: () => void }> = ({ error, reset }) => {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '400px',
                padding: '2rem',
                textAlign: 'center',
            }}
        >
            <div
                style={{
                    fontSize: '4rem',
                    marginBottom: '1rem',
                }}
            >
                ⚠️
            </div>
            <h1
                style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                }}
            >
                Une erreur est survenue
            </h1>
            <p
                style={{
                    color: '#666',
                    marginBottom: '2rem',
                    maxWidth: '500px',
                }}
            >
                {error.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer.'}
            </p>
            <button
                onClick={reset}
                style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#0070f3',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                }}
                onMouseOver={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#0051cc';
                }}
                onMouseOut={(e) => {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#0070f3';
                }}
            >
                Réessayer
            </button>
            {process.env.NODE_ENV === 'development' && error.stack && (
                <details
                    style={{
                        marginTop: '2rem',
                        maxWidth: '800px',
                        width: '100%',
                        textAlign: 'left',
                    }}
                >
                    <summary
                        style={{
                            cursor: 'pointer',
                            marginBottom: '1rem',
                            fontWeight: 'bold',
                        }}
                    >
                        Stack trace (dev only)
                    </summary>
                    <pre
                        style={{
                            backgroundColor: '#f5f5f5',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            overflow: 'auto',
                            fontSize: '0.875rem',
                        }}
                    >
                        {error.stack}
                    </pre>
                </details>
            )}
        </div>
    );
};

export default ErrorBoundary;
