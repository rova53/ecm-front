import { apiClient } from '@/lib/api-client';
import { BaseApiService, ApiResponse } from './api.service';

/**
 * Interfaces pour la configuration
 */

export interface BrandConfig {
    name: string;
    logo: string;
    logoLight?: string;
    logoDark?: string;
    favicon: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    fonts: {
        primary: string;
        secondary: string;
    };
    contact: {
        email: string;
        phone: string;
        address: string;
        city: string;
        country: string;
        postalCode: string;
    };
    social: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
        linkedin?: string;
        youtube?: string;
        tiktok?: string;
    };
    meta: {
        title: string;
        description: string;
        keywords: string[];
        ogImage: string;
    };
    links: {
        termsOfService?: string;
        privacyPolicy?: string;
        cookiePolicy?: string;
        returnPolicy?: string;
        shippingPolicy?: string;
    };
}

export interface ThemeConfig {
    mode: 'light' | 'dark' | 'auto';
    customCss?: string;
    borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
    animations: boolean;
    reducedMotion: boolean;
}

export interface LocalizationConfig {
    defaultLocale: string;
    supportedLocales: string[];
    currency: string;
    dateFormat: string;
    timeFormat: string;
    timezone: string;
    translations: Record<string, Record<string, string>>;
}

export interface FeatureFlags {
    enableWishlist: boolean;
    enableCompare: boolean;
    enableReviews: boolean;
    enableChat: boolean;
    enableNewsletter: boolean;
    enableLoyaltyProgram: boolean;
    enableGiftCards: boolean;
    enableSocialLogin: boolean;
    enable2FA: boolean;
    enableGuestCheckout: boolean;
    enableMultiCurrency: boolean;
    enableInventoryTracking: boolean;
    enableProductRecommendations: boolean;
    enableRelatedProducts: boolean;
    maintenanceMode: boolean;
}

export interface PaymentConfig {
    providers: Array<{
        id: string;
        name: string;
        type: 'card' | 'paypal' | 'bank_transfer' | 'cash_on_delivery' | 'wallet';
        enabled: boolean;
        config?: Record<string, any>;
    }>;
    currencies: Array<{
        code: string;
        symbol: string;
        rate: number;
    }>;
}

export interface ShippingConfig {
    methods: Array<{
        id: string;
        name: string;
        description?: string;
        price: number;
        freeShippingThreshold?: number;
        estimatedDays: string;
        regions: string[];
        enabled: boolean;
    }>;
    freeShippingThreshold?: number;
}

export interface EmailConfig {
    templates: {
        orderConfirmation: boolean;
        orderShipped: boolean;
        orderDelivered: boolean;
        orderCancelled: boolean;
        passwordReset: boolean;
        emailVerification: boolean;
        welcomeEmail: boolean;
        newsletter: boolean;
    };
    fromName: string;
    fromEmail: string;
    replyTo: string;
}

export interface AnalyticsConfig {
    googleAnalytics?: {
        enabled: boolean;
        trackingId: string;
    };
    facebookPixel?: {
        enabled: boolean;
        pixelId: string;
    };
    googleTagManager?: {
        enabled: boolean;
        containerId: string;
    };
    hotjar?: {
        enabled: boolean;
        siteId: string;
    };
}

export interface SeoConfig {
    siteName: string;
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
    defaultImage: string;
    twitterHandle?: string;
    verification: {
        google?: string;
        bing?: string;
        yandex?: string;
    };
}

export interface NotificationConfig {
    email: boolean;
    sms: boolean;
    push: boolean;
    orderUpdates: boolean;
    promotions: boolean;
    newsletter: boolean;
    productBackInStock: boolean;
    priceDropAlerts: boolean;
}

export interface SecurityConfig {
    enableCaptcha: boolean;
    captchaProvider: 'recaptcha' | 'hcaptcha' | 'turnstile';
    captchaSiteKey: string;
    enableRateLimiting: boolean;
    maxLoginAttempts: number;
    sessionTimeout: number;
    requireEmailVerification: boolean;
    passwordMinLength: number;
    passwordRequireSpecialChar: boolean;
    passwordRequireNumber: boolean;
    passwordRequireUppercase: boolean;
}

export interface MaintenanceConfig {
    enabled: boolean;
    title: string;
    message: string;
    estimatedEnd?: string;
    allowedIPs?: string[];
}

/**
 * Configuration complète de l'application
 */
export interface AppConfig {
    brand: BrandConfig;
    theme: ThemeConfig;
    localization: LocalizationConfig;
    features: FeatureFlags;
    payment: PaymentConfig;
    shipping: ShippingConfig;
    email: EmailConfig;
    analytics: AnalyticsConfig;
    seo: SeoConfig;
    notifications: NotificationConfig;
    security: SecurityConfig;
    maintenance: MaintenanceConfig;
    version: string;
    environment: 'development' | 'staging' | 'production';
    updatedAt: string;
}

/**
 * Service de configuration
 */
class ConfigApiService extends BaseApiService<AppConfig> {
    constructor() {
        // Cache activé pour la configuration avec TTL de 1 heure
        super('/config', true, 60 * 60 * 1000);
    }

