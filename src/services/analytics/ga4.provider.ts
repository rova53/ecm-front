import {
    AnalyticsConfig,
    AnalyticsProvider,
    PageViewEvent,
    UserProperties,
    EcommerceEvents,
    ConversionEvents,
    CookieConsent,
} from '@/types/analytics.types';

declare global {
    interface Window {
        dataLayer: any[];
        gtag: (...args: any[]) => void;
    }
}

/**
 * Provider Google Analytics 4
 */
export class GA4Provider implements AnalyticsProvider {
    private measurementId: string = '';
    private isDebug: boolean = false;

    /**
     * Initialiser GA4
     */
    initialize(config: AnalyticsConfig): void {
        if (typeof window === 'undefined') return;

        this.measurementId = config.measurementId;
        this.isDebug = config.debug ?? false;

        // Initialiser dataLayer
        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() {
            window.dataLayer.push(arguments);
        };

        // Configurer GA4
        window.gtag('js', new Date());
        window.gtag('config', this.measurementId, {
            anonymize_ip: config.anonymizeIp ?? true,
            send_page_view: false, // On gère manuellement
        });

        // Charger le script GA4
        this.loadScript(config.measurementId);

        if (this.isDebug) {
            console.log('[GA4] Initialized with ID:', this.measurementId);
        }
    }

    /**
     * Charger le script GA4
     */
    private loadScript(measurementId: string): void {
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.appendChild(script);
    }

    /**
     * Définir l'ID utilisateur
     */
    setUserId(userId: string | null): void {
        if (typeof window === 'undefined') return;

        window.gtag('set', { user_id: userId });

        if (this.isDebug) {
            console.log('[GA4] User ID set:', userId);
        }
    }

    /**
     * Définir les propriétés utilisateur
     */
    setUserProperties(properties: UserProperties): void {
        if (typeof window === 'undefined') return;

        window.gtag('set', 'user_properties', properties);

        if (this.isDebug) {
            console.log('[GA4] User properties set:', properties);
        }
    }

    /**
     * Tracker une page vue
     */
    trackPageView(event: PageViewEvent): void {
        if (typeof window === 'undefined') return;

        window.gtag('event', 'page_view', {
            page_title: event.page_title,
            page_location: event.page_location,
            page_path: event.page_path,
            page_referrer: event.page_referrer,
        });

        if (this.isDebug) {
            console.log('[GA4] Page view:', event);
        }
    }

    /**
     * Tracker un événement personnalisé
     */
    trackEvent(eventName: string, params?: Record<string, any>): void {
        if (typeof window === 'undefined') return;

        window.gtag('event', eventName, params);

        if (this.isDebug) {
            console.log('[GA4] Event:', eventName, params);
        }
    }

    /**
     * Tracker un événement e-commerce
     */
    trackEcommerceEvent<K extends keyof EcommerceEvents>(
        eventName: K,
        params: EcommerceEvents[K]
    ): void {
        if (typeof window === 'undefined') return;

        // Nettoyer les paramètres (supprimer les undefined)
        const cleanParams = this.cleanParams(params);

        window.gtag('event', eventName, cleanParams);

        if (this.isDebug) {
            console.log('[GA4] Ecommerce event:', eventName, cleanParams);
        }
    }

    /**
     * Tracker un événement de conversion
     */
    trackConversionEvent<K extends keyof ConversionEvents>(
        eventName: K,
        params: ConversionEvents[K]
    ): void {
        if (typeof window === 'undefined') return;

        const cleanParams = this.cleanParams(params);

        window.gtag('event', eventName, cleanParams);

        if (this.isDebug) {
            console.log('[GA4] Conversion event:', eventName, cleanParams);
        }
    }

    /**
     * Mettre à jour le consentement
     */
    updateConsent(consent: CookieConsent): void {
        if (typeof window === 'undefined') return;

        window.gtag('consent', 'update', {
            analytics_storage: consent.analytics ? 'granted' : 'denied',
            ad_storage: consent.marketing ? 'granted' : 'denied',
            ad_user_data: consent.marketing ? 'granted' : 'denied',
            ad_personalization: consent.marketing ? 'granted' : 'denied',
            functionality_storage: consent.preferences ? 'granted' : 'denied',
            personalization_storage: consent.preferences ? 'granted' : 'denied',
            security_storage: 'granted',
        });

        if (this.isDebug) {
            console.log('[GA4] Consent updated:', consent);
        }
    }

    /**
     * Nettoyer les paramètres (supprimer undefined)
     */
    private cleanParams(params: any): any {
        if (Array.isArray(params)) {
            return params.map((item) => this.cleanParams(item));
        }

        if (params && typeof params === 'object') {
            const cleaned: any = {};
            for (const key in params) {
                if (params[key] !== undefined) {
                    cleaned[key] = this.cleanParams(params[key]);
                }
            }
            return cleaned;
        }

        return params;
    }
}
