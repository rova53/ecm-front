/**
 * Types pour les routes de l'application
 */

export type RouteCategory = 'public' | 'auth' | 'protected' | 'admin';

export interface RouteConfig {
    path: string;
    name: string;
    description: string;
    category: RouteCategory;
    requiresAuth: boolean;
    params?: string[];
    searchParams?: string[];
}

/**
 * Configuration de toutes les routes de l'application
 */
export const routes: Record<string, RouteConfig> = {
    // Routes publiques
    home: {
        path: '/',
        name: 'Accueil',
        description: 'Page d\'accueil du site',
        category: 'public',
        requiresAuth: false,
    },
    products: {
        path: '/products',
        name: 'Produits',
        description: 'Liste des produits',
        category: 'public',
        requiresAuth: false,
        searchParams: ['category', 'search', 'sort', 'page'],
    },
    productDetail: {
        path: '/products/[slug]',
        name: 'Détail produit',
        description: 'Page de détail d\'un produit',
        category: 'public',
        requiresAuth: false,
        params: ['slug'],
    },
    cart: {
        path: '/cart',
        name: 'Panier',
        description: 'Panier d\'achats',
        category: 'public',
        requiresAuth: false,
    },
    checkout: {
        path: '/checkout',
        name: 'Finalisation',
        description: 'Page de finalisation de commande',
        category: 'public',
        requiresAuth: false,
    },

    // Routes d'authentification
    login: {
        path: '/login',
        name: 'Connexion',
        description: 'Page de connexion',
        category: 'auth',
        requiresAuth: false,
        searchParams: ['from'],
    },
    register: {
        path: '/register',
        name: 'Inscription',
        description: 'Page d\'inscription',
        category: 'auth',
        requiresAuth: false,
    },

    // Routes protégées (espace client)
    accountProfile: {
        path: '/account/profile',
        name: 'Mon profil',
        description: 'Page de profil utilisateur',
        category: 'protected',
        requiresAuth: true,
    },
    accountOrders: {
        path: '/account/orders',
        name: 'Mes commandes',
        description: 'Liste des commandes',
        category: 'protected',
        requiresAuth: true,
    },
    accountOrderDetail: {
        path: '/account/orders/[id]',
        name: 'Détail commande',
        description: 'Détail d\'une commande',
        category: 'protected',
        requiresAuth: true,
        params: ['id'],
    },
    accountAddresses: {
        path: '/account/addresses',
        name: 'Mes adresses',
        description: 'Gestion des adresses',
        category: 'protected',
        requiresAuth: true,
    },
    accountWishlist: {
        path: '/account/wishlist',
        name: 'Mes favoris',
        description: 'Liste des produits favoris',
        category: 'protected',
        requiresAuth: true,
    },
    accountSettings: {
        path: '/account/settings',
        name: 'Paramètres',
        description: 'Paramètres du compte',
        category: 'protected',
        requiresAuth: true,
    },
};

/**
 * Helper pour générer une URL avec les paramètres
 */
export function generatePath(
    routeKey: keyof typeof routes,
    params?: Record<string, string>,
    searchParams?: Record<string, string>
): string {
    let path = routes[routeKey].path;

    // Remplacer les paramètres dynamiques
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            path = path.replace(`[${key}]`, value);
        });
    }

    // Ajouter les query parameters
    if (searchParams) {
        const queryString = new URLSearchParams(searchParams).toString();
        if (queryString) {
            path += `?${queryString}`;
        }
    }

    return path;
}

/**
 * Helper pour vérifier si une route nécessite une authentification
 */
export function requiresAuth(path: string): boolean {
    return Object.values(routes).some(
        (route) => route.requiresAuth && path.includes(route.path.split('[')[0])
    );
}