    /**
     * Récupérer la configuration complète
     */
    async getConfig(): Promise<AppConfig> {
        const cacheKey = this.getCacheKey('GET', `${this.endpoint}`);

        // Vérifier le cache en mémoire (côté client)
        if (typeof window !== 'undefined') {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) {
                try {
                    return JSON.parse(cached);
                } catch {
                    sessionStorage.removeItem(cacheKey);
                }
            }
        }

        const response = await apiClient.get<ApiResponse<AppConfig>>(`${this.endpoint}`);

        // Mettre en cache
        if (typeof window !== 'undefined') {
            sessionStorage.setItem(cacheKey, JSON.stringify(response.data));
        }

        return response.data;
    }

    /**
     * Récupérer uniquement la configuration de la marque
     */
    async getBrandConfig(): Promise<BrandConfig> {
        const response = await apiClient.get<ApiResponse<BrandConfig>>(
            `${this.endpoint}/brand`
        );
        return response.data;
    }

    /**
     * Récupérer uniquement les feature flags
     */
    async getFeatureFlags(): Promise<FeatureFlags> {
        const response = await apiClient.get<ApiResponse<FeatureFlags>>(
            `${this.endpoint}/features`
        );
        return response.data;
    }

    /**
     * Vérifier si une fonctionnalité est activée
     */
    async isFeatureEnabled(feature: keyof FeatureFlags): Promise<boolean> {
        try {
            const flags = await this.getFeatureFlags();
            return flags[feature] || false;
        } catch {
            return false;
        }
    }

    /**
     * Récupérer la configuration de localisation
     */
    async getLocalizationConfig(): Promise<LocalizationConfig> {
        const response = await apiClient.get<ApiResponse<LocalizationConfig>>(
            `${this.endpoint}/localization`
        );
        return response.data;
    }

    /**
     * Récupérer les traductions pour une langue
     */
    async getTranslations(locale: string): Promise<Record<string, string>> {
        const response = await apiClient.get<ApiResponse<Record<string, string>>>(
            `${this.endpoint}/localization/translations/${locale}`
        );
        return response.data;
    }

    /**
     * Récupérer les devises supportées
     */
    async getSupportedCurrencies(): Promise<Array<{ code: string; symbol: string; rate: number }>> {
        const response = await apiClient.get<ApiResponse<any>>(
            `${this.endpoint}/payment/currencies`
        );
        return response.data;
    }

    /**
     * Récupérer les méthodes de paiement actives
     */
    async getPaymentMethods(): Promise<PaymentConfig['providers']> {
        const response = await apiClient.get<ApiResponse<PaymentConfig['providers']>>(
            `${this.endpoint}/payment/methods`
        );
        return response.data.filter(method => method.enabled);
    }

    /**
     * Récupérer les méthodes de livraison
     */
    async getShippingMethods(country?: string): Promise<ShippingConfig['methods']> {
        const response = await apiClient.get<ApiResponse<ShippingConfig['methods']>>(
            `${this.endpoint}/shipping/methods`,
            { params: { country } }
        );
        return response.data.filter(method => method.enabled);
    }

    /**
     * Récupérer la configuration SEO
     */
    async getSeoConfig(): Promise<SeoConfig> {
        const response = await apiClient.get<ApiResponse<SeoConfig>>(
            `${this.endpoint}/seo`
        );
        return response.data;
    }

    /**
     * Récupérer la configuration analytics
     */
    async getAnalyticsConfig(): Promise<AnalyticsConfig> {
        const response = await apiClient.get<ApiResponse<AnalyticsConfig>>(
            `${this.endpoint}/analytics`
        );
        return response.data;
    }

    /**
     * Vérifier le mode maintenance
     */
    async checkMaintenanceMode(): Promise<MaintenanceConfig> {
        const response = await apiClient.get<ApiResponse<MaintenanceConfig>>(
            `${this.endpoint}/maintenance`
        );
        return response.data;
    }

    /**
     * Récupérer la version de l'application
     */
    async getVersion(): Promise<{ version: string; buildDate: string }> {
        const response = await apiClient.get<ApiResponse<{ version: string; buildDate: string }>>(
            `${this.endpoint}/version`
        );
        return response.data;
    }

    /**
     * Mettre à jour les préférences utilisateur (theme, locale, etc.)
     */
    async updateUserPreferences(preferences: {
        locale?: string;
        currency?: string;
        theme?: 'light' | 'dark' | 'auto';
        notifications?: Partial<NotificationConfig>;
    }): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/preferences`,
            preferences
        );
        return response.data;
    }

    /**
     * Récupérer les préférences utilisateur
     */
    async getUserPreferences(): Promise<{
        locale: string;
        currency: string;
        theme: 'light' | 'dark' | 'auto';
        notifications: NotificationConfig;
    }> {
        const response = await apiClient.get<ApiResponse<any>>(
            `${this.endpoint}/preferences`
        );
        return response.data;
    }

    /**
     * Invalider le cache de configuration
     */
    clearCache(): void {
        this.invalidateCache();
        if (typeof window !== 'undefined') {
            const keys = Object.keys(sessionStorage);
            keys.forEach(key => {
                if (key.includes('/config')) {
                    sessionStorage.removeItem(key);
                }
            });
        }
    }
}

// Export singleton
export const configApi = new ConfigApiService();
