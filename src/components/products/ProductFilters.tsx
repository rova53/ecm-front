'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui';

import styles from './ProductFilters.module.css';

interface FilterOptions {
    categories: string[];
    brands: string[];
    priceRanges: { label: string; min: number; max: number }[];
}

interface ProductFiltersProps {
    options: FilterOptions;
    selectedCategories: string[];
    selectedBrands: string[];
    selectedPriceRange: { min: number; max: number } | null;
    onCategoryChange: (categories: string[]) => void;
    onBrandChange: (brands: string[]) => void;
    onPriceRangeChange: (range: { min: number; max: number } | null) => void;
    onInStockChange: (inStock: boolean) => void;
    inStockOnly: boolean;
}

export function ProductFilters({
    options,
    selectedCategories,
    selectedBrands,
    selectedPriceRange,
    onCategoryChange,
    onBrandChange,
    onPriceRangeChange,
    onInStockChange,
    inStockOnly,
}: ProductFiltersProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleCategoryToggle = (category: string) => {
        if (selectedCategories.includes(category)) {
            onCategoryChange(selectedCategories.filter((c) => c !== category));
        } else {
            onCategoryChange([...selectedCategories, category]);
        }
    };

    const handleBrandToggle = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            onBrandChange(selectedBrands.filter((b) => b !== brand));
        } else {
            onBrandChange([...selectedBrands, brand]);
        }
    };

    const handlePriceRangeSelect = (range: { min: number; max: number }) => {
        if (
            selectedPriceRange?.min === range.min &&
            selectedPriceRange?.max === range.max
        ) {
            onPriceRangeChange(null);
        } else {
            onPriceRangeChange(range);
        }
    };

    const clearAllFilters = () => {
        onCategoryChange([]);
        onBrandChange([]);
        onPriceRangeChange(null);
        onInStockChange(false);
    };

    const hasActiveFilters =
        selectedCategories.length > 0 ||
        selectedBrands.length > 0 ||
        selectedPriceRange !== null ||
        inStockOnly;

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                className={styles.mobileToggle}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle filters"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
                Filtres
                {hasActiveFilters && (
                    <span className={styles.badge}>
                        {selectedCategories.length +
                            selectedBrands.length +
                            (selectedPriceRange ? 1 : 0) +
                            (inStockOnly ? 1 : 0)}
                    </span>
                )}
            </button>

            {/* Filters Panel */}
            <aside className={`${styles.filters} ${isOpen ? styles.open : ''}`}>
                {/* Header */}
                <div className={styles.header}>
                    <h3 className={styles.title}>Filtres</h3>
                    {hasActiveFilters && (
                        <button className={styles.clearBtn} onClick={clearAllFilters}>
                            Réinitialiser
                        </button>
                    )}
                </div>

                {/* In Stock Only */}
                <div className={styles.section}>
                    <Checkbox
                        label="En stock uniquement"
                        checked={inStockOnly}
                        onChange={(e) => onInStockChange(e.target.checked)}
                    />
                </div>

                {/* Categories */}
                <div className={styles.section}>
                    <h4 className={styles.sectionTitle}>Catégories</h4>
                    <div className={styles.options}>
                        {options.categories.map((category) => (
                            <Checkbox
                                key={category}
                                label={category}
                                checked={selectedCategories.includes(category)}
                                onChange={() => handleCategoryToggle(category)}
                            />
                        ))}
                    </div>
                </div>

                {/* Brands */}
                <div className={styles.section}>
                    <h4 className={styles.sectionTitle}>Marques</h4>
                    <div className={styles.options}>
                        {options.brands.map((brand) => (
                            <Checkbox
                                key={brand}
                                label={brand}
                                checked={selectedBrands.includes(brand)}
                                onChange={() => handleBrandToggle(brand)}
                            />
                        ))}
                    </div>
                </div>

                {/* Price Range */}
                <div className={styles.section}>
                    <h4 className={styles.sectionTitle}>Prix</h4>
                    <div className={styles.priceRanges}>
                        {options.priceRanges.map((range) => (
                            <button
                                key={`${range.min}-${range.max}`}
                                className={`${styles.priceBtn} ${selectedPriceRange?.min === range.min &&
                                        selectedPriceRange?.max === range.max
                                        ? styles.active
                                        : ''
                                    }`}
                                onClick={() => handlePriceRangeSelect(range)}
                            >
                                {range.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mobile Close Button */}
                <button
                    className={styles.mobileClose}
                    onClick={() => setIsOpen(false)}
                >
                    Appliquer les filtres
                </button>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className={styles.overlay}
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
