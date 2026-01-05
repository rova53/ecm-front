// EXEMPLE D'UTILISATION DU SYSTÈME DE GESTION D'ERREURS
// Ce fichier montre différents cas d'usage du système d'erreurs

'use client';

import React, { useState } from 'react';
import { useApiError, useErrorHandler, useRetry, useValidationErrors } from '@/hooks/useErrors';
import { ErrorBoundary, ErrorDisplay, ErrorPage } from '@/components/error';
import { apiClient } from '@/lib/api-client';

// =============================================================================
// 1. UTILISATION BASIQUE - useErrorHandler
// =============================================================================

function BasicErrorExample() {
    const { error, setError, clearError, hasError } = useErrorHandler('BasicExample');
    const [data, setData] = useState(null);

    const fetchData = async () => {
        try {
            const result = await apiClient.get('/products');
            setData(result);
        } catch (err) {
            setError(err, { showNotification: true });
        }
    };

    return (
        <div>
            <button onClick={fetchData}>Charger les produits</button>
            {hasError && <ErrorDisplay error={error!} onDismiss={clearError} />}
            {data && <div>Données chargées : {JSON.stringify(data)}</div>}
        </div>
    );
}

// =============================================================================
// 2. APPEL API SIMPLIFIÉ - useApiError
// =============================================================================

function ApiErrorExample() {
    const { execute, loading, error, data } = useApiError({
        showNotification: true,
        onSuccess: (products) => {
            console.log('Produits chargés:', products);
        },
        onError: (err) => {
            console.error('Erreur lors du chargement:', err);
        },
    });

    const loadProducts = () => {
        execute(() => apiClient.get('/products'));
    };

    if (loading) return <div>Chargement...</div>;
    if (error) return <ErrorDisplay error={error} onRetry={loadProducts} />;

    return (
        <div>
            <button onClick={loadProducts}>Charger les produits</button>
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
    );
}

// =============================================================================
// 3. RETRY AUTOMATIQUE - useRetry
// =============================================================================

function RetryExample() {
    const { execute, loading, error, data, retryCount, isRetrying } = useRetry(
        () => apiClient.get('/products'),
        {
            maxRetries: 3,
            delay: 1000,
            onRetry: (attempt) => {
                console.log(`Tentative ${attempt}...`);
            },
            onMaxRetriesReached: () => {
                alert('Impossible de charger les données après 3 tentatives');
            },
        }
    );

    return (
        <div>
            <button onClick={execute} disabled={loading || isRetrying}>
                Charger avec retry
            </button>
            {isRetrying && <div>Nouvelle tentative ({retryCount}/3)...</div>}
            {loading && <div>Chargement...</div>}
            {error && <ErrorDisplay error={error} />}
            {data && <div>Données chargées !</div>}
        </div>
    );
}

// =============================================================================
// 4. VALIDATION DE FORMULAIRE - useValidationErrors
// =============================================================================

function FormValidationExample() {
    const { execute, loading, error } = useApiError();
    const {
        errors: validationErrors,
        setFieldError,
        clearFieldError,
        clearAllErrors,
        hasFieldError,
        getFieldError,
    } = useValidationErrors();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearAllErrors();

        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;

        // Validation locale
        let hasErrors = false;

        if (!name || name.length < 3) {
            setFieldError('name', 'Le nom doit contenir au moins 3 caractères');
            hasErrors = true;
        }

        if (!email || !email.includes('@')) {
            setFieldError('email', 'Email invalide');
            hasErrors = true;
        }

        if (hasErrors) return;

        // Soumission API
        await execute(() =>
            apiClient.post('/users', {
                name,
                email,
            })
        );
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <ErrorDisplay error={error} />}

            <div>
                <label>Nom:</label>
                <input
                    name="name"
                    className={hasFieldError('name') ? 'error' : ''}
                    onChange={() => clearFieldError('name')}
                />
                {hasFieldError('name') && (
                    <span className="error-message">{getFieldError('name')}</span>
                )}
            </div>

            <div>
                <label>Email:</label>
                <input
                    name="email"
                    type="email"
                    className={hasFieldError('email') ? 'error' : ''}
                    onChange={() => clearFieldError('email')}
                />
                {hasFieldError('email') && (
                    <span className="error-message">{getFieldError('email')}</span>
                )}
            </div>

            <button type="submit" disabled={loading}>
                {loading ? 'Envoi...' : 'Soumettre'}
            </button>
        </form>
    );
}

