'use client';

import styles from './SearchResultsHeader.module.css';

interface SearchResultsHeaderProps {
    searchQuery?: string;
    totalResults: number;
    currentPage: number;
    totalPages: number;
    itemsPerPage: number;
}

export function SearchResultsHeader({
    searchQuery,
    totalResults,
    currentPage,
    totalPages,
    itemsPerPage,
}: SearchResultsHeaderProps) {
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalResults);

    return (
        <div className={styles.header}>
            <div className={styles.titleSection}>
                <h1 className={styles.title}>
                    {searchQuery ? (
                        <>
                            Résultats pour <span className={styles.query}>"{searchQuery}"</span>
                        </>
                    ) : (
                        'Tous les produits'
                    )}
                </h1>
                {totalResults > 0 && (
                    <div className={styles.stats}>
                        <span className={styles.count}>
                            {totalResults} produit{totalResults > 1 ? 's' : ''}
                        </span>
                        {totalPages > 1 && (
                            <>
                                <span className={styles.separator}>•</span>
                                <span className={styles.pagination}>
                                    Affichage {startItem}-{endItem}
                                </span>
                            </>
                        )}
                    </div>
                )}
            </div>

            {searchQuery && (
                <div className={styles.badge}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    Recherche active
                </div>
            )}
        </div>
    );
}
