'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui';
import { useCartStore } from '@/store/cart.store';

import styles from './CartPageContent.module.css';

export function CartPageContent() {
    console.log('🛒 CartPageContent - Rendering');
    const [hydrated, setHydrated] = useState(false);
    const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

    useEffect(() => {
        console.log('🛒 CartPageContent - Hydration effect');
        setHydrated(true);
    }, []);

    console.log('🛒 CartPageContent - State:', { hydrated, itemsCount: items?.length });

    const totalPrice = hydrated ? getTotalPrice() : 0;
    const shippingCost = totalPrice >= 50 ? 0 : 4.99;
    const finalTotal = totalPrice + shippingCost;

    console.log('🛒 CartPageContent - Prices:', { totalPrice, shippingCost, finalTotal });

    if (!hydrated) {
        console.log('🛒 CartPageContent - Not hydrated yet');
        return (
            <div className={styles.loading}>
                <p>Chargement...</p>
            </div>
        );
    }

    if (items.length === 0) {
        console.log('🛒 CartPageContent - Empty cart');
        return (
            <div className={styles.emptyCart}>
                <div className={styles.emptyContent}>
                    <svg
                        width="80"
                        height="80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={styles.emptyIcon}
                    >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    <h2 className={styles.emptyTitle}>Votre panier est vide</h2>
                    <p className={styles.emptyText}>
                        Découvrez nos produits et ajoutez vos articles préférés au panier
                    </p>
                    <Link href="/products">
                        <Button size="lg">Découvrir nos produits</Button>
                    </Link>
                </div>
            </div>
        );
    }

    console.log('🛒 CartPageContent - Rendering cart with items:', items.length);

    return (
        <div className={styles.cartLayout}>
            {/* Liste des produits */}
            <div className={styles.cartItems}>
                <div className={styles.cartHeader}>
                    <h2 className={styles.cartTitle}>Articles ({items.length})</h2>
                    <button
                        className={styles.clearButton}
                        onClick={() => {
                            console.log('🛒 Clear cart clicked');
                            clearCart();
                        }}
                        aria-label="Vider le panier"
                    >
                        Vider le panier
                    </button>
                </div>

                <div className={styles.itemsList}>
                    {items.map((item) => {
                        console.log('🛒 Rendering item:', item.product.id, item.product.name);
                        return (
                            <div key={item.product.id} className={styles.cartItem}>
                                {/* Image du produit */}
                                <Link href={`/products/${item.product.slug}`} className={styles.itemImage}>
                                    <Image
                                        src={item.product.images?.[0] || item.product.imageUrl}
                                        alt={item.product.name}
                                        width={120}
                                        height={120}
                                        className={styles.image}
                                    />
                                </Link>

                                {/* Informations du produit */}
                                <div className={styles.itemInfo}>
                                    <Link href={`/products/${item.product.slug}`} className={styles.itemName}>
                                        {item.product.name}
                                    </Link>

                                    {item.product.brand && (
                                        <p className={styles.itemBrand}>{item.product.brand}</p>
                                    )}

                                    <div className={styles.itemPrice}>
                                        {item.product.discount && item.product.discount > 0 && (
                                            <span className={styles.comparePrice}>
                                                {(item.product.price / (1 - item.product.discount / 100)).toFixed(2)} €
                                            </span>
                                        )}
                                        <span className={styles.currentPrice}>
                                            {item.product.price.toFixed(2)} €
                                        </span>
                                    </div>

                                    {/* Mobile: Quantité et suppression */}
                                    <div className={styles.itemActionsMobile}>
                                        <div className={styles.quantityControl}>
                                            <button
                                                className={styles.quantityBtn}
                                                onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                                aria-label="Diminuer la quantité"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className={styles.quantityValue}>{item.quantity}</span>
                                            <button
                                                className={styles.quantityBtn}
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                aria-label="Augmenter la quantité"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => removeItem(item.product.id)}
                                            aria-label="Supprimer l'article"
                                        >
                                            Supprimer
                                        </button>
                                    </div>
                                </div>

                                {/* Desktop: Quantité */}
                                <div className={styles.itemQuantityDesktop}>
                                    <div className={styles.quantityControl}>
                                        <button
                                            className={styles.quantityBtn}
                                            onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                            aria-label="Diminuer la quantité"
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span className={styles.quantityValue}>{item.quantity}</span>
                                        <button
                                            className={styles.quantityBtn}
                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                            aria-label="Augmenter la quantité"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Desktop: Sous-total */}
                                <div className={styles.itemSubtotal}>
                                    <span className={styles.subtotalAmount}>
                                        {(item.product.price * item.quantity).toFixed(2)} €
                                    </span>
                                </div>

                                {/* Desktop: Suppression */}
                                <div className={styles.itemRemoveDesktop}>
                                    <button
                                        className={styles.removeBtnIcon}
                                        onClick={() => {
                                            console.log('🛒 Remove item clicked:', item.product.id);
                                            removeItem(item.product.id);
                                        }}
                                        aria-label="Supprimer l'article"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="3 6 5 6 21 6" />
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                            <line x1="10" y1="11" x2="10" y2="17" />
                                            <line x1="14" y1="11" x2="14" y2="17" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bouton continuer les achats */}
                <div className={styles.continueShoppingContainer}>
                    <Link href="/products">
                        <Button variant="outline" size="lg">
                            ← Continuer les achats
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Résumé de la commande */}
            <aside className={styles.orderSummary}>
                <div className={styles.summaryCard}>
                    <h2 className={styles.summaryTitle}>Récapitulatif</h2>

                    <div className={styles.summaryContent}>
                        <div className={styles.summaryRow}>
                            <span className={styles.summaryLabel}>Sous-total</span>
                            <span className={styles.summaryValue}>{totalPrice.toFixed(2)} €</span>
                        </div>

                        <div className={styles.summaryRow}>
                            <span className={styles.summaryLabel}>Livraison</span>
                            <span className={styles.summaryValue}>
                                {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}
                            </span>
                        </div>

                        {/* Message livraison gratuite */}
                        {totalPrice < 50 && (
                            <div className={styles.shippingNotice}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 16v-4" />
                                    <path d="M12 8h.01" />
                                </svg>
                                <span>
                                    Plus que <strong>{(50 - totalPrice).toFixed(2)} €</strong> pour la livraison gratuite
                                </span>
                            </div>
                        )}

                        <div className={styles.summaryDivider} />

                        <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                            <span className={styles.summaryLabel}>Total</span>
                            <span className={styles.summaryTotalValue}>{finalTotal.toFixed(2)} €</span>
                        </div>
                    </div>

                    <div className={styles.summaryActions}>
                        <Link href="/checkout">
                            <Button size="lg" className={styles.checkoutBtn}>
                                Passer la commande
                            </Button>
                        </Link>

                        <div className={styles.securePayment}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <span>Paiement sécurisé</span>
                        </div>
                    </div>
                </div>

                {/* Avantages */}
                <div className={styles.benefits}>
                    <div className={styles.benefit}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        <div>
                            <strong>Livraison rapide</strong>
                            <p>Expédition sous 24h</p>
                        </div>
                    </div>

                    <div className={styles.benefit}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                            <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                        <div>
                            <strong>Retour gratuit</strong>
                            <p>Sous 30 jours</p>
                        </div>
                    </div>

                    <div className={styles.benefit}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                        <div>
                            <strong>Support client</strong>
                            <p>7j/7 disponible</p>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