// =============================================================================
// 5. ERROR BOUNDARY - Capturer les erreurs React
// =============================================================================

function ComponentThatMayThrow({ shouldThrow }: { shouldThrow: boolean }) {
    if (shouldThrow) {
        throw new Error('Erreur intentionnelle pour tester l\'Error Boundary');
    }
    return <div>Tout va bien !</div>;
}

function ErrorBoundaryExample() {
    const [shouldThrow, setShouldThrow] = useState(false);

    return (
        <div>
            <button onClick={() => setShouldThrow(!shouldThrow)}>
                {shouldThrow ? 'Désactiver l\'erreur' : 'Déclencher une erreur'}
            </button>

            <ErrorBoundary
                fallback={(error, reset) => (
                    <div style={{ padding: '2rem', backgroundColor: '#fee', borderRadius: '8px' }}>
                        <h2>❌ Une erreur est survenue</h2>
                        <p>{error.message}</p>
                        <button
                            onClick={() => {
                                setShouldThrow(false);
                                reset();
                            }}
                        >
                            Réinitialiser
                        </button>
                    </div>
                )}
                onError={(error, errorInfo) => {
                    console.error('Error Boundary a capturé:', error, errorInfo);
                }}
            >
                <ComponentThatMayThrow shouldThrow={shouldThrow} />
            </ErrorBoundary>
        </div>
    );
}

// =============================================================================
// 6. PAGE D'ERREUR COMPLÈTE
// =============================================================================

function ErrorPageExample() {
    const [showError, setShowError] = useState(false);

    if (showError) {
        return (
            <ErrorPage
                title="Erreur 404"
                message="Page introuvable"
                onRetry={() => setShowError(false)}
                onGoHome={() => console.log('Redirection vers l\'accueil')}
            />
        );
    }

    return (
        <div>
            <button onClick={() => setShowError(true)}>Afficher la page d'erreur</button>
        </div>
    );
}

// =============================================================================
// COMPOSANT PRINCIPAL - Démo complète
// =============================================================================

export default function ErrorHandlingDemo() {
    const [activeExample, setActiveExample] = useState<string | null>(null);

    const examples = [
        { id: 'basic', title: 'Basic Error Handler', component: BasicErrorExample },
        { id: 'api', title: 'API Error with useApiError', component: ApiErrorExample },
        { id: 'retry', title: 'Automatic Retry', component: RetryExample },
        { id: 'validation', title: 'Form Validation', component: FormValidationExample },
        { id: 'boundary', title: 'Error Boundary', component: ErrorBoundaryExample },
        { id: 'page', title: 'Error Page', component: ErrorPageExample },
    ];

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1>🚨 Système de Gestion d'Erreurs - Exemples</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {examples.map((example) => (
                    <button
                        key={example.id}
                        onClick={() => setActiveExample(example.id)}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeExample === example.id ? '#0070f3' : '#f5f5f5',
                            color: activeExample === example.id ? 'white' : '#333',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                        }}
                    >
                        {example.title}
                    </button>
                ))}
            </div>

            <div
                style={{
                    padding: '2rem',
                    backgroundColor: '#f9f9f9',
                    borderRadius: '8px',
                    minHeight: '400px',
                }}
            >
                {activeExample ? (
                    <>
                        {examples.map((example) => {
                            if (example.id === activeExample) {
                                const Component = example.component;
                                return (
                                    <div key={example.id}>
                                        <h2>{example.title}</h2>
                                        <Component />
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </>
                ) : (
                    <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
                        <p style={{ fontSize: '1.25rem', color: '#666' }}>
                            Sélectionnez un exemple ci-dessus pour voir une démo
                        </p>
                    </div>
                )}
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#e8f4fd', borderRadius: '8px' }}>
                <h3>📖 Documentation</h3>
                <p>
                    Consultez <code>docs/ERROR_HANDLING.md</code> pour la documentation complète
                </p>
            </div>
        </div>
    );
}
