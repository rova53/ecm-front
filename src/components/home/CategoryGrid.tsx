import Link from 'next/link';

import styles from './CategoryGrid.module.css';

interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
    productCount?: number;
}

interface CategoryGridProps {
    categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>Catégories populaires</h2>
                <Link href="/products" className={styles.viewAll}>
                    Voir tout
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </Link>
            </div>

            <div className={styles.grid}>
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={`/products?category=${category.slug}`}
                        className={styles.card}
                    >
                        <div
                            className={styles.image}
                            style={{ backgroundImage: `url(${category.image})` }}
                        >
                            <div className={styles.overlay} />
                        </div>
                        <div className={styles.content}>
                            <h3 className={styles.name}>{category.name}</h3>
                            {category.productCount !== undefined && (
                                <p className={styles.count}>
                                    {category.productCount} produit{category.productCount > 1 ? 's' : ''}
                                </p>
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
