'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { CartItem } from './CartItem';
import { useCartStore } from '@/store/cart.store';

import styles from './MiniCart.module.css';

interface MiniCartProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MiniCart({ isOpen, onClose }: MiniCartProps) {
    const [hydrated, setHydrated] = useState(false);
    const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

    useEffect(() => {
        setHydrated(true);
    }, []);

    // Close on ESC key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    // Prevent body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const totalPrice = hydrated ? getTotalPrice() : 0;
    const totalItems = hydrated ? getTotalItems() : 0;

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className={styles.overlay}
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.headerTitle}>
                        <h2 className={styles.title}>Mon panier</h2>
                        <span className={styles.itemCount}>
                            {totalItems} article{totalItems > 1 ? 's' : ''}
                        </span>
                    </div>
                    <button
                        className={styles.closeBtn}
                        onClick={onClose}
                        aria-label="Fermer le panier"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className={styles.content}>
                    {items.length === 0 ? (
                        <div className={styles.empty}>
                            <svg
                                width="64"
                                height="64"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                className={styles.emptyIcon}
                            >
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                            <h3 className={styles.emptyTitle}>Votre panier est vide</h3>
                            <p className={styles.emptyText}>
                                Ajoutez des produits pour commencer vos achats
                            </p>
                            <Button onClick={onClose}>
                                <Link href="/products">Découvrir les produits</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className={styles.items}>
                            {items.map((item) => (
                                <CartItem
                                    key={item.product.id}
                                    item={item}
                                    onUpdateQuantity={updateQuantity}
                                    onRemove={removeItem}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 ? (
                    <div className={styles.footer}>
                        <div className={styles.summary}>
                            <div className={styles.summaryRow}>
                                <span>Sous-total</span>
                                <span>{totalPrice.toFixed(2)} €</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span className={styles.summaryLabel}>Livraison</span>
                                <span className={styles.summaryValue}>
                                    {totalPrice >= 50 ? 'Gratuite' : '4.99 €'}
                                </span>
                            </div>
                            {totalPrice < 50 && (
                                <div className={styles.freeShippingNotice}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    Plus que {(50 - totalPrice).toFixed(2)} € pour la livraison gratuite
                                </div>
                            )}
                            <div className={`${styles.summaryRow} ${styles.total}`}>
                                <span>Total</span>
                                <span className={styles.totalPrice}>
                                    {(totalPrice + (totalPrice >= 50 ? 0 : 4.99)).toFixed(2)} €
                                </span>
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <Link href="/cart" onClick={onClose}>
                                <Button variant="outline" size="lg">
                                    Voir le panier
                                </Button>
                            </Link>
                            <Link href="/checkout" onClick={onClose}>
                                <Button size="lg">Commander</Button>
                            </Link>
                        </div>
                    </div>
                ) : null}
            </aside>
        </>
    );
}
