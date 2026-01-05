import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product } from '@/types';

export interface CachedProduct {
    data: Product;
    timestamp: number;
    expiresAt: number;
}

interface CachedProducts {
    data: Product[];
    timestamp: number;
    expiresAt: number;
    query?: string;
    filters?: Record<string, any>;
}

export interface ProductCacheState {
    // Cache individuel par ID
    products: Map<string, CachedProduct>;

    // Cache de listes de produits
    productLists: Map<string, CachedProducts>;

    // Configuration du cache
    defaultTTL: number; // Durée de vie par défaut en ms (5 minutes)
    maxCacheSize: number; // Nombre max d'entrées

    // Actions
    setProduct: (product: Product, ttl?: number) => void;
    getProduct: (id: string) => Product | null;

    setProductList: (key: string, products: Product[], filters?: Record<string, any>, ttl?: number) => void;
    getProductList: (key: string) => Product[] | null;

    invalidateProduct: (id: string) => void;
    invalidateProductList: (key: string) => void;
    invalidateAll: () => void;

    // Nettoyage automatique
    cleanExpired: () => void;

    // Statistiques
    getStats: () => {
        productsCount: number;
        listsCount: number;
        totalSize: number;
        hitRate: number;
    };
}

// Statistiques pour calculer le hit rate
let cacheHits = 0;
let cacheMisses = 0;

export const useProductCacheStore = create<ProductCacheState>()(
    persist(
        (set, get) => ({
            products: new Map(),
            productLists: new Map(),
            defaultTTL: 5 * 60 * 1000, // 5 minutes
            maxCacheSize: 100,

            setProduct: (product, ttl) => {
                set((state) => {
                    const newProducts = new Map(state.products);
                    const expiresAt = Date.now() + (ttl || state.defaultTTL);

                    newProducts.set(product.id, {
                        data: product,
                        timestamp: Date.now(),
                        expiresAt,
                    });

                    // Limiter la taille du cache
                    if (newProducts.size > state.maxCacheSize) {
                        const firstKey = newProducts.keys().next().value;
                        if (firstKey !== undefined) {
                            newProducts.delete(firstKey);
                        }
                    }

                    return { products: newProducts };
                });
            },

            getProduct: (id) => {
                const cached = get().products.get(id);

                if (!cached) {
                    cacheMisses++;
                    return null;
                }

                // Vérifier l'expiration
                if (Date.now() > cached.expiresAt) {
                    get().invalidateProduct(id);
                    cacheMisses++;
                    return null;
                }

                cacheHits++;
                return cached.data;
            },

            setProductList: (key, products, filters, ttl) => {
                set((state) => {
                    const newLists = new Map(state.productLists);
                    const expiresAt = Date.now() + (ttl || state.defaultTTL);

                    newLists.set(key, {
                        data: products,
                        timestamp: Date.now(),
                        expiresAt,
                        query: key,
                        filters,
                    });

                    // Limiter la taille du cache
                    if (newLists.size > state.maxCacheSize / 2) {
                        const firstKey = newLists.keys().next().value;
                        if (firstKey !== undefined) {
                            newLists.delete(firstKey);
                        }
                    }

                    return { productLists: newLists };
                });
            },

            getProductList: (key) => {
                const cached = get().productLists.get(key);

                if (!cached) {
                    cacheMisses++;
                    return null;
                }

                // Vérifier l'expiration
                if (Date.now() > cached.expiresAt) {
                    get().invalidateProductList(key);
                    cacheMisses++;
                    return null;
                }

                cacheHits++;
                return cached.data;
            },

            invalidateProduct: (id) => {
                set((state) => {
                    const newProducts = new Map(state.products);
                    newProducts.delete(id);
                    return { products: newProducts };
                });
            },

            invalidateProductList: (key) => {
                set((state) => {
                    const newLists = new Map(state.productLists);
                    newLists.delete(key);
                    return { productLists: newLists };
                });
            },

            invalidateAll: () => {
                set({
                    products: new Map(),
                    productLists: new Map(),
                });
                cacheHits = 0;
                cacheMisses = 0;
            },

            cleanExpired: () => {
                const now = Date.now();

                set((state) => {
                    // Nettoyer les produits expirés
                    const newProducts = new Map(state.products);
                    for (const [id, cached] of newProducts) {
                        if (now > cached.expiresAt) {
                            newProducts.delete(id);
                        }
                    }

                    // Nettoyer les listes expirées
                    const newLists = new Map(state.productLists);
                    for (const [key, cached] of newLists) {
                        if (now > cached.expiresAt) {
                            newLists.delete(key);
                        }
                    }

                    return {
                        products: newProducts,
                        productLists: newLists,
                    };
                });
            },

            getStats: () => {
                const state = get();
                const totalRequests = cacheHits + cacheMisses;

                return {
                    productsCount: state.products.size,
                    listsCount: state.productLists.size,
                    totalSize: state.products.size + state.productLists.size,
                    hitRate: totalRequests > 0 ? (cacheHits / totalRequests) * 100 : 0,
                };
            },
        }),
        {
            name: 'product-cache-storage',
            storage: createJSONStorage(() => localStorage),
            // Convertir les Maps en objets pour la sérialisation
            serialize: (state) => {
                return JSON.stringify({
                    ...state.state,
                    products: Array.from(state.state.products.entries()),
                    productLists: Array.from(state.state.productLists.entries()),
                });
            },
            deserialize: (str) => {
                const parsed = JSON.parse(str);
                return {
                    ...parsed,
                    state: {
                        ...parsed.state,
                        products: new Map(parsed.state.products),
                        productLists: new Map(parsed.state.productLists),
                    },
                };
            },
        }
    )
);

// Nettoyer automatiquement toutes les 5 minutes
if (typeof window !== 'undefined') {
    setInterval(() => {
        useProductCacheStore.getState().cleanExpired();
    }, 5 * 60 * 1000);
}
