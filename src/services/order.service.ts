import { apiClient } from '@/lib/api-client';
import { BaseApiService, ApiResponse, PaginatedResponse, QueryParams } from './api.service';
import { Product } from '@/types';

/**
 * Interfaces pour les commandes
 */

export interface Address {
    id?: string;
    firstName: string;
    lastName: string;
    company?: string;
    address1: string;
    address2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
    phone: string;
    isDefault?: boolean;
}

export interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    productImage: string;
    variantId?: string;
    variantName?: string;
    sku: string;
    quantity: number;
    price: number;
    subtotal: number;
    discount?: number;
    tax?: number;
}

export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    items: OrderItem[];
    shippingAddress: Address;
    billingAddress: Address;
    shippingMethod: {
        id: string;
        name: string;
        price: number;
    };
    paymentMethod: {
        type: 'card' | 'paypal' | 'bank_transfer' | 'cash_on_delivery';
        last4?: string;
        brand?: string;
    };
    subtotal: number;
    discount: number;
    tax: number;
    shipping: number;
    total: number;
    couponCode?: string;
    notes?: string;
    trackingNumber?: string;
    trackingUrl?: string;
    estimatedDelivery?: string;
    createdAt: string;
    updatedAt: string;
    paidAt?: string;
    shippedAt?: string;
    deliveredAt?: string;
    cancelledAt?: string;
}

export type OrderStatus =
    | 'pending'
    | 'processing'
    | 'confirmed'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';

export interface CreateOrderData {
    items: Array<{
        productId: string;
        quantity: number;
        variantId?: string;
    }>;
    shippingAddressId?: string;
    billingAddressId?: string;
    shippingAddress?: Address;
    billingAddress?: Address;
    sameAsShipping?: boolean;
    shippingMethodId: string;
    paymentMethodId: string;
    couponCode?: string;
    notes?: string;
}

export interface OrderFilters {
    status?: OrderStatus | OrderStatus[];
    paymentStatus?: PaymentStatus;
    dateFrom?: string;
    dateTo?: string;
    minAmount?: number;
    maxAmount?: number;
}

export interface OrderStats {
    totalOrders: number;
    totalSpent: number;
    averageOrderValue: number;
    ordersByStatus: Record<OrderStatus, number>;
}

export interface TrackingInfo {
    orderNumber: string;
    status: OrderStatus;
    trackingNumber?: string;
    trackingUrl?: string;
    carrier?: string;
    estimatedDelivery?: string;
    timeline: TrackingEvent[];
}

export interface TrackingEvent {
    status: string;
    description: string;
    location?: string;
    date: string;
}

export interface ReturnRequest {
    id: string;
    orderId: string;
    orderNumber: string;
    items: Array<{
        orderItemId: string;
        quantity: number;
        reason: string;
    }>;
    status: 'pending' | 'approved' | 'rejected' | 'completed';
    refundAmount: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateReturnData {
    orderId: string;
    items: Array<{
        orderItemId: string;
        quantity: number;
        reason: string;
        comment?: string;
    }>;
    images?: string[];
}

/**
 * Service Commandes
 */
class OrderApiService extends BaseApiService<Order> {
    constructor() {
        super('/orders', false); // Pas de cache pour les commandes
    }

    /**
     * Créer une nouvelle commande
     */
    async createOrder(data: CreateOrderData): Promise<Order> {
        const response = await apiClient.post<ApiResponse<Order>>(`${this.endpoint}`, data);
        return response.data;
    }

    /**
     * Récupérer toutes les commandes de l'utilisateur avec filtres
     */
    async getUserOrders(params?: QueryParams): Promise<PaginatedResponse<Order>> {
        const url = this.buildUrl('', params);
        return apiClient.get<PaginatedResponse<Order>>(url);
    }

    /**
     * Récupérer une commande par son numéro
     */
    async getByOrderNumber(orderNumber: string): Promise<Order> {
        const response = await apiClient.get<ApiResponse<Order>>(
            `${this.endpoint}/number/${orderNumber}`
        );
        return response.data;
    }

    /**
     * Récupérer les détails d'une commande
     */
    async getOrderDetails(orderId: string): Promise<Order> {
        return this.get(orderId);
    }

    /**
     * Annuler une commande
     */
    async cancelOrder(orderId: string, reason?: string): Promise<Order> {
        const response = await apiClient.post<ApiResponse<Order>>(
            `${this.endpoint}/${orderId}/cancel`,
            { reason }
        );
        return response.data;
    }

    /**
     * Tracker une commande
     */
    async trackOrder(orderNumber: string): Promise<TrackingInfo> {
        const response = await apiClient.get<ApiResponse<TrackingInfo>>(
            `${this.endpoint}/track/${orderNumber}`
        );
        return response.data;
    }

    /**
     * Télécharger la facture en PDF
     */
    async downloadInvoice(orderId: string): Promise<Blob> {
        const response = await apiClient.get<Blob>(
            `${this.endpoint}/${orderId}/invoice`,
            {
                responseType: 'blob',
            }
        );
        return response;
    }

