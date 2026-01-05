import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Mes favoris - E-commerce',
    description: 'Vos produits favoris',
};

export default function WishlistPage() {
    return (
        <div>
            <h1
                style={{
                    fontSize: 'var(--font-size-3xl)',
                    marginBottom: '2rem',
                    color: 'var(--color-text-primary)',
                }}
            >
                Mes favoris
            </h1>

            <div
                style={{
                    padding: '2rem',
                    backgroundColor: 'var(--color-background-secondary)',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid var(--color-border)',
                    textAlign: 'center',
                }}
            >
                <p style={{ color: 'var(--color-text-muted)' }}>
                    Vous n'avez pas encore de produits favoris
                </p>
            </div>
        </div>
    );
}
