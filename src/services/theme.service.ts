import { apiClient } from '@/lib/api-client';
import type { Theme } from '@/types/theme.types';

/**
 * Service pour gérer le thème de l'application
 */
export const themeService = {
    /**
     * Récupère le thème actif depuis l'API
     */
    async getActiveTheme(): Promise<Theme> {
        return apiClient.get<Theme>('/theme/active');
    },

    /**
     * Récupère un thème par son ID
     */
    async getThemeById(id: string): Promise<Theme> {
        return apiClient.get<Theme>(`/theme/${id}`);
    },

    /**
     * Met à jour le thème actif (admin uniquement)
     */
    async updateTheme(themeId: string, data: Partial<Theme>): Promise<Theme> {
        return apiClient.put<Theme>(`/theme/${themeId}`, data);
    },

    /**
     * Crée un nouveau thème (admin uniquement)
     */
    async createTheme(data: Omit<Theme, 'id'>): Promise<Theme> {
        return apiClient.post<Theme>('/theme', data);
    },

    /**
     * Liste tous les thèmes disponibles (admin uniquement)
     */
    async listThemes(): Promise<Theme[]> {
        return apiClient.get<Theme[]>('/theme');
    },
};
