'use client';

import { useState } from 'react';
import { Button, Badge } from '@/components/ui';
import type { Product, ProductVariant, VariantOption } from '@/types';

import styles from './ProductDetails.module.css';

interface ProductDetailsProps {
    product: Product;
    onAddToCart: (product: Product, quantity: number, selectedVariants: Record<string, string>) => void;
}

export function ProductDetails({ product, onAddToCart }: ProductDetailsProps) {
    const [quantity, setQuantity] = useState(1);
    const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

    const isInStock = product.stock > 0;
    const hasDiscount = product.discount && product.discount > 0;
    const finalPrice = hasDiscount
        ? product.price * (1 - product.discount! / 100)
        : product.price;

    const handleVariantChange = (variantName: string, optionId: string) => {
        setSelectedVariants((prev) => ({
            ...prev,
            [variantName]: optionId,
        }));
    };

    const handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        if (isInStock) {
            onAddToCart(product, quantity, selectedVariants);
        }
    };

    // Check if all required variants are selected
    const allVariantsSelected =
        !product.variants ||
        product.variants.every((variant) => selectedVariants[variant.name]);

    return (
        <div className={styles.details}>
            {/* Brand */}
            {product.brand && <div className={styles.brand}>{product.brand}</div>}

            {/* Title */}
            <h1 className={styles.title}>{product.name}</h1>

            {/* Rating & Reviews */}
            {product.rating !== undefined && (
                <div className={styles.rating}>
                    <div className={styles.stars}>
                        {[...Array(5)].map((_, i) => (
                            <svg
                                key={i}
                                className={i < Math.floor(product.rating!) ? styles.starFilled : styles.starEmpty}
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                        ))}
                    </div>
                    <span className={styles.ratingText}>
                        {product.rating.toFixed(1)} ({product.reviews?.length || 0} avis)
                    </span>
                </div>
            )}

            {/* Price */}
            <div className={styles.priceSection}>
                <div className={styles.priceWrapper}>
                    <span className={styles.price}>{finalPrice.toFixed(2)} €</span>
                    {hasDiscount && (
                        <>
                            <span className={styles.oldPrice}>{product.price.toFixed(2)} €</span>
                            <Badge variant="danger">-{product.discount}%</Badge>
                        </>
                    )}
                </div>
                {product.isNew && <Badge variant="info">Nouveau</Badge>}
            </div>

            {/* Stock Status */}
            <div className={styles.stock}>
                {isInStock ? (
                    <>
                        <div className={styles.stockIndicator} />
                        <span className={styles.stockText}>
                            En stock ({product.stock} disponible{product.stock > 1 ? 's' : ''})
                        </span>
                    </>
                ) : (
                    <>
                        <div className={`${styles.stockIndicator} ${styles.outOfStock}`} />
                        <span className={styles.stockText}>Rupture de stock</span>
                    </>
                )}
            </div>

            {/* Short Description */}
            <p className={styles.description}>{product.description}</p>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
                <div className={styles.variants}>
                    {product.variants.map((variant) => (
                        <div key={variant.id} className={styles.variantGroup}>
                            <label className={styles.variantLabel}>
                                {variant.name}
                                {selectedVariants[variant.name] && (
                                    <span className={styles.selectedValue}>
                                        :{' '}
                                        {
                                            variant.options.find(
                                                (o) => o.id === selectedVariants[variant.name]
                                            )?.value
                                        }
                                    </span>
                                )}
                            </label>
                            <div className={styles.variantOptions}>
                                {variant.options.map((option) => (
                                    <button
                                        key={option.id}
                                        className={`${styles.variantOption} ${selectedVariants[variant.name] === option.id
                                                ? styles.selected
                                                : ''
                                            } ${!option.available ? styles.unavailable : ''}`}
                                        onClick={() =>
                                            option.available &&
                                            handleVariantChange(variant.name, option.id)
                                        }
                                        disabled={!option.available}
                                    >
                                        {option.value}
                                        {option.priceModifier && option.priceModifier > 0 && (
                                            <span className={styles.priceModifier}>
                                                +{option.priceModifier}€
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Quantity Selector */}
            {isInStock && (
                <div className={styles.quantitySection}>
                    <label className={styles.quantityLabel}>Quantité</label>
                    <div className={styles.quantitySelector}>
                        <button
                            className={styles.quantityBtn}
                            onClick={() => handleQuantityChange(-1)}
                            disabled={quantity <= 1}
                            aria-label="Diminuer la quantité"
                        >
                            −
                        </button>
                        <span className={styles.quantity}>{quantity}</span>
                        <button
                            className={styles.quantityBtn}
                            onClick={() => handleQuantityChange(1)}
                            disabled={quantity >= product.stock}
                            aria-label="Augmenter la quantité"
                        >
                            +
                        </button>
                    </div>
                </div>
            )}

            {/* Add to Cart Button */}
            <Button
                size="lg"
                disabled={!isInStock || !allVariantsSelected}
                onClick={handleAddToCart}
                className={styles.addToCartBtn}
            >
                {!isInStock
                    ? 'Rupture de stock'
                    : !allVariantsSelected
                        ? 'Sélectionnez les options'
                        : 'Ajouter au panier'}
            </Button>

            {/* Additional Info */}
            <div className={styles.additionalInfo}>
                <div className={styles.infoItem}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    <span>Livraison gratuite dès 50€</span>
                </div>
                <div className={styles.infoItem}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>Retour gratuit sous 30 jours</span>
                </div>
                <div className={styles.infoItem}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                        <line x1="1" y1="10" x2="23" y2="10" />
                    </svg>
                    <span>Paiement sécurisé</span>
                </div>
            </div>
        </div>
    );
}
