import { useState, useEffect, useRef, useCallback } from 'react';
import { productService } from '@/services/product.service';
import type { Product } from '@/types';

interface UseSearchOptions {
    debounceTime?: number;
    minQueryLength?: number;
    maxResults?: number;
}

interface UseSearchResult {
    query: string;
    setQuery: (query: string) => void;
    results: Product[];
    isLoading: boolean;
    error: string | null;
    clearQuery: () => void;
    search: (searchQuery: string) => Promise<void>;
}

/**
 * Hook personnalisé pour gérer la recherche de produits
 * avec debounce et gestion des états de chargement
 */
export function useSearch(options: UseSearchOptions = {}): UseSearchResult {
    const {
        debounceTime = 300,
        minQueryLength = 2,
        maxResults = 10,
    } = options;

    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const debounceRef = useRef<NodeJS.Timeout>();

    const search = useCallback(
        async (searchQuery: string) => {
            if (searchQuery.trim().length < minQueryLength) {
                setResults([]);
                setError(null);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                const searchResults = await productService.search(searchQuery);
                setResults(searchResults.slice(0, maxResults));
            } catch (err) {
                setError('Erreur lors de la recherche');
                setResults([]);
                console.error('Search error:', err);
            } finally {
                setIsLoading(false);
            }
        },
        [minQueryLength, maxResults]
    );

    // Recherche avec debounce
    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        if (query.trim().length < minQueryLength) {
            setResults([]);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);

        debounceRef.current = setTimeout(() => {
            search(query);
        }, debounceTime);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query, minQueryLength, debounceTime, search]);

    const clearQuery = useCallback(() => {
        setQuery('');
        setResults([]);
        setError(null);
    }, []);

    return {
        query,
        setQuery,
        results,
        isLoading,
        error,
        clearQuery,
        search,
    };
}
