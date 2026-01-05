import { analyticsService } from './base.analytics';
import { AnalyticsProduct } from '@/types/analytics.types';

/**
 * Helper pour convertir un produit en format analytics
 */
export function productToAnalytics(
    product: any,
    quantity: number = 1,
    index?: number
): AnalyticsProduct {
    return {
        item_id: product.id || product.slug,
        item_name: product.name,
        item_brand: product.brand,
        item_category: product.category,
        price: product.price,
        quantity,
        currency: 'EUR',
        discount: product.discount || 0,
        index,
    };
}

/**
 * Tracker e-commerce pour simplifier l'utilisation
 */
export class EcommerceTracker {
    /**
     * Tracker la vue d'une liste de produits
     */
    static trackProductListView(
        products: any[],
        listName: string,
        listId?: string
    ): void {
        const items = products.map((product, index) =>
            productToAnalytics(product, 1, index)
        );

        analyticsService.trackEcommerceEvent('view_item_list', {
            item_list_id: listId,
            item_list_name: listName,
            items,
        });
    }

    /**
     * Tracker la vue d'un produit
     */
    static trackProductView(product: any): void {
        const item = productToAnalytics(product);

        analyticsService.trackEcommerceEvent('view_item', {
            currency: 'EUR',
            value: product.price,
            items: [item],
        });
    }

    /**
     * Tracker la sélection d'un produit
     */
    static trackProductClick(
        product: any,
        listName?: string,
        listId?: string,
        index?: number
    ): void {
        const item = productToAnalytics(product, 1, index);

        analyticsService.trackEcommerceEvent('select_item', {
            item_list_id: listId,
            item_list_name: listName,
            items: [item],
        });
    }

    /**
     * Tracker l'ajout au panier
     */
    static trackAddToCart(product: any, quantity: number = 1): void {
        const item = productToAnalytics(product, quantity);
        const value = product.price * quantity;

        analyticsService.trackEcommerceEvent('add_to_cart', {
            currency: 'EUR',
            value,
            items: [item],
        });
    }

    /**
     * Tracker la suppression du panier
     */
    static trackRemoveFromCart(product: any, quantity: number = 1): void {
        const item = productToAnalytics(product, quantity);
        const value = product.price * quantity;

        analyticsService.trackEcommerceEvent('remove_from_cart', {
            currency: 'EUR',
            value,
            items: [item],
        });
    }

    /**
     * Tracker la vue du panier
     */
    static trackViewCart(cartItems: any[]): void {
        const items = cartItems.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );
        const value = cartItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );

        analyticsService.trackEcommerceEvent('view_cart', {
            currency: 'EUR',
            value,
            items,
        });
    }

    /**
     * Tracker le début du checkout
     */
    static trackBeginCheckout(cartItems: any[], coupon?: string): void {
        const items = cartItems.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );
        const value = cartItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );

        analyticsService.trackEcommerceEvent('begin_checkout', {
            currency: 'EUR',
            value,
            coupon,
            items,
        });
    }

    /**
     * Tracker l'ajout d'informations de livraison
     */
    static trackAddShippingInfo(
        cartItems: any[],
        shippingTier?: string
    ): void {
        const items = cartItems.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );
        const value = cartItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );

        analyticsService.trackEcommerceEvent('add_shipping_info', {
            currency: 'EUR',
            value,
            shipping_tier: shippingTier,
            items,
        });
    }

    /**
     * Tracker l'ajout d'informations de paiement
     */
    static trackAddPaymentInfo(
        cartItems: any[],
        paymentType?: string
    ): void {
        const items = cartItems.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );
        const value = cartItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
        );

        analyticsService.trackEcommerceEvent('add_payment_info', {
            currency: 'EUR',
            value,
            payment_type: paymentType,
            items,
        });
    }

    /**
     * Tracker un achat
     */
    static trackPurchase(order: {
        id: string;
        items: any[];
        total: number;
        tax?: number;
        shipping?: number;
        coupon?: string;
    }): void {
        const items = order.items.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );

        analyticsService.trackEcommerceEvent('purchase', {
            transaction_id: order.id,
            currency: 'EUR',
            value: order.total,
            tax: order.tax,
            shipping: order.shipping,
            coupon: order.coupon,
            items,
        });
    }

    /**
     * Tracker un remboursement
     */
    static trackRefund(order: {
        id: string;
        total: number;
        items?: any[];
    }): void {
        const items = order.items?.map((item) =>
            productToAnalytics(item.product, item.quantity)
        );

        analyticsService.trackEcommerceEvent('refund', {
            transaction_id: order.id,
            currency: 'EUR',
            value: order.total,
            items,
        });
    }
}
