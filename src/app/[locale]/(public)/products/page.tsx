'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui';
import {
    ProductCard,
    ProductFilters,
    ProductSort,
    Pagination,
    NoResults,
    ActiveFilters,
    SearchResultsHeader,
} from '@/components/products';
import { useCartStore } from '@/store/cart.store';
import { useNotificationStore } from '@/store/notification.store';
import type { Product } from '@/types';
import type { SortOption } from '@/components/products/ProductSort';

import styles from './page.module.css';

// Mock data - À remplacer par des appels API
const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Casque Audio Sans Fil Premium',
        slug: 'casque-audio-premium',
        description: 'Réduction de bruit active, autonomie 30h',
        price: 249.99,
        discount: 20,
        stock: 15,
        category: 'Électronique',
        brand: 'Sony',
        rating: 4.5,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        isNew: false,
    },
    {
        id: '2',
        name: 'Montre Connectée Sport',
        slug: 'montre-connectee-sport',
        description: 'Suivi GPS, cardio, résistante à l\'eau',
        price: 199.99,
        stock: 23,
        category: 'Sport',
        brand: 'Garmin',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        isNew: true,
    },
    {
        id: '3',
        name: 'Sac à Dos Élégant',
        slug: 'sac-a-dos-elegant',
        description: 'Design moderne, compartiment laptop',
        price: 79.99,
        discount: 15,
        stock: 42,
        category: 'Mode',
        brand: 'Eastpak',
        rating: 4.2,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        isNew: false,
    },
    {
        id: '4',
        name: 'Lampe LED Intelligente',
        slug: 'lampe-led-intelligente',
        description: 'Contrôle par application, 16M couleurs',
        price: 49.99,
        stock: 18,
        category: 'Maison',
        brand: 'Philips',
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
        isNew: true,
    },
    {
        id: '5',
        name: 'Chaussures Running Pro',
        slug: 'chaussures-running-pro',
        description: 'Amorti optimal, légères et respirantes',
        price: 129.99,
        discount: 25,
        stock: 8,
        category: 'Sport',
        brand: 'Nike',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        isNew: false,
    },
    {
        id: '6',
        name: 'Bouteille Isotherme 500ml',
        slug: 'bouteille-isotherme',
        description: 'Garde au chaud 12h, au froid 24h',
        price: 34.99,
        stock: 67,
        category: 'Sport',
        brand: 'Hydroflask',
        rating: 4.4,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
        isNew: false,
    },
    {
        id: '7',
        name: 'Clavier Mécanique RGB',
        slug: 'clavier-mecanique-rgb',
        description: 'Switches mécaniques, rétroéclairage RGB',
        price: 89.99,
        discount: 10,
        stock: 0,
        category: 'Électronique',
        brand: 'Corsair',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
        isNew: false,
    },
    {
        id: '8',
        name: 'Parfum Élégance 50ml',
        slug: 'parfum-elegance',
        description: 'Notes florales et boisées',
        price: 69.99,
        stock: 31,
        category: 'Beauté',
        brand: 'Dior',
        rating: 4.3,
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
        isNew: true,
    },
    {
        id: '9',
        name: 'Enceinte Bluetooth Portable',
        slug: 'enceinte-bluetooth',
        description: 'Son 360°, étanche IPX7',
        price: 119.99,
        discount: 30,
        stock: 12,
        category: 'Électronique',
        brand: 'JBL',
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        isNew: false,
    },
    {
        id: '10',
        name: 'T-shirt Sport Performance',
        slug: 't-shirt-sport',
        description: 'Tissu respirant, séchage rapide',
        price: 29.99,
        stock: 89,
        category: 'Mode',
        brand: 'Adidas',
        rating: 4.1,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
        isNew: false,
    },
    {
        id: '11',
        name: 'Cafetière Connectée',
        slug: 'cafetiere-connectee',
        description: 'Programmable via smartphone',
        price: 159.99,
        stock: 5,
        category: 'Maison',
        brand: 'Nespresso',
        rating: 4.5,
        imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
        isNew: true,
    },
    {
        id: '12',
        name: 'Tapis de Yoga Premium',
        slug: 'tapis-yoga',
        description: 'Antidérapant, épaisseur 6mm',
        price: 44.99,
        discount: 15,
        stock: 34,
        category: 'Sport',
        brand: 'Manduka',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
        isNew: false,
    },
];

