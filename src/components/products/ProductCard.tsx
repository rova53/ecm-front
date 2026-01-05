'use client';

import Link from 'next/link';
import { Badge, Button } from '@/components/ui';
import type { Product } from '@/types';

import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const isInStock = product.stock > 0;
    const hasDiscount = product.discount && product.discount > 0;
    const finalPrice = hasDiscount
        ? product.price * (1 - product.discount! / 100)
        : product.price;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (onAddToCart && isInStock) {
            onAddToCart(product);
        }
    };

    return (
        <Link href={`/products/${product.slug}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={product.imageUrl} alt={product.name} className={styles.image} />

                {/* Badges */}
                <div className={styles.badges}>
                    {hasDiscount && (
                        <Badge variant="danger">-{product.discount}%</Badge>
                    )}
                    {product.isNew && (
                        <Badge variant="info">Nouveau</Badge>
                    )}
                </div>

                {!isInStock && (
                    <div className={styles.outOfStock}>
                        <Badge variant="secondary">Rupture de stock</Badge>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                {/* Brand & Category */}
                <div className={styles.meta}>
                    {product.brand && (
                        <span className={styles.brand}>{product.brand}</span>
                    )}
                    <span className={styles.category}>{product.category}</span>
                </div>

                {/* Name */}
                <h3 className={styles.name}>{product.name}</h3>

                {/* Rating */}
                {product.rating !== undefined && (
                    <div className={styles.rating}>
                        <div className={styles.stars}>
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    className={i < Math.floor(product.rating!) ? styles.starFilled : styles.starEmpty}
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            ))}
                        </div>
                        <span className={styles.ratingText}>
                            {product.rating.toFixed(1)}
                        </span>
                    </div>
                )}

                {/* Description */}
                <p className={styles.description}>{product.description}</p>

                {/* Footer: Price & CTA */}
                <div className={styles.footer}>
                    <div className={styles.priceWrapper}>
                        <span className={styles.price}>{finalPrice.toFixed(2)} €</span>
                        {hasDiscount && (
                            <span className={styles.oldPrice}>{product.price.toFixed(2)} €</span>
                        )}
                    </div>

                    <Button
                        size="sm"
                        disabled={!isInStock}
                        onClick={handleAddToCart}
                    >
                        {isInStock ? 'Ajouter' : 'Indisponible'}
                    </Button>
                </div>
            </div>
        </Link>
    );
}
