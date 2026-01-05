import Link from 'next/link';

export default function NotFound() {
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
                    color: 'var(--color-text-primary)',
                    marginBottom: '1rem',
                }}
            >
                404
            </h1>
            <h2
                style={{
                    fontSize: 'var(--font-size-2xl)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '1rem',
                }}
            >
                Page non trouvée
            </h2>
            <p
                style={{
                    fontSize: 'var(--font-size-lg)',
                    color: 'var(--color-text-muted)',
                    marginBottom: '2rem',
                    maxWidth: '500px',
                }}
            >
                Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
            </p>
            <Link
                href="/"
                style={{
                    display: 'inline-block',
                    padding: '1rem 2rem',
                    backgroundColor: 'var(--color-primary)',
                    color: 'var(--color-text-on-primary)',
                    borderRadius: 'var(--border-radius-md)',
                    textDecoration: 'none',
                    fontWeight: 'var(--font-weight-semibold)',
                    fontSize: 'var(--font-size-base)',
                }}
            >
                Retour à l'accueil
            </Link>
        </div>
    );
}
