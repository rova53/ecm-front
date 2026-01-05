'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Product } from '@/types';
import { ProductCard } from './ProductCard';
import styles from './NoResults.module.css';

interface NoResultsProps {
    searchQuery?: string;
    hasActiveFilters?: boolean;
    onClearFilters?: () => void;
    suggestedProducts?: Product[];
    onAddToCart?: (product: Product) => void;
}

export function NoResults({
    searchQuery,
    hasActiveFilters = false,
    onClearFilters,
    suggestedProducts = [],
    onAddToCart,
}: NoResultsProps) {
    const router = useRouter();

    const handleNewSearch = () => {
        // Focus sur la barre de recherche
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) {
            searchInput.focus();
            searchInput.select();
        }
    };

    return (
        <div className={styles.noResults}>
            <div className={styles.iconContainer}>
                <svg
                    className={styles.icon}
                    width="80"
                    height="80"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
            </div>

            <h2 className={styles.title}>
                {searchQuery ? (
                    <>
                        Aucun résultat pour <span className={styles.query}>"{searchQuery}"</span>
                    </>
                ) : (
                    'Aucun produit trouvé'
                )}
            </h2>

            <div className={styles.suggestions}>
                <h3 className={styles.suggestionsTitle}>Suggestions :</h3>
                <ul className={styles.suggestionsList}>
                    <li>Vérifiez l'orthographe des mots</li>
                    <li>Essayez des mots-clés plus généraux</li>
                    <li>Utilisez des synonymes ou des termes différents</li>
                    {hasActiveFilters && <li>Supprimez certains filtres pour élargir la recherche</li>}
                </ul>
            </div>

            <div className={styles.actions}>
                {hasActiveFilters && onClearFilters && (
                    <button onClick={onClearFilters} className={styles.clearFiltersButton}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                        Supprimer tous les filtres
                    </button>
                )}

                <button onClick={handleNewSearch} className={styles.newSearchButton}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    Nouvelle recherche
                </button>

                <Link href="/" className={styles.homeButton}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    Retour à l'accueil
                </Link>
            </div>

            {/* Suggested Products */}
            {suggestedProducts.length > 0 && (
                <div className={styles.suggested}>
                    <h3 className={styles.suggestedTitle}>
                        {searchQuery ? 'Produits populaires' : 'Découvrez nos produits'}
                    </h3>
                    <div className={styles.suggestedGrid}>
                        {suggestedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Popular Categories */}
            <div className={styles.categories}>
                <h3 className={styles.categoriesTitle}>Parcourir par catégorie</h3>
                <div className={styles.categoriesGrid}>
                    <Link href="/products?category=électronique" className={styles.categoryCard}>
                        <span className={styles.categoryIcon}>📱</span>
                        <span className={styles.categoryName}>Électronique</span>
                    </Link>
                    <Link href="/products?category=mode" className={styles.categoryCard}>
                        <span className={styles.categoryIcon}>👕</span>
                        <span className={styles.categoryName}>Mode</span>
                    </Link>
                    <Link href="/products?category=sport" className={styles.categoryCard}>
                        <span className={styles.categoryIcon}>⚽</span>
                        <span className={styles.categoryName}>Sport</span>
                    </Link>
                    <Link href="/products?category=maison" className={styles.categoryCard}>
                        <span className={styles.categoryIcon}>🏠</span>
                        <span className={styles.categoryName}>Maison</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
