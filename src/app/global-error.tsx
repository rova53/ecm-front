'use client';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '100vh',
                        textAlign: 'center',
                        padding: '2rem',
                        fontFamily: 'system-ui, sans-serif',
                    }}
                >
                    <h1
                        style={{
                            fontSize: '4rem',
                            fontWeight: 'bold',
                            color: '#ef4444',
                            marginBottom: '1rem',
                        }}
                    >
                        Erreur critique
                    </h1>
                    <h2
                        style={{
                            fontSize: '1.5rem',
                            color: '#64748b',
                            marginBottom: '1rem',
                        }}
                    >
                        Une erreur inattendue s'est produite
                    </h2>
                    <p
                        style={{
                            fontSize: '1.125rem',
                            color: '#94a3b8',
                            marginBottom: '2rem',
                            maxWidth: '500px',
                        }}
                    >
                        Veuillez actualiser la page ou contacter le support si le problème persiste.
                    </p>
                    <button
                        onClick={() => reset()}
                        style={{
                            padding: '1rem 2rem',
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            borderRadius: '0.5rem',
                            border: 'none',
                            fontWeight: '600',
                            fontSize: '1rem',
                            cursor: 'pointer',
                        }}
                    >
                        Réessayer
                    </button>
                </div>
            </body>
        </html>
    );
}
