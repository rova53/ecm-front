import {
    AnalyticsConfig,
    AnalyticsProvider,
    PageViewEvent,
    UserProperties,
    EcommerceEvents,
    ConversionEvents,
    CookieConsent,
} from '@/types/analytics.types';

/**
 * Service d'analytics de base avec gestion du consentement
 */
export class BaseAnalyticsService {
    protected provider: AnalyticsProvider | null = null;
    protected config: AnalyticsConfig | null = null;
    protected consent: CookieConsent | null = null;
    protected queue: Array<() => void> = [];
    protected isInitialized = false;

    /**
     * Initialiser le service avec un provider
     */
    initialize(provider: AnalyticsProvider, config: AnalyticsConfig): void {
        this.provider = provider;
        this.config = config;

        // Charger le consentement sauvegardé
        this.loadConsent();

        // Initialiser le provider si le consentement est donné
        if (!config.cookieConsent || this.hasAnalyticsConsent()) {
            this.provider.initialize(config);
            this.isInitialized = true;
            this.processQueue();
        }
    }

    /**
     * Vérifier si le consentement analytics est donné
     */
    protected hasAnalyticsConsent(): boolean {
        return this.consent?.analytics ?? false;
    }

    /**
     * Mettre à jour le consentement
     */
    updateConsent(consent: CookieConsent): void {
        this.consent = consent;
        this.saveConsent(consent);

        if (this.provider) {
            this.provider.updateConsent(consent);

            // Initialiser si pas encore fait et consentement donné
            if (!this.isInitialized && consent.analytics && this.config) {
                this.provider.initialize(this.config);
                this.isInitialized = true;
                this.processQueue();
            }
        }
    }

    /**
     * Sauvegarder le consentement
     */
    protected saveConsent(consent: CookieConsent): void {
        if (typeof window !== 'undefined') {
            localStorage.setItem('cookie_consent', JSON.stringify(consent));
        }
    }

    /**
     * Charger le consentement sauvegardé
     */
    protected loadConsent(): void {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('cookie_consent');
            if (saved) {
                try {
                    this.consent = JSON.parse(saved);
                } catch (e) {
                    console.error('Failed to parse saved consent', e);
                }
            }
        }
    }

    /**
     * Ajouter un événement à la queue
     */
    protected addToQueue(fn: () => void): void {
        if (this.isInitialized) {
            fn();
        } else {
            this.queue.push(fn);
        }
    }

    /**
     * Traiter la queue d'événements
     */
    protected processQueue(): void {
        while (this.queue.length > 0) {
            const fn = this.queue.shift();
            if (fn) fn();
        }
    }

    /**
     * Tracker une page vue
     */
    trackPageView(event: PageViewEvent): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.trackPageView(event);
        });
    }

    /**
     * Définir l'ID utilisateur
     */
    setUserId(userId: string | null): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.setUserId(userId);
        });
    }

    /**
     * Définir les propriétés utilisateur
     */
    setUserProperties(properties: UserProperties): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.setUserProperties(properties);
        });
    }

    /**
     * Tracker un événement personnalisé
     */
    trackEvent(eventName: string, params?: Record<string, any>): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.trackEvent(eventName, params);
        });
    }

    /**
     * Tracker un événement e-commerce
     */
    trackEcommerceEvent<K extends keyof EcommerceEvents>(
        eventName: K,
        params: EcommerceEvents[K]
    ): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.trackEcommerceEvent(eventName, params);
        });
    }

    /**
     * Tracker un événement de conversion
     */
    trackConversionEvent<K extends keyof ConversionEvents>(
        eventName: K,
        params: ConversionEvents[K]
    ): void {
        this.addToQueue(() => {
            if (!this.provider || !this.hasAnalyticsConsent()) return;
            this.provider.trackConversionEvent(eventName, params);
        });
    }

    /**
     * Debug: afficher l'état du service
     */
    getStatus(): {
        isInitialized: boolean;
        hasConsent: boolean;
        queueLength: number;
    } {
        return {
            isInitialized: this.isInitialized,
            hasConsent: this.hasAnalyticsConsent(),
            queueLength: this.queue.length,
        };
    }
}

// Instance singleton
export const analyticsService = new BaseAnalyticsService();