const ITEMS_PER_PAGE = 9;

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('search') || '';

    const { addItem } = useCartStore();
    const { success } = useNotificationStore();

    // Filters state
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState<{
        min: number;
        max: number;
    } | null>(null);
    const [inStockOnly, setInStockOnly] = useState(false);

    // Sort state
    const [sortOption, setSortOption] = useState<SortOption>('relevance');

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);

    const handleAddToCart = (product: Product) => {
        addItem(product, 1);
        success(`${product.name} ajouté au panier`);
    };

    // Check if there are active filters
    const hasActiveFilters =
        selectedCategories.length > 0 ||
        selectedBrands.length > 0 ||
        selectedPriceRange !== null ||
        inStockOnly;

    // Clear all filters
    const clearAllFilters = () => {
        setSelectedCategories([]);
        setSelectedBrands([]);
        setSelectedPriceRange(null);
        setInStockOnly(false);
    };

    // Get popular/suggested products (top rated or new products)
    const suggestedProducts = useMemo(() => {
        return mockProducts
            .filter((p) => p.rating && p.rating >= 4.5 || p.isNew)
            .slice(0, 4);
    }, []);

    // Extract unique values for filters
    const filterOptions = useMemo(() => {
        const categories = [...new Set(mockProducts.map((p) => p.category))];
        const brands = [...new Set(mockProducts.map((p) => p.brand).filter(Boolean))];

        return {
            categories,
            brands: brands as string[],
            priceRanges: [
                { label: 'Moins de 50€', min: 0, max: 50 },
                { label: '50€ - 100€', min: 50, max: 100 },
                { label: '100€ - 200€', min: 100, max: 200 },
                { label: 'Plus de 200€', min: 200, max: Infinity },
            ],
        };
    }, []);

    // Apply filters and sorting
    const filteredAndSortedProducts = useMemo(() => {
        let filtered = mockProducts;

        // Apply search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query) ||
                    (p.brand && p.brand.toLowerCase().includes(query))
            );
        }

        // Apply category filter
        if (selectedCategories.length > 0) {
            filtered = filtered.filter((p) => selectedCategories.includes(p.category));
        }

        // Apply brand filter
        if (selectedBrands.length > 0) {
            filtered = filtered.filter((p) => p.brand && selectedBrands.includes(p.brand));
        }

        // Apply price range filter
        if (selectedPriceRange) {
            filtered = filtered.filter(
                (p) =>
                    p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max
            );
        }

        // Apply in stock filter
        if (inStockOnly) {
            filtered = filtered.filter((p) => p.stock > 0);
        }

        // Apply sorting
        const sorted = [...filtered];
        switch (sortOption) {
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                sorted.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                sorted.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'newest':
                sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
                break;
            case 'rating':
                sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            default:
                // relevance - no sorting
                break;
        }

        return sorted;
    }, [
        searchQuery,
        selectedCategories,
        selectedBrands,
        selectedPriceRange,
        inStockOnly,
        sortOption,
    ]);

    // Pagination
    const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE);
    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredAndSortedProducts, currentPage]);

    // Reset to page 1 when filters change
    const handleFilterChange = (callback: () => void) => {
        callback();
        setCurrentPage(1);
    };

    return (
        <div className={styles.container}>
            {/* Breadcrumb */}
            <Breadcrumb
                items={[
                    { label: 'Accueil', href: '/' },
                    { label: 'Produits', href: '/products' },
                ]}
            />

            <div className={styles.layout}>
                {/* Filters Sidebar */}
                <ProductFilters
                    options={filterOptions}
                    selectedCategories={selectedCategories}
                    selectedBrands={selectedBrands}
                    selectedPriceRange={selectedPriceRange}
                    onCategoryChange={(cats) =>
                        handleFilterChange(() => setSelectedCategories(cats))
                    }
                    onBrandChange={(brands) =>
                        handleFilterChange(() => setSelectedBrands(brands))
                    }
                    onPriceRangeChange={(range) =>
                        handleFilterChange(() => setSelectedPriceRange(range))
                    }
                    onInStockChange={(inStock) =>
                        handleFilterChange(() => setInStockOnly(inStock))
                    }
                    inStockOnly={inStockOnly}
                />

                {/* Main Content */}
                <div className={styles.main}>
                    {/* Search Results Header */}
                    <SearchResultsHeader
                        searchQuery={searchQuery}
                        totalResults={filteredAndSortedProducts.length}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        itemsPerPage={ITEMS_PER_PAGE}
                    />

                    {/* Active Filters */}
                    <ActiveFilters
                        searchQuery={searchQuery}
                        selectedCategories={selectedCategories}
                        selectedBrands={selectedBrands}
                        selectedPriceRange={selectedPriceRange}
                        inStockOnly={inStockOnly}
                        onClearAll={clearAllFilters}
                        onClearSearch={() => window.location.href = window.location.pathname}
                        onRemoveCategory={(cat) =>
                            setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                        }
                        onRemoveBrand={(brand) =>
                            setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                        }
                        onClearPriceRange={() => setSelectedPriceRange(null)}
                        onToggleInStock={() => setInStockOnly(false)}
                    />

                    <ProductSort
                        value={sortOption}
                        onChange={setSortOption}
                        resultsCount={filteredAndSortedProducts.length}
                    />

                    {/* Products Grid or No Results */}
                    {paginatedProducts.length > 0 ? (
                        <>
                            <div className={styles.grid}>
                                {paginatedProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </>
                    ) : (
                        <NoResults
                            searchQuery={searchQuery}
                            hasActiveFilters={hasActiveFilters}
                            onClearFilters={clearAllFilters}
                            suggestedProducts={suggestedProducts}
                            onAddToCart={handleAddToCart}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}

