'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useAuthStore } from '@/store/auth.store';
import styles from './AccountLayoutContent.module.css';

interface AccountLayoutContentProps {
    children: React.ReactNode;
}

export function AccountLayoutContent({ children }: AccountLayoutContentProps) {
    return (
        <ProtectedRoute>
            <AccountLayoutInner>{children}</AccountLayoutInner>
        </ProtectedRoute>
    );
}

function AccountLayoutInner({ children }: AccountLayoutContentProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuthStore();

    const menuItems = [
        {
            label: 'Tableau de bord',
            href: '/account',
            icon: '🏠',
            exact: true
        },
        {
            label: 'Mon profil',
            href: '/account/profile',
            icon: '👤'
        },
        {
            label: 'Mes commandes',
            href: '/account/orders',
            icon: '📦'
        },
        {
            label: 'Mes adresses',
            href: '/account/addresses',
            icon: '📍'
        },
        {
            label: 'Mes favoris',
            href: '/account/wishlist',
            icon: '❤️'
        },
        {
            label: 'Paramètres',
            href: '/account/settings',
            icon: '⚙️'
        },
    ];

    const isActive = (href: string, exact?: boolean) => {
        if (exact) {
            return pathname === href;
        }
        return pathname.startsWith(href);
    };

    const handleLogout = () => {
        // Supprimer le cookie d'authentification
        document.cookie = 'auth_token=; path=/; max-age=0';
        logout();
        router.push('/');
    };

    return (
        <div className={styles.accountLayout}>
            <div className="container">
                <div className={styles.layoutGrid}>
                    {/* Sidebar */}
                    <aside className={styles.sidebar}>
                        {/* User card */}
                        <div className={styles.userCard}>
                            <div className={styles.userAvatar}>
                                {user?.avatar ? (
                                    <Image
                                        src={user.avatar}
                                        alt={user.name}
                                        width={64}
                                        height={64}
                                        className={styles.avatarImage}
                                    />
                                ) : (
                                    <div className={styles.avatarPlaceholder}>
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </div>
                            <div className={styles.userInfo}>
                                <h3 className={styles.userName}>{user?.name}</h3>
                                <p className={styles.userEmail}>{user?.email}</p>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className={styles.nav}>
                            <ul className={styles.navList}>
                                {menuItems.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`${styles.navItem} ${isActive(item.href, item.exact) ? styles.navItemActive : ''
                                                }`}
                                        >
                                            <span className={styles.navIcon}>{item.icon}</span>
                                            <span>{item.label}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <div className={styles.navDivider} />

                            <button onClick={handleLogout} className={styles.logoutButton}>
                                <span className={styles.navIcon}>🚪</span>
                                <span>Déconnexion</span>
                            </button>
                        </nav>
                    </aside>

                    {/* Main content */}
                    <main className={styles.mainContent}>{children}</main>
                </div>
            </div>
        </div>
    );
}
