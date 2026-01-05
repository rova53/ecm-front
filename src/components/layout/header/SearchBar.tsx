'use client';

import { useState, useEffect, useRef, FormEvent, KeyboardEvent } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { productService } from '@/services/product.service';
import type { Product } from '@/types';

import styles from './SearchBar.module.css';

export function SearchBar() {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const router = useRouter();
    const pathname = usePathname();
    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<NodeJS.Timeout>();

    // Extraire la locale du pathname
    const locale = pathname.split('/')[1] || 'fr';

    // Fermer les suggestions lors d'un clic à l'extérieur
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Recherche avec debounce
    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        if (query.trim().length < 2) {
            setSuggestions([]);
            setIsOpen(false);
            return;
        }

        setIsLoading(true);

        debounceRef.current = setTimeout(async () => {
            try {
                const results = await productService.search(query);
                setSuggestions(results.slice(0, 6)); // Limiter à 6 suggestions
                setIsOpen(results.length > 0);
                setSelectedIndex(-1);
            } catch (error) {
                console.error('Erreur lors de la recherche:', error);
                setSuggestions([]);
            } finally {
                setIsLoading(false);
            }
        }, 300); // Debounce de 300ms

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/${locale}/products?search=${encodeURIComponent(query)}`);
            setQuery('');
            setIsOpen(false);
            inputRef.current?.blur();
        }
    };

    const handleClear = () => {
        setQuery('');
        setSuggestions([]);
        setIsOpen(false);
        inputRef.current?.focus();
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen || suggestions.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex((prev) =>
                    prev < suggestions.length - 1 ? prev + 1 : prev
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
                break;
            case 'Enter':
                if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
                    e.preventDefault();
                    const selectedProduct = suggestions[selectedIndex];
                    router.push(`/${locale}/products/${selectedProduct.slug}`);
                    setQuery('');
                    setIsOpen(false);
                    inputRef.current?.blur();
                }
                break;
            case 'Escape':
                setIsOpen(false);
                inputRef.current?.blur();
                break;
        }
    };

    const handleSuggestionClick = (product: Product) => {
        router.push(`/${locale}/products/${product.slug}`);
        setQuery('');
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR',
        }).format(price);
    };

    const highlightMatch = (text: string, query: string) => {
        const parts = text.split(new RegExp(`(${query})`, 'gi'));
        return (
            <span>
                {parts.map((part, index) =>
                    part.toLowerCase() === query.toLowerCase() ? (
                        <mark key={index} className={styles.highlight}>
                            {part}
                        </mark>
                    ) : (
                        part
                    )
                )}
            </span>
        );
    };

    return (
        <div className={styles.searchBar} ref={searchRef}>
            <form className={styles.searchForm} onSubmit={handleSubmit}>
                <div className={styles.searchInput}>
                    <svg
                        className={styles.searchIcon}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Rechercher des produits..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className={styles.input}
                        autoComplete="off"
                    />
                    {isLoading && (
                        <div className={styles.loadingSpinner}>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="12" cy="12" r="10" opacity="0.25" />
                                <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                            </svg>
                        </div>
                    )}
                    {query && !isLoading && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className={styles.clearButton}
                            aria-label="Effacer"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    )}
                </div>
                <button type="submit" className={styles.searchButton}>
                    Rechercher
                </button>
            </form>

            {/* Suggestions dropdown */}
            {isOpen && suggestions.length > 0 && (
                <div className={styles.suggestionsDropdown}>
                    <div className={styles.suggestionsHeader}>
                        <span className={styles.suggestionsTitle}>Suggestions</span>
                        <span className={styles.suggestionsCount}>
                            {suggestions.length} résultat{suggestions.length > 1 ? 's' : ''}
                        </span>
                    </div>
                    <ul className={styles.suggestionsList}>
                        {suggestions.map((product, index) => (
                            <li key={product.id}>
                                <button
                                    type="button"
                                    className={`${styles.suggestionItem} ${index === selectedIndex ? styles.selected : ''
                                        }`}
                                    onClick={() => handleSuggestionClick(product)}
                                    onMouseEnter={() => setSelectedIndex(index)}
                                >
                                    {product.imageUrl && (
                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className={styles.suggestionImage}
                                        />
                                    )}
                                    <div className={styles.suggestionContent}>
                                        <div className={styles.suggestionName}>
                                            {highlightMatch(product.name, query)}
                                        </div>
                                        <div className={styles.suggestionMeta}>
                                            <span className={styles.suggestionCategory}>
                                                {product.category}
                                            </span>
                                            <span className={styles.suggestionPrice}>
                                                {formatPrice(product.price)}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className={styles.suggestionsFooter}>
                        <Link
                            href={`/${locale}/products?search=${encodeURIComponent(query)}`}
                            className={styles.viewAllLink}
                            onClick={() => {
                                setQuery('');
                                setIsOpen(false);
                            }}
                        >
                            Voir tous les résultats
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
