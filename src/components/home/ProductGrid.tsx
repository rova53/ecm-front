import Link from 'next/link';
import { Badge, Button } from '@/components/ui';
import type { Product } from '@/types';

import styles from './ProductGrid.module.css';

interface ProductGridProps {
    title: string;
    products: Product[];
    showViewAll?: boolean;
    viewAllLink?: string;
}

export function ProductGrid({
    title,
    products,
    showViewAll = true,
    viewAllLink = '/products',
}: ProductGridProps) {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                {showViewAll && (
                    <Link href={viewAllLink} className={styles.viewAll}>
                        Voir tout
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </Link>
                )}
            </div>

            <div className={styles.grid}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}

interface ProductCardProps {
    product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    const isInStock = product.stock > 0;
    const hasDiscount = false; // TODO: Ajouter discount au type Product

    return (
        <Link href={`/products/${product.slug}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={product.imageUrl} alt={product.name} className={styles.image} />
                {hasDiscount && (
                    <div className={styles.badge}>
                        <Badge variant="danger">-20%</Badge>
                    </div>
                )}
                {!isInStock && (
                    <div className={styles.outOfStock}>
                        <Badge variant="secondary">Rupture de stock</Badge>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <p className={styles.category}>{product.category}</p>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>

                <div className={styles.footer}>
                    <div className={styles.priceWrapper}>
                        <span className={styles.price}>{product.price.toFixed(2)} €</span>
                        {hasDiscount && <span className={styles.oldPrice}>99.99 €</span>}
                    </div>

                    <Button size="sm" disabled={!isInStock}>
                        {isInStock ? 'Ajouter' : 'Indisponible'}
                    </Button>
                </div>
            </div>
        </Link>
    );
}
