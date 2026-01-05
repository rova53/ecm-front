import Link from 'next/link';
import { ProductCard } from '@/components/products';
import type { Product } from '@/types';

import styles from './RelatedProducts.module.css';

interface RelatedProductsProps {
    products: Product[];
    title?: string;
}

export function RelatedProducts({
    products,
    title = 'Produits similaires',
}: RelatedProductsProps) {
    if (products.length === 0) return null;

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                <Link href="/products" className={styles.viewAll}>
                    Voir tout
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </Link>
            </div>

            <div className={styles.grid}>
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}
