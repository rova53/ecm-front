'use client';

import Link from 'next/link';
import { Button } from '@/components/ui';
import type { CartItem } from '@/types';

import styles from './CartItem.module.css';

interface CartItemProps {
    item: CartItem;
    onUpdateQuantity: (productId: string, quantity: number) => void;
    onRemove: (productId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    const { product, quantity } = item;
    const hasDiscount = product.discount && product.discount > 0;
    const finalPrice = hasDiscount
        ? product.price * (1 - product.discount! / 100)
        : product.price;
    const itemTotal = finalPrice * quantity;

    const handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            onUpdateQuantity(product.id, newQuantity);
        }
    };

    return (
        <div className={styles.item}>
            {/* Image */}
            <Link href={`/products/${product.slug}`} className={styles.imageLink}>
                <img src={product.imageUrl} alt={product.name} className={styles.image} />
            </Link>

            {/* Details */}
            <div className={styles.details}>
                <Link href={`/products/${product.slug}`} className={styles.name}>
                    {product.name}
                </Link>

                {product.brand && (
                    <div className={styles.brand}>{product.brand}</div>
                )}

                <div className={styles.priceWrapper}>
                    <span className={styles.price}>{finalPrice.toFixed(2)} €</span>
                    {hasDiscount && (
                        <span className={styles.oldPrice}>{product.price.toFixed(2)} €</span>
                    )}
                </div>

                {/* Quantity Selector */}
                <div className={styles.quantity}>
                    <button
                        className={styles.quantityBtn}
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        aria-label="Diminuer la quantité"
                    >
                        −
                    </button>
                    <span className={styles.quantityValue}>{quantity}</span>
                    <button
                        className={styles.quantityBtn}
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= product.stock}
                        aria-label="Augmenter la quantité"
                    >
                        +
                    </button>
                </div>

                <div className={styles.total}>
                    Total: <strong>{itemTotal.toFixed(2)} €</strong>
                </div>
            </div>

            {/* Remove Button */}
            <button
                className={styles.removeBtn}
                onClick={() => onRemove(product.id)}
                aria-label="Retirer du panier"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            </button>
        </div>
    );
}
