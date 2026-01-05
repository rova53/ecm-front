'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import styles from './AccountDashboard.module.css';

export function AccountDashboard() {
    const { user } = useAuthStore();

    const quickStats = [
        {
            icon: '📦',
            label: 'Commandes',
            value: '12',
            description: '3 en cours',
            href: '/account/orders',
            color: '#3b82f6'
        },
        {
            icon: '❤️',
            label: 'Favoris',
            value: '8',
            description: 'produits sauvegardés',
            href: '/account/wishlist',
            color: '#ef4444'
        },
        {
            icon: '📍',
            label: 'Adresses',
            value: '2',
            description: 'enregistrées',
            href: '/account/addresses',
            color: '#10b981'
        },
    ];

    const recentOrders = [
        {
            id: 'CMD-2024-001',
            date: '15 décembre 2024',
            total: 129.99,
            status: 'delivered',
            statusLabel: 'Livrée',
            items: 3
        },
        {
            id: 'CMD-2024-002',
            date: '20 décembre 2024',
            total: 89.50,
            status: 'in-transit',
            statusLabel: 'En cours',
            items: 2
        },
        {
            id: 'CMD-2024-003',
            date: '23 décembre 2024',
            total: 245.00,
            status: 'processing',
            statusLabel: 'Préparation',
            items: 5
        },
    ];

    const quickActions = [
        {
            icon: '👤',
            label: 'Modifier mon profil',
            description: 'Mettez à jour vos informations',
            href: '/account/profile',
        },
        {
            icon: '🔐',
            label: 'Changer mon mot de passe',
            description: 'Sécurisez votre compte',
            href: '/account/settings',
        },
        {
            icon: '🎁',
            label: 'Points de fidélité',
            description: '450 points disponibles',
            href: '/account/rewards',
        },
        {
            icon: '💳',
            label: 'Moyens de paiement',
            description: 'Gérez vos cartes',
            href: '/account/payment-methods',
        },
    ];

    return (
        <div className={styles.dashboard}>
            {/* Welcome Section */}
            <div className={styles.welcomeSection}>
                <div>
                    <h1 className={styles.welcomeTitle}>
                        Bonjour, {user?.name?.split(' ')[0] || 'Utilisateur'} 👋
                    </h1>
                    <p className={styles.welcomeSubtitle}>
                        Bienvenue sur votre espace personnel. Gérez vos commandes, vos informations et bien plus encore.
                    </p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className={styles.statsGrid}>
                {quickStats.map((stat) => (
                    <Link key={stat.href} href={stat.href} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15` }}>
                            <span style={{ color: stat.color }}>{stat.icon}</span>
                        </div>
                        <div className={styles.statContent}>
                            <div className={styles.statValue}>{stat.value}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
                            <div className={styles.statDescription}>{stat.description}</div>
                        </div>
                        <div className={styles.statArrow}>→</div>
                    </Link>
                ))}
            </div>

            {/* Main Grid */}
            <div className={styles.contentGrid}>
                {/* Recent Orders */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Commandes récentes</h2>
                        <Link href="/account/orders" className={styles.sectionLink}>
                            Voir tout →
                        </Link>
                    </div>

                    <div className={styles.ordersList}>
                        {recentOrders.map((order) => (
                            <Link
                                key={order.id}
                                href={`/account/orders/${order.id}`}
                                className={styles.orderCard}
                            >
                                <div className={styles.orderHeader}>
                                    <div>
                                        <div className={styles.orderId}>{order.id}</div>
                                        <div className={styles.orderDate}>{order.date}</div>
                                    </div>
                                    <span
                                        className={`${styles.orderStatus} ${styles[`status-${order.status}`]}`}
                                    >
                                        {order.statusLabel}
                                    </span>
                                </div>
                                <div className={styles.orderFooter}>
                                    <div className={styles.orderItems}>{order.items} article{order.items > 1 ? 's' : ''}</div>
                                    <div className={styles.orderTotal}>{order.total.toFixed(2)} €</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Actions rapides</h2>
                    </div>

                    <div className={styles.actionsList}>
                        {quickActions.map((action) => (
                            <Link key={action.href} href={action.href} className={styles.actionCard}>
                                <div className={styles.actionIcon}>{action.icon}</div>
                                <div className={styles.actionContent}>
                                    <div className={styles.actionLabel}>{action.label}</div>
                                    <div className={styles.actionDescription}>{action.description}</div>
                                </div>
                                <div className={styles.actionArrow}>›</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Info Banner */}
            <div className={styles.infoBanner}>
                <div className={styles.infoBannerIcon}>💡</div>
                <div className={styles.infoBannerContent}>
                    <h3 className={styles.infoBannerTitle}>Profitez de -15% sur votre prochaine commande !</h3>
                    <p className={styles.infoBannerText}>
                        Utilisez le code <strong>BIENVENUE15</strong> lors de votre prochain achat.
                    </p>
                </div>
            </div>
        </div>
    );
}