    /**
     * Récupérer les statistiques des commandes
     */
    async getOrderStats(): Promise<OrderStats> {
        const response = await apiClient.get<ApiResponse<OrderStats>>(
            `${this.endpoint}/stats`
        );
        return response.data;
    }

    /**
     * Rechercher des commandes
     */
    async searchOrders(
        query: string,
        filters?: OrderFilters,
        params?: QueryParams
    ): Promise<PaginatedResponse<Order>> {
        const url = this.buildUrl('/search', {
            ...params,
            search: query,
            filters: filters as any,
        });
        return apiClient.get<PaginatedResponse<Order>>(url);
    }

    /**
     * Refaire une commande (commander à nouveau)
     */
    async reorder(orderId: string): Promise<{ cartId: string; itemsAdded: number }> {
        const response = await apiClient.post<ApiResponse<{ cartId: string; itemsAdded: number }>>(
            `${this.endpoint}/${orderId}/reorder`
        );
        return response.data;
    }

    /**
     * Demander un retour/remboursement
     */
    async createReturn(data: CreateReturnData): Promise<ReturnRequest> {
        const response = await apiClient.post<ApiResponse<ReturnRequest>>(
            `${this.endpoint}/${data.orderId}/returns`,
            data
        );
        return response.data;
    }

    /**
     * Récupérer les demandes de retour
     */
    async getReturns(params?: QueryParams): Promise<PaginatedResponse<ReturnRequest>> {
        const url = this.buildUrl('/returns', params);
        return apiClient.get<PaginatedResponse<ReturnRequest>>(url);
    }

    /**
     * Récupérer les détails d'un retour
     */
    async getReturnDetails(returnId: string): Promise<ReturnRequest> {
        const response = await apiClient.get<ApiResponse<ReturnRequest>>(
            `${this.endpoint}/returns/${returnId}`
        );
        return response.data;
    }

    /**
     * Annuler une demande de retour
     */
    async cancelReturn(returnId: string): Promise<ReturnRequest> {
        const response = await apiClient.post<ApiResponse<ReturnRequest>>(
            `${this.endpoint}/returns/${returnId}/cancel`
        );
        return response.data;
    }

    /**
     * Confirmer la réception d'une commande
     */
    async confirmDelivery(orderId: string): Promise<Order> {
        const response = await apiClient.post<ApiResponse<Order>>(
            `${this.endpoint}/${orderId}/confirm-delivery`
        );
        return response.data;
    }

    /**
     * Récupérer les produits éligibles à un achat rapide (fréquemment commandés)
     */
    async getFrequentlyOrdered(limit = 10): Promise<Product[]> {
        const response = await apiClient.get<ApiResponse<Product[]>>(
            `${this.endpoint}/frequently-ordered`,
            { params: { limit } }
        );
        return response.data;
    }

    /**
     * Vérifier si un produit a été acheté par l'utilisateur
     */
    async hasOrderedProduct(productId: string): Promise<boolean> {
        try {
            const response = await apiClient.get<ApiResponse<{ hasOrdered: boolean }>>(
                `${this.endpoint}/has-ordered/${productId}`
            );
            return response.data.hasOrdered;
        } catch {
            return false;
        }
    }

    /**
     * Envoyer un rappel de paiement
     */
    async sendPaymentReminder(orderId: string): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/${orderId}/payment-reminder`
        );
        return response.data;
    }
}

/**
 * Service Adresses
 */
class AddressApiService extends BaseApiService<Address> {
    constructor() {
        super('/addresses', false);
    }

    /**
     * Récupérer toutes les adresses de l'utilisateur
     */
    async getUserAddresses(): Promise<Address[]> {
        const response = await apiClient.get<ApiResponse<Address[]>>(`${this.endpoint}`);
        return response.data;
    }

    /**
     * Créer une nouvelle adresse
     */
    async createAddress(data: Address): Promise<Address> {
        return this.create(data);
    }

    /**
     * Mettre à jour une adresse
     */
    async updateAddress(id: string, data: Partial<Address>): Promise<Address> {
        return this.update(id, data);
    }

    /**
     * Supprimer une adresse
     */
    async deleteAddress(id: string): Promise<void> {
        return this.delete(id);
    }

    /**
     * Définir une adresse par défaut
     */
    async setDefaultAddress(id: string): Promise<Address> {
        const response = await apiClient.post<ApiResponse<Address>>(
            `${this.endpoint}/${id}/set-default`
        );
        return response.data;
    }

    /**
     * Récupérer l'adresse par défaut
     */
    async getDefaultAddress(): Promise<Address | null> {
        try {
            const response = await apiClient.get<ApiResponse<Address>>(
                `${this.endpoint}/default`
            );
            return response.data;
        } catch {
            return null;
        }
    }

    /**
     * Valider une adresse
     */
    async validateAddress(address: Partial<Address>): Promise<{
        valid: boolean;
        suggestions?: Address[];
        errors?: string[];
    }> {
        const response = await apiClient.post<ApiResponse<any>>(
            `${this.endpoint}/validate`,
            address
        );
        return response.data;
    }
}

// Export singletons
export const orderApi = new OrderApiService();
export const addressApi = new AddressApiService();
