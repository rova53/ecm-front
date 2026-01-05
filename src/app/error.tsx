'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log l'erreur vers un service de monitoring
        console.error('Error boundary:', error);
    }, [error]);

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '70vh',
                textAlign: 'center',
                padding: '2rem',
            }}
        >
            <h1
                style={{
                    fontSize: 'var(--font-size-4xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    color: 'var(--color-error)',
                    marginBottom: '1rem',
                }}
            >
                500
            </h1>
            <h2
                style={{
                    fontSize: 'var(--font-size-2xl)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '1rem',
                }}
            >
                Une erreur s'est produite
            </h2>
            <p
                style={{
                    fontSize: 'var(--font-size-lg)',
                    color: 'var(--color-text-muted)',
                    marginBottom: '2rem',
                    maxWidth: '500px',
                }}
            >
                Nous sommes désolés, quelque chose s'est mal passé. Veuillez réessayer.
            </p>
            <button
                onClick={() => reset()}
                style={{
                    padding: '1rem 2rem',
                    backgroundColor: 'var(--color-primary)',
                    color: 'var(--color-text-on-primary)',
                    borderRadius: 'var(--border-radius-md)',
                    border: 'none',
                    fontWeight: 'var(--font-weight-semibold)',
                    fontSize: 'var(--font-size-base)',
                    cursor: 'pointer',
                }}
            >
                Réessayer
            </button>
        </div>
    );
}
