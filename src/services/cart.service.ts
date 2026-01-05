import { apiClient } from '@/lib/api-client';
import { BaseApiService, ApiResponse } from './api.service';
import { Product } from '@/types';

/**
 * Interfaces pour le panier
 */

export interface CartItemData {
    productId: string;
    quantity: number;
    variantId?: string;
    options?: Record<string, string>;
}

export interface CartItem {
    id: string;
    productId: string;
    product: Product;
    quantity: number;
    variantId?: string;
    variant?: ProductVariant;
    options?: Record<string, string>;
    price: number;
    subtotal: number;
}

export interface ProductVariant {
    id: string;
    sku: string;
    color?: string;
    size?: string;
    material?: string;
    price: number;
    stock: number;
    image?: string;
}

export interface Cart {
    id: string;
    userId?: string;
    items: CartItem[];
    itemsCount: number;
    subtotal: number;
    discount: number;
    tax: number;
    shipping: number;
    total: number;
    coupon?: AppliedCoupon;
    createdAt: string;
    updatedAt: string;
    expiresAt?: string;
}

export interface AppliedCoupon {
    code: string;
    type: 'percentage' | 'fixed' | 'free_shipping';
    value: number;
    discount: number;
    minAmount?: number;
    maxDiscount?: number;
}

export interface CouponValidation {
    valid: boolean;
    coupon?: AppliedCoupon;
    error?: string;
}

export interface UpdateCartItemData {
    quantity: number;
}

export interface ShippingMethod {
    id: string;
    name: string;
    description?: string;
    price: number;
    estimatedDays?: string;
    carrier?: string;
}

/**
 * Service Panier
 */
class CartApiService extends BaseApiService<Cart> {
    constructor() {
        super('/cart', false); // Pas de cache pour le panier
    }

    /**
     * Récupérer le panier actuel
     */
    async getCart(): Promise<Cart> {
        const response = await apiClient.get<ApiResponse<Cart>>(`${this.endpoint}`);
        return response.data;
    }

    /**
     * Ajouter un produit au panier
     */
    async addItem(item: CartItemData): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/items`,
            item
        );
        return response.data;
    }

    /**
     * Ajouter plusieurs produits au panier
     */
    async addItems(items: CartItemData[]): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/items/bulk`,
            { items }
        );
        return response.data;
    }

    /**
     * Mettre à jour la quantité d'un article
     */
    async updateItem(itemId: string, data: UpdateCartItemData): Promise<Cart> {
        const response = await apiClient.put<ApiResponse<Cart>>(
            `${this.endpoint}/items/${itemId}`,
            data
        );
        return response.data;
    }

    /**
     * Supprimer un article du panier
     */
    async removeItem(itemId: string): Promise<Cart> {
        const response = await apiClient.delete<ApiResponse<Cart>>(
            `${this.endpoint}/items/${itemId}`
        );
        return response.data;
    }

    /**
     * Vider le panier
     */
    async clearCart(): Promise<void> {
        await apiClient.delete(`${this.endpoint}/items`);
    }

    /**
     * Appliquer un code promo
     */
    async applyCoupon(code: string): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/coupon`,
            { code }
        );
        return response.data;
    }

    /**
     * Retirer le code promo
     */
    async removeCoupon(): Promise<Cart> {
        const response = await apiClient.delete<ApiResponse<Cart>>(
            `${this.endpoint}/coupon`
        );
        return response.data;
    }

    /**
     * Valider un code promo (sans l'appliquer)
     */
    async validateCoupon(code: string): Promise<CouponValidation> {
        const response = await apiClient.post<ApiResponse<CouponValidation>>(
            `${this.endpoint}/coupon/validate`,
            { code }
        );
        return response.data;
    }

    /**
     * Récupérer les méthodes de livraison disponibles
     */
    async getShippingMethods(): Promise<ShippingMethod[]> {
        const response = await apiClient.get<ApiResponse<ShippingMethod[]>>(
            `${this.endpoint}/shipping-methods`
        );
        return response.data;
    }

    /**
     * Calculer le total avec une méthode de livraison
     */
    async calculateTotal(shippingMethodId?: string): Promise<{
        subtotal: number;
        discount: number;
        tax: number;
        shipping: number;
        total: number;
    }> {
        const response = await apiClient.post<ApiResponse<any>>(
            `${this.endpoint}/calculate`,
            { shippingMethodId }
        );
        return response.data;
    }

    /**
     * Fusionner le panier guest avec le panier utilisateur
     */
    async mergeCart(guestCartId: string): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/merge`,
            { guestCartId }
        );
        return response.data;
    }

    /**
     * Sauvegarder le panier pour plus tard
     */
    async saveForLater(itemId: string): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/items/${itemId}/save-for-later`
        );
        return response.data;
    }

    /**
     * Restaurer un article sauvegardé
     */
    async restoreSavedItem(itemId: string): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/items/${itemId}/restore`
        );
        return response.data;
    }

    /**
     * Récupérer les articles sauvegardés
     */
    async getSavedItems(): Promise<CartItem[]> {
        const response = await apiClient.get<ApiResponse<CartItem[]>>(
            `${this.endpoint}/saved-items`
        );
        return response.data;
    }

    /**
     * Vérifier la disponibilité des produits du panier
     */
    async validateStock(): Promise<{
        valid: boolean;
        issues: Array<{
            itemId: string;
            productName: string;
            requestedQuantity: number;
            availableQuantity: number;
        }>;
    }> {
        const response = await apiClient.get<ApiResponse<any>>(
            `${this.endpoint}/validate-stock`
        );
        return response.data;
    }

    /**
     * Estimer les frais de livraison
     */
    async estimateShipping(address: {
        country: string;
        postalCode: string;
        city?: string;
    }): Promise<ShippingMethod[]> {
        const response = await apiClient.post<ApiResponse<ShippingMethod[]>>(
            `${this.endpoint}/estimate-shipping`,
            address
        );
        return response.data;
    }

    /**
     * Appliquer une carte cadeau
     */
    async applyGiftCard(code: string): Promise<Cart> {
        const response = await apiClient.post<ApiResponse<Cart>>(
            `${this.endpoint}/gift-card`,
            { code }
        );
        return response.data;
    }

    /**
     * Retirer une carte cadeau
     */
    async removeGiftCard(): Promise<Cart> {
        const response = await apiClient.delete<ApiResponse<Cart>>(
            `${this.endpoint}/gift-card`
        );
        return response.data;
    }

    /**
     * Obtenir les suggestions de produits pour le panier
     */
    async getCartRecommendations(limit = 4): Promise<Product[]> {
        const response = await apiClient.get<ApiResponse<Product[]>>(
            `${this.endpoint}/recommendations`,
            { params: { limit } }
        );
        return response.data;
    }
}

// Export singleton
export const cartApi = new CartApiService();
