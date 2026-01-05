'use client';

import { Select } from '@/components/ui';

import styles from './ProductSort.module.css';

export type SortOption =
    | 'relevance'
    | 'price-asc'
    | 'price-desc'
    | 'name-asc'
    | 'name-desc'
    | 'newest'
    | 'rating';

interface ProductSortProps {
    value: SortOption;
    onChange: (value: SortOption) => void;
    resultsCount: number;
}

const sortOptions = [
    { value: 'relevance', label: 'Pertinence' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'name-asc', label: 'Nom A-Z' },
    { value: 'name-desc', label: 'Nom Z-A' },
    { value: 'newest', label: 'Nouveautés' },
    { value: 'rating', label: 'Meilleures notes' },
];

export function ProductSort({ value, onChange, resultsCount }: ProductSortProps) {
    return (
        <div className={styles.container}>
            <span className={styles.resultsCount}>
                {resultsCount} {resultsCount > 1 ? 'produits' : 'produit'}
            </span>

            <div className={styles.sortWrapper}>
                <label htmlFor="sort-select" className={styles.label}>
                    Trier par :
                </label>
                <Select
                    id="sort-select"
                    value={value}
                    onChange={(e) => onChange(e.target.value as SortOption)}
                    options={sortOptions}
                />
            </div>
        </div>
    );
}
