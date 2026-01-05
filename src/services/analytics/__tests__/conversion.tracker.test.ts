import { ConversionTracker } from '../conversion.tracker';
import { analyticsService } from '../base.analytics';

jest.mock('../base.analytics', () => ({
    analyticsService: {
        trackConversionEvent: jest.fn(),
        trackEvent: jest.fn(),
    },
}));

describe('ConversionTracker', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('trackSignup', () => {
        it('should track signup with default method', () => {
            ConversionTracker.trackSignup();

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'sign_up',
                { method: 'email' }
            );
        });

        it('should track signup with custom method', () => {
            ConversionTracker.trackSignup('google');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'sign_up',
                { method: 'google' }
            );
        });
    });

    describe('trackLogin', () => {
        it('should track login', () => {
            ConversionTracker.trackLogin('facebook');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'login',
                { method: 'facebook' }
            );
        });
    });

    describe('trackSearch', () => {
        it('should track search with results', () => {
            ConversionTracker.trackSearch('laptop', 42);

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'search',
                {
                    search_term: 'laptop',
                    search_results: 42,
                }
            );
        });

        it('should track search without results count', () => {
            ConversionTracker.trackSearch('keyboard');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'search',
                {
                    search_term: 'keyboard',
                    search_results: undefined,
                }
            );
        });
    });

    describe('trackSelectContent', () => {
        it('should track content selection', () => {
            ConversionTracker.trackSelectContent('category', 'electronics');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'select_content',
                {
                    content_type: 'category',
                    item_id: 'electronics',
                }
            );
        });
    });

    describe('trackShare', () => {
        it('should track share', () => {
            ConversionTracker.trackShare('facebook', 'product', 'product-123');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'share',
                {
                    method: 'facebook',
                    content_type: 'product',
                    item_id: 'product-123',
                }
            );
        });
    });

    describe('trackNewsletterSignup', () => {
        it('should track newsletter signup', () => {
            ConversionTracker.trackNewsletterSignup('footer');

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'newsletter_signup',
                { method: 'footer' }
            );
        });

        it('should track newsletter signup without method', () => {
            ConversionTracker.trackNewsletterSignup();

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'newsletter_signup',
                { method: undefined }
            );
        });
    });

    describe('trackAddToWishlist', () => {
        it('should track add to wishlist', () => {
            const product = {
                id: '123',
                name: 'Test Product',
                price: 99.99,
            };

            ConversionTracker.trackAddToWishlist(product);

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'add_to_wishlist',
                {
                    currency: 'EUR',
                    value: 99.99,
                    items: [
                        expect.objectContaining({
                            item_id: '123',
                            item_name: 'Test Product',
                            price: 99.99,
                        }),
                    ],
                }
            );
        });
    });

    describe('trackReviewSubmit', () => {
        it('should track review submission', () => {
            ConversionTracker.trackReviewSubmit('product-123', 5);

            expect(analyticsService.trackConversionEvent).toHaveBeenCalledWith(
                'review_submit',
                {
                    item_id: 'product-123',
                    rating: 5,
                }
            );
        });
    });

    describe('trackCustomConversion', () => {
        it('should track custom conversion event', () => {
            ConversionTracker.trackCustomConversion('video_watched', {
                video_id: 'demo-video',
                duration: 120,
            });

            expect(analyticsService.trackEvent).toHaveBeenCalledWith(
                'video_watched',
                {
                    video_id: 'demo-video',
                    duration: 120,
                }
            );
        });
    });
});
