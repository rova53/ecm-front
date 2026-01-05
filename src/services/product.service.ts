import { apiClient } from '@/lib/api-client';
import type { Product } from '@/types';

/**
 * Service pour gérer les produits
 */
export const productService = {
    /**
     * Récupère tous les produits
     */
    async getAll(): Promise<Product[]> {
        return apiClient.get<Product[]>('/products');
    },

    /**
     * Récupère un produit par son ID
     */
    async getById(id: string): Promise<Product> {
        return apiClient.get<Product>(`/products/${id}`);
    },

    /**
     * Récupère un produit par son slug
     */
    async getBySlug(slug: string): Promise<Product> {
        return apiClient.get<Product>(`/products/slug/${slug}`);
    },

    /**
     * Récupère les produits par catégorie
     */
    async getByCategory(category: string): Promise<Product[]> {
        return apiClient.get<Product[]>(`/products/category/${category}`);
    },

    /**
     * Recherche des produits
     */
    async search(query: string): Promise<Product[]> {
        return apiClient.get<Product[]>(`/products/search?q=${encodeURIComponent(query)}`);
    },
};
