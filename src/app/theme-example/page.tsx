'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';

/**
 * Exemple d'utilisation du système de theming
 */
export default function ThemeExample() {
    const { theme, isLoading, error, refreshTheme } = useTheme();

    if (isLoading) {
        return <div className="container">Chargement du thème...</div>;
    }

    if (error) {
        return (
            <div className="container">
                <p style={{ color: 'var(--color-error)' }}>Erreur: {error}</p>
                <Button onClick={refreshTheme}>Réessayer</Button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <h1 style={{ marginBottom: '2rem', color: 'var(--color-text-primary)' }}>
                Exemple de Theming Marque Blanche
            </h1>

            {/* Logo */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Logo</h2>
                <Logo />
            </div>

            {/* Couleurs */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Couleurs du thème</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <ColorSwatch label="Primary" color="var(--color-primary)" />
                    <ColorSwatch label="Secondary" color="var(--color-secondary)" />
                    <ColorSwatch label="Success" color="var(--color-success)" />
                    <ColorSwatch label="Warning" color="var(--color-warning)" />
                    <ColorSwatch label="Error" color="var(--color-error)" />
                </div>
            </div>

            {/* Boutons */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Boutons thématisés</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <Button variant="primary">Primary Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="outline">Outline Button</Button>
                </div>
            </div>

            {/* Typographie */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Typographie</h2>
                <p style={{ fontSize: 'var(--font-size-xs)' }}>Extra Small (xs)</p>
                <p style={{ fontSize: 'var(--font-size-sm)' }}>Small (sm)</p>
                <p style={{ fontSize: 'var(--font-size-base)' }}>Base</p>
                <p style={{ fontSize: 'var(--font-size-lg)' }}>Large (lg)</p>
                <p style={{ fontSize: 'var(--font-size-xl)' }}>Extra Large (xl)</p>
                <p style={{ fontSize: 'var(--font-size-2xl)' }}>2XL</p>
            </div>

            {/* Border Radius */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Border Radius</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <BoxExample borderRadius="var(--border-radius-sm)" label="Small" />
                    <BoxExample borderRadius="var(--border-radius-md)" label="Medium" />
                    <BoxExample borderRadius="var(--border-radius-lg)" label="Large" />
                    <BoxExample borderRadius="var(--border-radius-xl)" label="XL" />
                </div>
            </div>

            {/* Shadows */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Box Shadows</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <ShadowBox shadow="var(--box-shadow-sm)" label="Small" />
                    <ShadowBox shadow="var(--box-shadow-md)" label="Medium" />
                    <ShadowBox shadow="var(--box-shadow-lg)" label="Large" />
                    <ShadowBox shadow="var(--box-shadow-xl)" label="XL" />
                </div>
            </div>

            {/* Info thème */}
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Informations du thème</h2>
                <div
                    style={{
                        padding: '1rem',
                        backgroundColor: 'var(--color-background-secondary)',
                        borderRadius: 'var(--border-radius-md)',
                    }}
                >
                    <p>
                        <strong>ID:</strong> {theme.id}
                    </p>
                    <p>
                        <strong>Nom:</strong> {theme.name}
                    </p>
                </div>
            </div>

            {/* Bouton refresh */}
            <Button onClick={refreshTheme}>Rafraîchir le thème</Button>
        </div>
    );
}

function ColorSwatch({ label, color }: { label: string; color: string }) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: color,
                    borderRadius: 'var(--border-radius-md)',
                    marginBottom: '0.5rem',
                    border: '1px solid var(--color-border)',
                }}
            />
            <p style={{ fontSize: 'var(--font-size-sm)' }}>{label}</p>
        </div>
    );
}

function BoxExample({ borderRadius, label }: { borderRadius: string; label: string }) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: 'var(--color-primary)',
                    borderRadius: borderRadius,
                    marginBottom: '0.5rem',
                }}
            />
            <p style={{ fontSize: 'var(--font-size-sm)' }}>{label}</p>
        </div>
    );
}

function ShadowBox({ shadow, label }: { shadow: string; label: string }) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: 'var(--color-background)',
                    boxShadow: shadow,
                    borderRadius: 'var(--border-radius-md)',
                    marginBottom: '0.5rem',
                }}
            />
            <p style={{ fontSize: 'var(--font-size-sm)' }}>{label}</p>
        </div>
    );
}
