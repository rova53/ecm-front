import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Paramètres - E-commerce',
    description: 'Gérez vos paramètres de compte',
};

export default function SettingsPage() {
    return (
        <div>
            <h1
                style={{
                    fontSize: 'var(--font-size-3xl)',
                    marginBottom: '2rem',
                    color: 'var(--color-text-primary)',
                }}
            >
                Paramètres
            </h1>

            <div
                style={{
                    padding: '2rem',
                    backgroundColor: 'var(--color-background-secondary)',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid var(--color-border)',
                }}
            >
                <h2
                    style={{
                        fontSize: 'var(--font-size-xl)',
                        marginBottom: '1.5rem',
                        fontWeight: 'var(--font-weight-semibold)',
                    }}
                >
                    Notifications
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input type="checkbox" defaultChecked />
                        <span>Recevoir les emails promotionnels</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input type="checkbox" defaultChecked />
                        <span>Recevoir les notifications de commande</span>
                    </label>
                </div>

                <h2
                    style={{
                        fontSize: 'var(--font-size-xl)',
                        marginTop: '2rem',
                        marginBottom: '1.5rem',
                        fontWeight: 'var(--font-weight-semibold)',
                    }}
                >
                    Sécurité
                </h2>
                <button
                    style={{
                        backgroundColor: 'var(--color-secondary)',
                        color: 'var(--color-text-on-secondary)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--border-radius-md)',
                        border: 'none',
                        fontWeight: 'var(--font-weight-semibold)',
                        cursor: 'pointer',
                    }}
                >
                    Changer le mot de passe
                </button>
            </div>
        </div>
    );
}
