'use client';

import styles from './ActiveFilters.module.css';

interface ActiveFiltersProps {
    searchQuery?: string;
    selectedCategories: string[];
    selectedBrands: string[];
    selectedPriceRange: { min: number; max: number } | null;
    inStockOnly: boolean;
    onClearAll: () => void;
    onClearSearch?: () => void;
    onRemoveCategory: (category: string) => void;
    onRemoveBrand: (brand: string) => void;
    onClearPriceRange: () => void;
    onToggleInStock: () => void;
}

export function ActiveFilters({
    searchQuery,
    selectedCategories,
    selectedBrands,
    selectedPriceRange,
    inStockOnly,
    onClearAll,
    onClearSearch,
    onRemoveCategory,
    onRemoveBrand,
    onClearPriceRange,
    onToggleInStock,
}: ActiveFiltersProps) {
    const hasActiveFilters =
        searchQuery ||
        selectedCategories.length > 0 ||
        selectedBrands.length > 0 ||
        selectedPriceRange !== null ||
        inStockOnly;

    if (!hasActiveFilters) {
        return null;
    }

    const formatPriceRange = (range: { min: number; max: number }) => {
        if (range.max === Infinity) {
            return `Plus de ${range.min}€`;
        }
        return `${range.min}€ - ${range.max}€`;
    };

    return (
        <div className={styles.activeFilters}>
            <div className={styles.header}>
                <span className={styles.title}>Filtres actifs</span>
                <button onClick={onClearAll} className={styles.clearAll}>
                    Tout effacer
                </button>
            </div>

            <div className={styles.filters}>
                {searchQuery && onClearSearch && (
                    <div className={styles.filter}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <span className={styles.filterLabel}>Recherche :</span>
                        <span className={styles.filterValue}>"{searchQuery}"</span>
                        <button onClick={onClearSearch} className={styles.removeButton} aria-label="Supprimer">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                )}

                {selectedCategories.map((category) => (
                    <div key={category} className={styles.filter}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
                        </svg>
                        <span className={styles.filterLabel}>Catégorie :</span>
                        <span className={styles.filterValue}>{category}</span>
                        <button
                            onClick={() => onRemoveCategory(category)}
                            className={styles.removeButton}
                            aria-label={`Supprimer ${category}`}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                ))}

                {selectedBrands.map((brand) => (
                    <div key={brand} className={styles.filter}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className={styles.filterLabel}>Marque :</span>
                        <span className={styles.filterValue}>{brand}</span>
                        <button
                            onClick={() => onRemoveBrand(brand)}
                            className={styles.removeButton}
                            aria-label={`Supprimer ${brand}`}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                ))}

                {selectedPriceRange && (
                    <div className={styles.filter}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="2" x2="12" y2="22" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                        <span className={styles.filterLabel}>Prix :</span>
                        <span className={styles.filterValue}>{formatPriceRange(selectedPriceRange)}</span>
                        <button onClick={onClearPriceRange} className={styles.removeButton} aria-label="Supprimer le filtre prix">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                )}

                {inStockOnly && (
                    <div className={styles.filter}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span className={styles.filterLabel}>En stock uniquement</span>
                        <button onClick={onToggleInStock} className={styles.removeButton} aria-label="Supprimer le filtre en stock">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
