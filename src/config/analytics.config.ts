/**
 * Configuration du tracking analytics
 * 
 * Ce fichier contient la configuration centralisée pour le système de tracking.
 * Modifiez ces valeurs selon vos besoins.
 */

/**
 * Configuration GA4
 */
export const analyticsConfig = {
    // ID de mesure GA4 (à obtenir dans Google Analytics)
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',

    // Activer le mode debug (affiche les logs dans la console)
    debug: process.env.NEXT_PUBLIC_GA_DEBUG === 'true' || process.env.NODE_ENV === 'development',

    // Activer la gestion du consentement (RGPD)
    cookieConsent: true,

    // Anonymiser les IPs
    anonymizeIp: true,
};

/**
 * Configuration du consentement par défaut
 * Ces valeurs sont utilisées si l'utilisateur n'a pas encore fait de choix
 */
export const defaultConsent = {
    analytics: false,
    marketing: false,
    preferences: false,
};

/**
 * Configuration de la bannière de cookies
 */
export const cookieBannerConfig = {
    // Afficher la bannière automatiquement
    autoShow: true,

    // Position de la bannière
    position: 'bottom' as 'top' | 'bottom',

    // Durée d'affichage (0 = jusqu'à action utilisateur)
    duration: 0,
};

/**
 * Noms de listes de produits pour le tracking
 * Utilisez ces constantes pour maintenir la cohérence
 */
export const productListNames = {
    SEARCH_RESULTS: 'Search Results',
    FEATURED_PRODUCTS: 'Featured Products',
    RELATED_PRODUCTS: 'Related Products',
    CATEGORY: 'Category',
    HOMEPAGE: 'Homepage',
    CART: 'Cart',
    WISHLIST: 'Wishlist',
    BESTSELLERS: 'Bestsellers',
    NEW_ARRIVALS: 'New Arrivals',
    PROMOTIONS: 'Promotions',
} as const;

/**
 * Méthodes de connexion pour le tracking
 */
export const loginMethods = {
    EMAIL: 'email',
    GOOGLE: 'google',
    FACEBOOK: 'facebook',
    APPLE: 'apple',
} as const;

/**
 * Types de contenu pour le tracking
 */
export const contentTypes = {
    PRODUCT: 'product',
    CATEGORY: 'category',
    ARTICLE: 'article',
    PAGE: 'page',
    VIDEO: 'video',
} as const;

/**
 * Méthodes de partage pour le tracking
 */
export const shareMethods = {
    FACEBOOK: 'facebook',
    TWITTER: 'twitter',
    WHATSAPP: 'whatsapp',
    EMAIL: 'email',
    LINK: 'link',
} as const;

/**
 * Devises supportées
 */
export const currencies = {
    EUR: 'EUR',
    USD: 'USD',
    GBP: 'GBP',
} as const;

/**
 * Devise par défaut
 */
export const defaultCurrency = currencies.EUR;

/**
 * Seuils pour les événements de valeur
 */
export const thresholds = {
    // Valeur minimum pour tracker un achat comme "high value"
    highValuePurchase: 500,

    // Valeur minimum pour tracker un abandon de panier
    cartAbandonment: 50,
};

/**
 * Configuration des événements personnalisés
 */
export const customEvents = {
    // Ajouter vos événements personnalisés ici
    VIDEO_PLAYED: 'video_played',
    PDF_DOWNLOADED: 'pdf_downloaded',
    CHAT_OPENED: 'chat_opened',
    FILTER_APPLIED: 'filter_applied',
    PROMOTION_CLICKED: 'promotion_clicked',
} as const;

/**
 * Configuration des propriétés utilisateur personnalisées
 */
export const userPropertyKeys = {
    CUSTOMER_TYPE: 'customer_type',
    LIFETIME_VALUE: 'lifetime_value',
    PREFERRED_LANGUAGE: 'preferred_language',
    NEWSLETTER_SUBSCRIBER: 'newsletter_subscriber',
    LOYALTY_TIER: 'loyalty_tier',
} as const;

/**
 * Valeurs pour customer_type
 */
export const customerTypes = {
    NEW: 'new',
    RETURNING: 'returning',
    VIP: 'vip',
} as const;

/**
 * Helper pour vérifier si le tracking est activé
 */
export function isTrackingEnabled(): boolean {
    return !!analyticsConfig.measurementId && analyticsConfig.measurementId !== '';
}

/**
 * Helper pour obtenir l'environnement
 */
export function getEnvironment(): 'development' | 'staging' | 'production' {
    if (process.env.NODE_ENV === 'development') return 'development';
    if (process.env.NEXT_PUBLIC_ENV === 'staging') return 'staging';
    return 'production';
}

/**
 * Helper pour vérifier si on est en debug
 */
export function isDebugMode(): boolean {
    return analyticsConfig.debug;
}
