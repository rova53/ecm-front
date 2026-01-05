import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface OrderDetailsPageProps {
    params: {
        id: string;
    };
}

export async function generateMetadata({ params }: OrderDetailsPageProps): Promise<Metadata> {
    return {
        title: `Commande #${params.id} - E-commerce`,
        description: `Détails de la commande #${params.id}`,
    };
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
    // Simuler une commande non trouvée pour certains cas
    if (params.id === '0') {
        notFound();
    }

    return (
        <div>
            <h1
                style={{
                    fontSize: 'var(--font-size-3xl)',
                    marginBottom: '2rem',
                    color: 'var(--color-text-primary)',
                }}
            >
                Commande #{params.id}
            </h1>

            <div
                style={{
                    padding: '2rem',
                    backgroundColor: 'var(--color-background-secondary)',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid var(--color-border)',
                }}
            >
                <div style={{ marginBottom: '1.5rem' }}>
                    <h2
                        style={{
                            fontSize: 'var(--font-size-xl)',
                            marginBottom: '1rem',
                            fontWeight: 'var(--font-weight-semibold)',
                        }}
                    >
                        Statut de la commande
                    </h2>
                    <span
                        style={{
                            display: 'inline-block',
                            padding: '0.25rem 0.75rem',
                            backgroundColor: 'var(--color-success)',
                            color: 'white',
                            borderRadius: 'var(--border-radius-full)',
                            fontSize: 'var(--font-size-sm)',
                        }}
                    >
                        Livrée
                    </span>
                </div>

                <div>
                    <h2
                        style={{
                            fontSize: 'var(--font-size-xl)',
                            marginBottom: '1rem',
                            fontWeight: 'var(--font-weight-semibold)',
                        }}
                    >
                        Articles
                    </h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        Détails des articles à venir...
                    </p>
                </div>
            </div>
        </div>
    );
}
