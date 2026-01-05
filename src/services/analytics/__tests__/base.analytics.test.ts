import { BaseAnalyticsService } from '../base.analytics';
import { AnalyticsProvider, CookieConsent, UserProperties } from '@/types/analytics.types';

// Mock provider
class MockProvider implements AnalyticsProvider {
    initialize = jest.fn();
    setUserId = jest.fn();
    setUserProperties = jest.fn();
    trackPageView = jest.fn();
    trackEvent = jest.fn();
    trackEcommerceEvent = jest.fn();
    trackConversionEvent = jest.fn();
    updateConsent = jest.fn();
}

describe('BaseAnalyticsService', () => {
    let service: BaseAnalyticsService;
    let mockProvider: MockProvider;

    beforeEach(() => {
        service = new BaseAnalyticsService();
        mockProvider = new MockProvider();
        localStorage.clear();
        jest.clearAllMocks();
    });

    describe('initialize', () => {
        it('should initialize provider without consent requirement', () => {
            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });

            expect(mockProvider.initialize).toHaveBeenCalledWith({
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });
        });

        it('should not initialize if consent required but not given', () => {
            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: true,
            });

            expect(mockProvider.initialize).not.toHaveBeenCalled();
        });

        it('should initialize if consent already given', () => {
            const consent: CookieConsent = {
                analytics: true,
                marketing: false,
                preferences: false,
                timestamp: Date.now(),
            };

            localStorage.setItem('cookie_consent', JSON.stringify(consent));

            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: true,
            });

            expect(mockProvider.initialize).toHaveBeenCalled();
        });
    });

    describe('updateConsent', () => {
        it('should save consent to localStorage', () => {
            const consent: CookieConsent = {
                analytics: true,
                marketing: true,
                preferences: true,
                timestamp: Date.now(),
            };

            service.updateConsent(consent);

            const saved = localStorage.getItem('cookie_consent');
            expect(saved).toBeTruthy();
            expect(JSON.parse(saved!)).toEqual(consent);
        });

        it('should initialize provider when consent is given', () => {
            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: true,
            });

            expect(mockProvider.initialize).not.toHaveBeenCalled();

            service.updateConsent({
                analytics: true,
                marketing: false,
                preferences: false,
                timestamp: Date.now(),
            });

            expect(mockProvider.initialize).toHaveBeenCalled();
        });

        it('should call provider updateConsent', () => {
            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });

            const consent: CookieConsent = {
                analytics: true,
                marketing: false,
                preferences: false,
                timestamp: Date.now(),
            };

            service.updateConsent(consent);

            expect(mockProvider.updateConsent).toHaveBeenCalledWith(consent);
        });
    });

    describe('event tracking', () => {
        beforeEach(() => {
            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });
        });

        it('should track page view', () => {
            service.trackPageView({
                page_title: 'Home',
                page_location: 'http://localhost/',
                page_path: '/',
            });

            expect(mockProvider.trackPageView).toHaveBeenCalledWith({
                page_title: 'Home',
                page_location: 'http://localhost/',
                page_path: '/',
            });
        });

        it('should set user ID', () => {
            service.setUserId('user123');

            expect(mockProvider.setUserId).toHaveBeenCalledWith('user123');
        });

        it('should set user properties', () => {
            const properties: UserProperties = {
                customer_type: 'new',
                preferred_language: 'fr',
            };

            service.setUserProperties(properties);

            expect(mockProvider.setUserProperties).toHaveBeenCalledWith(properties);
        });

        it('should track custom event', () => {
            service.trackEvent('button_click', { button_name: 'subscribe' });

            expect(mockProvider.trackEvent).toHaveBeenCalledWith('button_click', {
                button_name: 'subscribe',
            });
        });

        it('should track ecommerce event', () => {
            service.trackEcommerceEvent('add_to_cart', {
                currency: 'EUR',
                value: 99.99,
                items: [
                    {
                        item_id: '123',
                        item_name: 'Product',
                        price: 99.99,
                    },
                ],
            });

            expect(mockProvider.trackEcommerceEvent).toHaveBeenCalledWith(
                'add_to_cart',
                {
                    currency: 'EUR',
                    value: 99.99,
                    items: [
                        {
                            item_id: '123',
                            item_name: 'Product',
                            price: 99.99,
                        },
                    ],
                }
            );
        });

        it('should track conversion event', () => {
            service.trackConversionEvent('sign_up', { method: 'email' });

            expect(mockProvider.trackConversionEvent).toHaveBeenCalledWith(
                'sign_up',
                { method: 'email' }
            );
        });
    });

    describe('queue system', () => {
        it('should queue events when not initialized', () => {
            const uninitializedService = new BaseAnalyticsService();

            uninitializedService.trackEvent('test_event');

            const status = uninitializedService.getStatus();
            expect(status.queueLength).toBe(1);
        });

        it('should process queue when initialized', () => {
            const newService = new BaseAnalyticsService();

            // Queue some events
            newService.trackEvent('event1');
            newService.trackEvent('event2');
            newService.trackPageView({
                page_title: 'Test',
                page_location: 'http://test',
                page_path: '/test',
            });

            expect(newService.getStatus().queueLength).toBe(3);

            // Initialize
            newService.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });

            // Queue should be processed
            expect(newService.getStatus().queueLength).toBe(0);
            expect(mockProvider.trackEvent).toHaveBeenCalledTimes(2);
            expect(mockProvider.trackPageView).toHaveBeenCalledTimes(1);
        });

        it('should not track if consent not given', () => {
            const newService = new BaseAnalyticsService();

            newService.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: true,
            });

            newService.trackEvent('test');

            expect(mockProvider.trackEvent).not.toHaveBeenCalled();
        });
    });

    describe('getStatus', () => {
        it('should return correct status', () => {
            const status1 = service.getStatus();
            expect(status1.isInitialized).toBe(false);
            expect(status1.hasConsent).toBe(false);
            expect(status1.queueLength).toBe(0);

            service.initialize(mockProvider, {
                enabled: true,
                measurementId: 'G-TEST',
                cookieConsent: false,
            });

            const status2 = service.getStatus();
            expect(status2.isInitialized).toBe(true);
        });
    });
});
