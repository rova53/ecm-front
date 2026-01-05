'use client';

import React from 'react';
import type { AppError, ErrorSeverity } from '@/store/error.store';
import styles from './ErrorDisplay.module.css';

interface ErrorDisplayProps {
    error: AppError;
    variant?: 'inline' | 'block' | 'toast';
    showDetails?: boolean;
    onDismiss?: () => void;
    onRetry?: () => void;
}

/**
 * Composant pour afficher une erreur
 */
export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
    error,
    variant = 'inline',
    showDetails = false,
    onDismiss,
    onRetry,
}) => {
    const getIcon = (severity: ErrorSeverity): string => {
        const icons = {
            low: '⚠️',
            medium: '⚠️',
            high: '❌',
            critical: '🚨',
        };
        return icons[severity];
    };

    const getTitle = (type: string): string => {
        const titles: Record<string, string> = {
            api: 'Erreur API',
            validation: 'Erreur de validation',
            network: 'Erreur réseau',
            auth: 'Erreur d\'authentification',
            unknown: 'Erreur',
        };
        return titles[type] || 'Erreur';
    };

    return (
        <div
            className={`${styles.errorContainer} ${styles[variant]} ${styles[error.severity]}`}
            role="alert"
        >
            <div className={styles.errorIcon}>{getIcon(error.severity)}</div>
            <div className={styles.errorContent}>
                <div className={styles.errorTitle}>{getTitle(error.type)}</div>
                <div className={styles.errorMessage}>{error.message}</div>

                {showDetails && error.details && (
                    <div className={styles.errorDetails}>
                        <details>
                            <summary>Détails</summary>
                            <pre>{JSON.stringify(error.details, null, 2)}</pre>
                        </details>
                    </div>
                )}

                {(onRetry || onDismiss) && (
                    <div className={styles.errorActions}>
                        {onRetry && error.retry && (
                            <button
                                className={`${styles.errorButton} ${styles.primary}`}
                                onClick={() => {
                                    if (error.retry) {
                                        error.retry();
                                    }
                                    onRetry();
                                }}
                            >
                                Réessayer
                            </button>
                        )}
                        {onDismiss && (
                            <button
                                className={`${styles.errorButton} ${styles.secondary}`}
                                onClick={onDismiss}
                            >
                                Fermer
                            </button>
                        )}
                    </div>
                )}
            </div>
            {onDismiss && (
                <button className={styles.dismissButton} onClick={onDismiss} aria-label="Fermer">
                    ×
                </button>
            )}
        </div>
    );
};

/**
 * Composant pour afficher une page d'erreur complète
 */
interface ErrorPageProps {
    title?: string;
    message?: string;
    error?: AppError;
    onRetry?: () => void;
    onGoHome?: () => void;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
    title = 'Une erreur est survenue',
    message = 'Désolé, quelque chose s\'est mal passé. Veuillez réessayer.',
    error,
    onRetry,
    onGoHome,
}) => {
    return (
        <div className={styles.errorPage}>
            <div className={styles.errorPageIcon}>
                {error ? '⚠️' : '😕'}
            </div>
            <h1 className={styles.errorPageTitle}>{title}</h1>
            <p className={styles.errorPageMessage}>
                {error?.message || message}
            </p>
            <div className={styles.errorPageActions}>
                {onRetry && (
                    <button
                        className={`${styles.errorPageButton} ${styles.primary}`}
                        onClick={onRetry}
                    >
                        Réessayer
                    </button>
                )}
                {onGoHome && (
                    <button
                        className={`${styles.errorPageButton} ${styles.secondary}`}
                        onClick={onGoHome}
                    >
                        Retour à l'accueil
                    </button>
                )}
            </div>
            {process.env.NODE_ENV === 'development' && error?.stack && (
                <details style={{ marginTop: '2rem', maxWidth: '800px', textAlign: 'left' }}>
                    <summary style={{ cursor: 'pointer', marginBottom: '1rem' }}>
                        Stack trace (dev)
                    </summary>
                    <pre
                        style={{
                            backgroundColor: '#f5f5f5',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            overflow: 'auto',
                            fontSize: '0.75rem',
                        }}
                    >
                        {error.stack}
                    </pre>
                </details>
            )}
        </div>
    );
};

/**
 * Composant pour afficher une liste d'erreurs
 */
interface ErrorListProps {
    errors: AppError[];
    onDismiss?: (id: string) => void;
    onRetry?: (id: string) => void;
    showDetails?: boolean;
}

export const ErrorList: React.FC<ErrorListProps> = ({
    errors,
    onDismiss,
    onRetry,
    showDetails = false,
}) => {
    if (errors.length === 0) {
        return null;
    }

    return (
        <ul className={styles.errorList}>
            {errors.map((error) => (
                <li key={error.id} className={styles.errorListItem}>
                    <ErrorDisplay
                        error={error}
                        showDetails={showDetails}
                        onDismiss={onDismiss ? () => onDismiss(error.id) : undefined}
                        onRetry={onRetry ? () => onRetry(error.id) : undefined}
                    />
                </li>
            ))}
        </ul>
    );
};

export default ErrorDisplay;
