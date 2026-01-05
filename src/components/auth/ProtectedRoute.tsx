'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { isAuthenticated } = useAuthStore();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        // Vérifier l'authentification côté client
        if (!isAuthenticated) {
            // Extraire la locale du pathname
            const locale = pathname.split('/')[1] || 'fr';
            router.push(`/${locale}/login?from=${encodeURIComponent(pathname)}`);
        } else {
            setIsChecking(false);
        }
    }, [isAuthenticated, router, pathname]);

    if (isChecking || !isAuthenticated) {
        return (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '60vh',
                }}
            >
                <div
                    style={{
                        textAlign: 'center',
                        padding: '2rem',
                    }}
                >
                    <div
                        style={{
                            width: '50px',
                            height: '50px',
                            margin: '0 auto 1rem',
                            border: '4px solid var(--color-border)',
                            borderTopColor: 'var(--color-primary)',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite',
                        }}
                    />
                    <p style={{ color: 'var(--color-text-muted)' }}>Vérification...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
