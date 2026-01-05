import { analyticsService } from './base.analytics';
import { productToAnalytics } from './ecommerce.tracker';

/**
 * Tracker de conversion pour événements non e-commerce
 */
export class ConversionTracker {
    /**
     * Tracker une inscription
     */
    static trackSignup(method: string = 'email'): void {
        analyticsService.trackConversionEvent('sign_up', { method });
    }

    /**
     * Tracker une connexion
     */
    static trackLogin(method: string = 'email'): void {
        analyticsService.trackConversionEvent('login', { method });
    }

    /**
     * Tracker une recherche
     */
    static trackSearch(searchTerm: string, resultsCount?: number): void {
        analyticsService.trackConversionEvent('search', {
            search_term: searchTerm,
            search_results: resultsCount,
        });
    }

    /**
     * Tracker la sélection de contenu
     */
    static trackSelectContent(
        contentType: string,
        itemId: string
    ): void {
        analyticsService.trackConversionEvent('select_content', {
            content_type: contentType,
            item_id: itemId,
        });
    }

    /**
     * Tracker un partage
     */
    static trackShare(
        method: string,
        contentType: string,
        itemId: string
    ): void {
        analyticsService.trackConversionEvent('share', {
            method,
            content_type: contentType,
            item_id: itemId,
        });
    }

    /**
     * Tracker l'inscription à la newsletter
     */
    static trackNewsletterSignup(method?: string): void {
        analyticsService.trackConversionEvent('newsletter_signup', {
            method,
        });
    }

    /**
     * Tracker l'ajout à la wishlist
     */
    static trackAddToWishlist(product: any): void {
        const item = productToAnalytics(product);

        analyticsService.trackConversionEvent('add_to_wishlist', {
            currency: 'EUR',
            value: product.price,
            items: [item],
        });
    }

    /**
     * Tracker la soumission d'un avis
     */
    static trackReviewSubmit(itemId: string, rating: number): void {
        analyticsService.trackConversionEvent('review_submit', {
            item_id: itemId,
            rating,
        });
    }

    /**
     * Tracker un événement personnalisé de conversion
     */
    static trackCustomConversion(
        eventName: string,
        params?: Record<string, any>
    ): void {
        analyticsService.trackEvent(eventName, params);
    }
}
