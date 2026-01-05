import { renderHook, act, waitFor } from '@testing-library/react';
import { useCartStore } from '../cart.store';

describe('CartStore', () => {
    beforeEach(() => {
        // Reset store before each test
        const { clearCart } = useCartStore.getState();
        clearCart();
    });

    describe('addItem', () => {
        it('should add a new item to cart', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 2);
            });

            expect(result.current.items).toHaveLength(1);
            expect(result.current.items[0].product.id).toBe('1');
            expect(result.current.items[0].quantity).toBe(2);
        });

        it('should increase quantity if item already exists', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 1);
                result.current.addItem(product, 2);
            });

            expect(result.current.items).toHaveLength(1);
            expect(result.current.items[0].quantity).toBe(3);
        });

        it('should not add item if exceeds stock', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 5,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 10);
            });

            expect(result.current.items).toHaveLength(0);
        });
    });

    describe('removeItem', () => {
        it('should remove item from cart', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 1);
                result.current.removeItem('1');
            });

            expect(result.current.items).toHaveLength(0);
        });
    });

    describe('updateQuantity', () => {
        it('should update item quantity', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 1);
                result.current.updateQuantity('1', 5);
            });

            expect(result.current.items[0].quantity).toBe(5);
        });

        it('should remove item if quantity is 0', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 3);
                result.current.updateQuantity('1', 0);
            });

            expect(result.current.items).toHaveLength(0);
        });

        it('should not update if exceeds stock', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Test Product',
                price: 99.99,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 5,
                slug: 'test-product',
            };

            act(() => {
                result.current.addItem(product, 2);
                result.current.updateQuantity('1', 10);
            });

            expect(result.current.items[0].quantity).toBe(2);
        });
    });

    describe('clearCart', () => {
        it('should clear all items from cart', () => {
            const { result } = renderHook(() => useCartStore());
            const product1 = {
                id: '1',
                name: 'Product 1',
                price: 99.99,
                imageUrl: '/test1.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-1',
            };
            const product2 = {
                id: '2',
                name: 'Product 2',
                price: 49.99,
                imageUrl: '/test2.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-2',
            };

            act(() => {
                result.current.addItem(product1, 1);
                result.current.addItem(product2, 2);
                result.current.clearCart();
            });

            expect(result.current.items).toHaveLength(0);
        });
    });

    describe('getTotalPrice', () => {
        it('should calculate total price correctly', () => {
            const { result } = renderHook(() => useCartStore());
            const product1 = {
                id: '1',
                name: 'Product 1',
                price: 100,
                imageUrl: '/test1.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-1',
            };
            const product2 = {
                id: '2',
                name: 'Product 2',
                price: 50,
                imageUrl: '/test2.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-2',
            };

            act(() => {
                result.current.addItem(product1, 2); // 200
                result.current.addItem(product2, 3); // 150
            });

            expect(result.current.getTotalPrice()).toBe(350);
        });

        it('should apply discount if present', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Product',
                price: 100,
                discount: 20, // 20% off
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'product',
            };

            act(() => {
                result.current.addItem(product, 1);
            });

            expect(result.current.getTotalPrice()).toBe(80);
        });
    });

    describe('getTotalItems', () => {
        it('should count total items correctly', () => {
            const { result } = renderHook(() => useCartStore());
            const product1 = {
                id: '1',
                name: 'Product 1',
                price: 100,
                imageUrl: '/test1.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-1',
            };
            const product2 = {
                id: '2',
                name: 'Product 2',
                price: 50,
                imageUrl: '/test2.jpg',
                category: 'test',
                stock: 10,
                slug: 'product-2',
            };

            act(() => {
                result.current.addItem(product1, 2);
                result.current.addItem(product2, 3);
            });

            expect(result.current.getTotalItems()).toBe(5);
        });
    });

    describe('hasItem', () => {
        it('should return true if item exists in cart', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Product',
                price: 100,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'product',
            };

            act(() => {
                result.current.addItem(product, 1);
            });

            expect(result.current.hasItem('1')).toBe(true);
            expect(result.current.hasItem('2')).toBe(false);
        });
    });

    describe('getShipping', () => {
        it('should return 0 if above free shipping threshold', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Product',
                price: 60,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'product',
            };

            act(() => {
                result.current.addItem(product, 1); // 60 > 50 threshold
            });

            expect(result.current.getShipping()).toBe(0);
        });

        it('should return shipping cost if below threshold', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Product',
                price: 30,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'product',
            };

            act(() => {
                result.current.addItem(product, 1); // 30 < 50 threshold
            });

            expect(result.current.getShipping()).toBe(4.99);
        });
    });

    describe('getFinalTotal', () => {
        it('should calculate final total with shipping', () => {
            const { result } = renderHook(() => useCartStore());
            const product = {
                id: '1',
                name: 'Product',
                price: 30,
                imageUrl: '/test.jpg',
                category: 'test',
                stock: 10,
                slug: 'product',
            };

            act(() => {
                result.current.addItem(product, 1);
            });

            const subtotal = result.current.getTotalPrice(); // 30
            const shipping = result.current.getShipping(); // 4.99
            const finalTotal = result.current.getFinalTotal();

            expect(finalTotal).toBe(subtotal + shipping);
        });
    });
});
