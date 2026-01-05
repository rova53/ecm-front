import { EcommerceTracker, productToAnalytics } from '../ecommerce.tracker';
import { analyticsService } from '../base.analytics';

jest.mock('../base.analytics', () => ({
    analyticsService: {
        trackEcommerceEvent: jest.fn(),
    },
}));

describe('EcommerceTracker', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('productToAnalytics', () => {
        it('should convert product to analytics format', () => {
            const product = {
                id: '123',
                name: 'Test Product',
                brand: 'Test Brand',
                category: 'Electronics',
                price: 99.99,
                discount: 10,
            };

            const result = productToAnalytics(product, 2, 0);

            expect(result).toEqual({
                item_id: '123',
                item_name: 'Test Product',
                item_brand: 'Test Brand',
                item_category: 'Electronics',
                price: 99.99,
                quantity: 2,
                currency: 'EUR',
                discount: 10,
                index: 0,
            });
        });

        it('should handle product with slug instead of id', () => {
            const product = {
                slug: 'test-product',
                name: 'Test Product',
                price: 50,
            };

            const result = productToAnalytics(product);

            expect(result.item_id).toBe('test-product');
        });
    });

    describe('trackProductListView', () => {
        it('should track product list view', () => {
            const products = [
                { id: '1', name: 'Product 1', price: 10 },
                { id: '2', name: 'Product 2', price: 20 },
            ];

            EcommerceTracker.trackProductListView(
                products,
                'Search Results',
                'search-results'
            );

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'view_item_list',
                {
                    item_list_id: 'search-results',
                    item_list_name: 'Search Results',
                    items: expect.arrayContaining([
                        expect.objectContaining({
                            item_id: '1',
                            item_name: 'Product 1',
                        }),
                        expect.objectContaining({
                            item_id: '2',
                            item_name: 'Product 2',
                        }),
                    ]),
                }
            );
        });
    });

    describe('trackProductView', () => {
        it('should track product view', () => {
            const product = {
                id: '123',
                name: 'Test Product',
                price: 99.99,
            };

            EcommerceTracker.trackProductView(product);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'view_item',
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

    describe('trackAddToCart', () => {
        it('should track add to cart', () => {
            const product = {
                id: '123',
                name: 'Test Product',
                price: 50,
            };

            EcommerceTracker.trackAddToCart(product, 2);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'add_to_cart',
                {
                    currency: 'EUR',
                    value: 100, // 50 * 2
                    items: [
                        expect.objectContaining({
                            item_id: '123',
                            quantity: 2,
                        }),
                    ],
                }
            );
        });
    });

    describe('trackRemoveFromCart', () => {
        it('should track remove from cart', () => {
            const product = {
                id: '123',
                name: 'Test Product',
                price: 30,
            };

            EcommerceTracker.trackRemoveFromCart(product, 1);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'remove_from_cart',
                {
                    currency: 'EUR',
                    value: 30,
                    items: [
                        expect.objectContaining({
                            item_id: '123',
                        }),
                    ],
                }
            );
        });
    });

    describe('trackBeginCheckout', () => {
        it('should track begin checkout', () => {
            const cartItems = [
                { product: { id: '1', name: 'Product 1', price: 50 }, quantity: 2 },
                { product: { id: '2', name: 'Product 2', price: 30 }, quantity: 1 },
            ];

            EcommerceTracker.trackBeginCheckout(cartItems, 'PROMO10');

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'begin_checkout',
                {
                    currency: 'EUR',
                    value: 130, // (50*2) + (30*1)
                    coupon: 'PROMO10',
                    items: expect.arrayContaining([
                        expect.objectContaining({ item_id: '1', quantity: 2 }),
                        expect.objectContaining({ item_id: '2', quantity: 1 }),
                    ]),
                }
            );
        });
    });

    describe('trackPurchase', () => {
        it('should track purchase', () => {
            const order = {
                id: 'ORDER-123',
                items: [
                    {
                        product: { id: '1', name: 'Product 1', price: 100 },
                        quantity: 1,
                    },
                ],
                total: 115,
                tax: 10,
                shipping: 5,
                coupon: 'SAVE10',
            };

            EcommerceTracker.trackPurchase(order);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'purchase',
                {
                    transaction_id: 'ORDER-123',
                    currency: 'EUR',
                    value: 115,
                    tax: 10,
                    shipping: 5,
                    coupon: 'SAVE10',
                    items: expect.arrayContaining([
                        expect.objectContaining({ item_id: '1' }),
                    ]),
                }
            );
        });
    });

    describe('trackRefund', () => {
        it('should track refund', () => {
            const order = {
                id: 'ORDER-123',
                total: 100,
            };

            EcommerceTracker.trackRefund(order);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'refund',
                {
                    transaction_id: 'ORDER-123',
                    currency: 'EUR',
                    value: 100,
                }
            );
        });

        it('should track partial refund with items', () => {
            const order = {
                id: 'ORDER-123',
                total: 50,
                items: [
                    {
                        product: { id: '1', name: 'Product 1', price: 50 },
                        quantity: 1,
                    },
                ],
            };

            EcommerceTracker.trackRefund(order);

            expect(analyticsService.trackEcommerceEvent).toHaveBeenCalledWith(
                'refund',
                {
                    transaction_id: 'ORDER-123',
                    currency: 'EUR',
                    value: 50,
                    items: expect.arrayContaining([
                        expect.objectContaining({ item_id: '1' }),
                    ]),
                }
            );
        });
    });
});
