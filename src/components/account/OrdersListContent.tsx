'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './OrdersListContent.module.css';

interface Order {
    id: string;
    date: string;
    status: 'delivered' | 'in-transit' | 'processing' | 'cancelled';
    statusLabel: string;
    total: number;
    items: {
        name: string;
        quantity: number;
        price: number;
        image: string;
    }[];
}

const mockOrders: Order[] = [
    {
        id: 'CMD-2024-001',
        date: '15 décembre 2024',
        status: 'delivered',
        statusLabel: 'Livrée',
        total: 129.99,
        items: [
            {
                name: 'T-shirt Premium Coton Bio',
                quantity: 2,
                price: 34.99,
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
            },
            {
                name: 'Jean Slim Fit Denim',
                quantity: 1,
                price: 59.99,
                image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop'
            }
        ]
    },
    {
        id: 'CMD-2024-002',
        date: '20 décembre 2024',
        status: 'in-transit',
        statusLabel: 'En cours de livraison',
        total: 89.50,
        items: [
            {
                name: 'Sneakers Sport Edition',
                quantity: 1,
                price: 89.50,
                image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop'
            }
        ]
    },
    {
        id: 'CMD-2024-003',
        date: '23 décembre 2024',
        status: 'processing',
        statusLabel: 'En préparation',
        total: 245.00,
        items: [
            {
                name: 'Veste Hiver Premium',
                quantity: 1,
                price: 179.99,
                image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
            },
            {
                name: 'Écharpe Laine Mérinos',
                quantity: 2,
                price: 32.50,
                image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop'
            }
        ]
    },
    {
        id: 'CMD-2024-004',
        date: '10 novembre 2024',
        status: 'delivered',
        statusLabel: 'Livrée',
        total: 159.99,
        items: [
            {
                name: 'Sac à dos Urbain',
                quantity: 1,
                price: 89.99,
                image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
            },
            {
                name: 'Casquette Baseball',
                quantity: 1,
                price: 29.99,
                image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop'
            }
        ]
    }
];

export function OrdersListContent() {
    const [filter, setFilter] = useState<'all' | 'processing' | 'in-transit' | 'delivered' | 'cancelled'>('all');

    const filteredOrders = filter === 'all'
        ? mockOrders
        : mockOrders.filter(order => order.status === filter);

    return (
        <div className={styles.ordersContainer}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Mes commandes</h1>
                    <p className={styles.subtitle}>Suivez vos commandes et consultez votre historique d'achats</p>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <button
                    className={`${styles.filterButton} ${filter === 'all' ? styles.filterButtonActive : ''}`}
                    onClick={() => setFilter('all')}
                >
                    Toutes ({mockOrders.length})
                </button>
                <button
                    className={`${styles.filterButton} ${filter === 'processing' ? styles.filterButtonActive : ''}`}
                    onClick={() => setFilter('processing')}
                >
                    En préparation
                </button>
                <button
                    className={`${styles.filterButton} ${filter === 'in-transit' ? styles.filterButtonActive : ''}`}
                    onClick={() => setFilter('in-transit')}
                >
                    En livraison
                </button>
                <button
                    className={`${styles.filterButton} ${filter === 'delivered' ? styles.filterButtonActive : ''}`}
                    onClick={() => setFilter('delivered')}
                >
                    Livrées
                </button>
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📦</div>
                    <h3 className={styles.emptyTitle}>Aucune commande trouvée</h3>
                    <p className={styles.emptyText}>
                        Vous n'avez pas encore de commande avec ce statut.
                    </p>
                    <Link href="/products" className={styles.shopButton}>
                        Découvrir nos produits
                    </Link>
                </div>
            ) : (
                <div className={styles.ordersList}>
                    {filteredOrders.map((order) => (
                        <div key={order.id} className={styles.orderCard}>
                            <div className={styles.orderHeader}>
                                <div className={styles.orderHeaderLeft}>
                                    <div className={styles.orderId}>{order.id}</div>
                                    <div className={styles.orderDate}>Commandé le {order.date}</div>
                                </div>
                                <div className={styles.orderHeaderRight}>
                                    <span className={`${styles.orderStatus} ${styles[`status-${order.status}`]}`}>
                                        {order.statusLabel}
                                    </span>
                                </div>
                            </div>

                            <div className={styles.orderItems}>
                                {order.items.map((item, index) => (
                                    <div key={index} className={styles.orderItem}>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={60}
                                            height={60}
                                            className={styles.itemImage}
                                        />
                                        <div className={styles.itemInfo}>
                                            <div className={styles.itemName}>{item.name}</div>
                                            <div className={styles.itemDetails}>
                                                Quantité: {item.quantity} • {item.price.toFixed(2)} €
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.orderFooter}>
                                <div className={styles.orderTotal}>
                                    <span className={styles.orderTotalLabel}>Total:</span>
                                    <span className={styles.orderTotalValue}>{order.total.toFixed(2)} €</span>
                                </div>
                                <div className={styles.orderActions}>
                                    <Link href={`/account/orders/${order.id}`} className={styles.viewButton}>
                                        Voir les détails
                                    </Link>
                                    {order.status === 'delivered' && (
                                        <button className={styles.reorderButton}>
                                            Recommander
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
