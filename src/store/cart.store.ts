import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';
import { Product } from '@/types';

export interface CartItem {
    product: Product;
    quantity: number;
}

// Constantes pour les calculs
const SHIPPING_THRESHOLD = 50; // Livraison gratuite au-dessus de 50€
const SHIPPING_COST = 4.99; // Frais de port standard
const MAX_QUANTITY = 99;

export interface CartState {
    items: CartItem[];
    hydrated: boolean;

    // Actions principales
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;

    // Calculs optimisés
    getTotalPrice: () => number;
    getTotalItems: () => number;
    getItemCount: (productId: string) => number;
    hasItem: (productId: string) => boolean;

    // Réductions et promotions
    getDiscount: () => number;
    getSubtotal: () => number;
    getTax: (taxRate?: number) => number;
    getShipping: () => number;
    getFinalTotal: () => number;

    // Gestion de l'hydratation
    setHydrated: (hydrated: boolean) => void;

    // Validation
    validateStock: () => { valid: boolean; issues: string[] };
}

export const useCartStore = create<CartState>()(
    devtools(
        persist(
            (set, get) => ({
                items: [],
                hydrated: false,

                addItem: (product, quantity = 1) => {
                    set(
                        (state) => {
                            const existingItem = state.items.find(
                                (item) => item.product.id === product.id
                            );

                            if (existingItem) {
                                // Vérifier le stock avant d'ajouter
                                const newQuantity = existingItem.quantity + quantity;
                                if (newQuantity > product.stock) {
                                    console.warn(
                                        `Stock insuffisant pour ${product.name}. Stock disponible: ${product.stock}`
                                    );
                                    return state;
                                }

                                return {
                                    items: state.items.map((item) =>
                                        item.product.id === product.id
                                            ? { ...item, quantity: newQuantity }
                                            : item
                                    ),
                                };
                            }

                            // Vérifier le stock pour un nouveau produit
                            if (quantity > product.stock) {
                                console.warn(
                                    `Stock insuffisant pour ${product.name}. Stock disponible: ${product.stock}`
                                );
                                return state;
                            }

                            return {
                                items: [...state.items, { product, quantity }],
                            };
                        },
                        false,
                        'cart/addItem'
                    );
                },

                removeItem: (productId) => {
                    set(
                        (state) => ({
                            items: state.items.filter((item) => item.product.id !== productId),
                        }),
                        false,
                        'cart/removeItem'
                    );
                },

                updateQuantity: (productId, quantity) => {
                    if (quantity <= 0) {
                        get().removeItem(productId);
                        return;
                    }

                    set(
                        (state) => {
                            const item = state.items.find((item) => item.product.id === productId);

                            if (item && quantity > item.product.stock) {
                                console.warn(
                                    `Stock insuffisant pour ${item.product.name}. Stock disponible: ${item.product.stock}`
                                );
                                return state;
                            }

                            return {
                                items: state.items.map((item) =>
                                    item.product.id === productId ? { ...item, quantity } : item
                                ),
                            };
                        },
                        false,
                        'cart/updateQuantity'
                    );
                },

                clearCart: () => {
                    set({ items: [] }, false, 'cart/clearCart');
                },

                getTotalPrice: () => {
                    const { items } = get();
                    return items.reduce((total, item) => {
                        const price = item.product.discount
                            ? item.product.price * (1 - item.product.discount / 100)
                            : item.product.price;
                        return total + price * item.quantity;
                    }, 0);
                },

                getTotalItems: () => {
                    const { items } = get();
                    return items.reduce((total, item) => total + item.quantity, 0);
                },

                getItemCount: (productId) => {
                    const { items } = get();
                    const item = items.find((item) => item.product.id === productId);
                    return item ? item.quantity : 0;
                },

                hasItem: (productId) => {
                    const { items } = get();
                    return items.some((item) => item.product.id === productId);
                },

                getDiscount: () => {
                    const { items } = get();
                    return items.reduce((total, item) => {
                        if (item.product.discount) {
                            const discountAmount =
                                item.product.price * (item.product.discount / 100) * item.quantity;
                            return total + discountAmount;
                        }
                        return total;
                    }, 0);
                },

                getSubtotal: () => {
                    const { items } = get();
                    return items.reduce((total, item) => {
                        return total + item.product.price * item.quantity;
                    }, 0);
                },

                getTax: (taxRate = 0.2) => {
                    // TVA par défaut 20%
                    return get().getTotalPrice() * taxRate;
                },

                getShipping: () => {
                    const total = get().getTotalPrice();
                    return total >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
                },

                getFinalTotal: () => {
                    return get().getTotalPrice() + get().getShipping();
                },

                setHydrated: (hydrated) => {
                    set({ hydrated }, false, 'cart/setHydrated');
                },

                validateStock: () => {
                    const { items } = get();
                    const issues: string[] = [];
                    let valid = true;

                    items.forEach((item) => {
                        if (item.quantity > item.product.stock) {
                            valid = false;
                            issues.push(
                                `${item.product.name}: demandé ${item.quantity}, disponible ${item.product.stock}`
                            );
                        }
                        if (item.product.stock === 0) {
                            valid = false;
                            issues.push(`${item.product.name}: produit en rupture de stock`);
                        }
                    });

                    return { valid, issues };
                },
            }),
            {
                name: 'cart-storage',
                storage: createJSONStorage(() => localStorage),
                skipHydration: true,
                // Persister seulement certains champs
                partialize: (state) => ({ items: state.items }),
                onRehydrateStorage: () => (state) => {
                    if (state) {
                        state.setHydrated(true);
                    }
                },
            }
        ),
        {
            name: 'CartStore',
            enabled: process.env.NODE_ENV === 'development',
        }
    )
);
