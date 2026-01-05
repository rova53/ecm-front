/**
 * Store global unifié - Point d'entrée pour tous les stores de l'application
 * 
 * Ce fichier expose tous les stores de l'application et fournit des utilitaires
 * pour les gérer de manière centralisée.
 */

// Imports des stores
import { useAuthStore } from './auth.store';
import { useCartStore } from './cart.store';
import { useNotificationStore } from './notification.store';
import { useProductCacheStore } from './product-cache.store';
import { useErrorStore } from './error.store';

// Exports individuels des stores
export { useAuthStore } from './auth.store';
export type { User, Session } from './auth.store';

export { useCartStore } from './cart.store';
export type { CartItem, CartState } from './cart.store';

export { useNotificationStore } from './notification.store';
export type { Notification } from '../types/notification.types';

export { useProductCacheStore } from './product-cache.store';
export type { CachedProduct, ProductCacheState } from './product-cache.store';

export { useErrorStore } from './error.store';
export type { AppError, ErrorType, ErrorSeverity } from './error.store';

// Hook combiné pour accéder à tous les stores
export const useStore = () => {
    const auth = useAuthStore();
    const cart = useCartStore();
    const notifications = useNotificationStore();
    const productCache = useProductCacheStore();
    const errors = useErrorStore();

    return {
        auth,
        cart,
        notifications,
        productCache,
        errors,
    };
};

// Fonction utilitaire pour réinitialiser tous les stores
export const resetAllStores = () => {
    if (typeof window === 'undefined') return;

    // Réinitialiser tous les stores
    useAuthStore.getState().logout();
    useCartStore.getState().clearCart();
    useErrorStore.getState().clearAllErrors();
    useNotificationStore.getState().clearAll();
    useProductCacheStore.getState().invalidateAll();

    // Nettoyer le localStorage
    localStorage.removeItem('auth-storage');
    localStorage.removeItem('cart-storage');
    localStorage.removeItem('product-cache-storage');

    console.info('Tous les stores ont été réinitialisés');
};

// Fonction pour obtenir l'état complet de l'application (debug/dev)
export const getApplicationState = () => {
    if (typeof window === 'undefined') {
        return null;
    }

    return {
        auth: useAuthStore.getState(),
        errors: useErrorStore.getState(),
        cart: useCartStore.getState(),
        notifications: useNotificationStore.getState(),
        productCache: useProductCacheStore.getState(),
    };
};

// Fonction pour exporter l'état (sauvegarde)
export const exportApplicationState = () => {
    const state = getApplicationState();
    if (!state) return null;

    return {
        auth: {
            user: state.auth.user,
            isAuthenticated: state.auth.isAuthenticated,
        },
        cart: {
            items: state.cart.items,
        },
        timestamp: new Date().toISOString(),
    };
};

// Fonction pour importer l'état (restauration)
export const importApplicationState = (stateJson: string) => {
    try {
        const state = JSON.parse(stateJson);

        if (state.auth?.user) {
            useAuthStore.getState().login(state.auth.user);
        }

        if (state.cart?.items) {
            state.cart.items.forEach((item: any) => {
                useCartStore.getState().addItem(item.product, item.quantity);
            });
        }

        console.info('État de l\'application restauré avec succès');
        return true;
    } catch (error) {
        console.error('Erreur lors de l\'importation de l\'état:', error);
        return false;
    }
};

// Type pour les sélecteurs combinés
export type StoreSelector<T> = (state: ReturnType<typeof useStore>) => T;

// Hook avec sélecteur pour optimiser les re-rendus
export const useStoreSelector = <T,>(selector: StoreSelector<T>): T => {
    const store = useStore();
    return selector(store);
};

// Exemple d'utilisation:
// const cartTotal = useStoreSelector((store) => store.cart.getFinalTotal());
// const userName = useStoreSelector((store) => store.auth.user?.name);

export default {
    useStore,
    useAuthStore,
    useCartStore,
    useErrorStore,
    useNotificationStore,
    useProductCacheStore,
    resetAllStores,
    getApplicationState,
    exportApplicationState,
    importApplicationState,
};
