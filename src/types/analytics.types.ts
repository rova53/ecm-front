/**
 * Types pour le système de tracking et analytics
 */

/**
 * Configuration du tracking
 */
export interface AnalyticsConfig {
    enabled: boolean;
    measurementId: string;
    debug?: boolean;
    cookieConsent?: boolean;
    anonymizeIp?: boolean;
}

/**
 * Événement personnalisé
 */
export interface CustomEvent {
    name: string;
    params?: Record<string, any>;
}

/**
 * Propriétés utilisateur
 */
export interface UserProperties {
    user_id?: string;
    customer_type?: 'new' | 'returning';
    lifetime_value?: number;
    preferred_language?: string;
    [key: string]: any;
}

/**
 * Produit pour le tracking e-commerce
 */
export interface AnalyticsProduct {
    item_id: string;
    item_name: string;
    item_brand?: string;
    item_category?: string;
    item_category2?: string;
    item_category3?: string;
    item_category4?: string;
    item_variant?: string;
    price: number;
    quantity?: number;
    currency?: string;
    discount?: number;
    coupon?: string;
    index?: number;
    item_list_id?: string;
    item_list_name?: string;
}

/**
 * Événements e-commerce GA4
 */
export interface EcommerceEvents {
    // Découverte de produits
    view_item_list: {
        item_list_id?: string;
        item_list_name?: string;
        items: AnalyticsProduct[];
    };
    view_item: {
        currency?: string;
        value?: number;
        items: AnalyticsProduct[];
    };
    select_item: {
        item_list_id?: string;
        item_list_name?: string;
        items: AnalyticsProduct[];
    };

    // Actions panier
    add_to_cart: {
        currency: string;
        value: number;
        items: AnalyticsProduct[];
    };
    remove_from_cart: {
        currency: string;
        value: number;
        items: AnalyticsProduct[];
    };
    view_cart: {
        currency: string;
        value: number;
        items: AnalyticsProduct[];
    };

    // Checkout
    begin_checkout: {
        currency: string;
        value: number;
        coupon?: string;
        items: AnalyticsProduct[];
    };
    add_shipping_info: {
        currency: string;
        value: number;
        shipping_tier?: string;
        items: AnalyticsProduct[];
    };
    add_payment_info: {
        currency: string;
        value: number;
        payment_type?: string;
        items: AnalyticsProduct[];
    };

    // Achat
    purchase: {
        transaction_id: string;
        currency: string;
        value: number;
        tax?: number;
        shipping?: number;
        coupon?: string;
        items: AnalyticsProduct[];
    };

    // Remboursement
    refund: {
        transaction_id: string;
        currency: string;
        value: number;
        items?: AnalyticsProduct[];
    };
}

/**
 * Événements de conversion
 */
export interface ConversionEvents {
    // Authentification
    sign_up: {
        method: string;
    };
    login: {
        method: string;
    };

    // Recherche
    search: {
        search_term: string;
        search_results?: number;
    };

    // Engagement
    select_content: {
        content_type: string;
        item_id: string;
    };
    share: {
        method: string;
        content_type: string;
        item_id: string;
    };

    // Newsletter
    newsletter_signup: {
        method?: string;
    };

    // Wishlist
    add_to_wishlist: {
        currency: string;
        value: number;
        items: AnalyticsProduct[];
    };

    // Évaluations
    review_submit: {
        item_id: string;
        rating: number;
    };
}

/**
 * Événements de page
 */
export interface PageViewEvent {
    page_title: string;
    page_location: string;
    page_path: string;
    page_referrer?: string;
}

/**
 * Consentement aux cookies
 */
export interface CookieConsent {
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
    timestamp: number;
}

/**
 * Provider d'analytics (abstraction)
 */
export interface AnalyticsProvider {
    initialize(config: AnalyticsConfig): void;
    setUserId(userId: string | null): void;
    setUserProperties(properties: UserProperties): void;
    trackPageView(event: PageViewEvent): void;
    trackEvent(eventName: string, params?: Record<string, any>): void;
    trackEcommerceEvent<K extends keyof EcommerceEvents>(
        eventName: K,
        params: EcommerceEvents[K]
    ): void;
    trackConversionEvent<K extends keyof ConversionEvents>(
        eventName: K,
        params: ConversionEvents[K]
    ): void;
    updateConsent(consent: CookieConsent): void;
}

/**
 * Exceptions tracking
 */
export interface ExceptionEvent {
    description: string;
    fatal?: boolean;
}

/**
 * Timing tracking
 */
export interface TimingEvent {
    name: string;
    value: number;
    category?: string;
    label?: string;
}
