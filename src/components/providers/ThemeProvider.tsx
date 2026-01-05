'use client';

import { ReactNode, useEffect, useState, useCallback } from 'react';

import { ThemeContext } from '@/contexts/ThemeContext';
import { defaultTheme } from '@/config/theme.config';
import { themeService } from '@/services/theme.service';
import type { Theme } from '@/types/theme.types';

interface ThemeProviderProps {
    children: ReactNode;
    initialTheme?: Theme;
}

/**
 * Provider du thème
 * Charge le thème depuis l'API et l'applique globalement via CSS variables
 */
export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(initialTheme || defaultTheme);
    const [isLoading, setIsLoading] = useState(!initialTheme);
    const [error, setError] = useState<string | null>(null);

    /**
     * Charge le thème depuis l'API
     */
    const loadTheme = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const fetchedTheme = await themeService.getActiveTheme();
            setTheme(fetchedTheme);
        } catch (err) {
            console.error('Failed to load theme:', err);
            setError('Impossible de charger le thème');
            // Utiliser le thème par défaut en cas d'erreur
            setTheme(defaultTheme);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Rafraîchit le thème
     */
    const refreshTheme = useCallback(async () => {
        await loadTheme();
    }, [loadTheme]);

    /**
     * Charge le thème au montage du composant
     */
    useEffect(() => {
        // Désactivé temporairement - utiliser uniquement le thème par défaut
        // En production, décommentez cette ligne pour charger le thème depuis l'API
        // if (!initialTheme) {
        //     loadTheme();
        // }

        // Utiliser directement le thème par défaut sans appel API
        if (!initialTheme) {
            setTheme(defaultTheme);
            setIsLoading(false);
        }
    }, [initialTheme]);

    /**
     * Applique le thème via CSS variables
     */
    useEffect(() => {
        applyTheme(theme);
        applyFavicon(theme.favicon.url);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, isLoading, error, refreshTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

/**
 * Applique le thème en définissant les CSS variables
 */
function applyTheme(theme: Theme) {
    const root = document.documentElement;

    // Couleurs
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-primary-hover', theme.colors.primaryHover);
    root.style.setProperty('--color-primary-active', theme.colors.primaryActive);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-secondary-hover', theme.colors.secondaryHover);
    root.style.setProperty('--color-secondary-active', theme.colors.secondaryActive);

    root.style.setProperty('--color-text-primary', theme.colors.textPrimary);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-text-muted', theme.colors.textMuted);
    root.style.setProperty('--color-text-on-primary', theme.colors.textOnPrimary);
    root.style.setProperty('--color-text-on-secondary', theme.colors.textOnSecondary);

    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-background-secondary', theme.colors.backgroundSecondary);
    root.style.setProperty('--color-background-tertiary', theme.colors.backgroundTertiary);

    root.style.setProperty('--color-border', theme.colors.border);
    root.style.setProperty('--color-border-light', theme.colors.borderLight);
    root.style.setProperty('--color-border-dark', theme.colors.borderDark);

    root.style.setProperty('--color-success', theme.colors.success);
    root.style.setProperty('--color-warning', theme.colors.warning);
    root.style.setProperty('--color-error', theme.colors.error);
    root.style.setProperty('--color-info', theme.colors.info);

    root.style.setProperty('--color-price', theme.colors.priceColor);
    root.style.setProperty('--color-discount', theme.colors.discountColor);
    root.style.setProperty('--color-out-of-stock', theme.colors.outOfStockColor);

    // Typographie
    root.style.setProperty('--font-family', theme.typography.fontFamily);
    root.style.setProperty('--font-family-heading', theme.typography.fontFamilyHeading);
    root.style.setProperty('--font-family-mono', theme.typography.fontFamilyMono);

    root.style.setProperty('--font-size-xs', theme.typography.fontSize.xs);
    root.style.setProperty('--font-size-sm', theme.typography.fontSize.sm);
    root.style.setProperty('--font-size-base', theme.typography.fontSize.base);
    root.style.setProperty('--font-size-lg', theme.typography.fontSize.lg);
    root.style.setProperty('--font-size-xl', theme.typography.fontSize.xl);
    root.style.setProperty('--font-size-2xl', theme.typography.fontSize['2xl']);
    root.style.setProperty('--font-size-3xl', theme.typography.fontSize['3xl']);
    root.style.setProperty('--font-size-4xl', theme.typography.fontSize['4xl']);

    root.style.setProperty('--font-weight-light', theme.typography.fontWeight.light.toString());
    root.style.setProperty('--font-weight-normal', theme.typography.fontWeight.normal.toString());
    root.style.setProperty('--font-weight-medium', theme.typography.fontWeight.medium.toString());
    root.style.setProperty('--font-weight-semibold', theme.typography.fontWeight.semibold.toString());
    root.style.setProperty('--font-weight-bold', theme.typography.fontWeight.bold.toString());

    root.style.setProperty('--line-height-tight', theme.typography.lineHeight.tight.toString());
    root.style.setProperty('--line-height-normal', theme.typography.lineHeight.normal.toString());
    root.style.setProperty('--line-height-relaxed', theme.typography.lineHeight.relaxed.toString());

    // Spacing
    root.style.setProperty('--border-radius-none', theme.spacing.borderRadius.none);
    root.style.setProperty('--border-radius-sm', theme.spacing.borderRadius.sm);
    root.style.setProperty('--border-radius-md', theme.spacing.borderRadius.md);
    root.style.setProperty('--border-radius-lg', theme.spacing.borderRadius.lg);
    root.style.setProperty('--border-radius-xl', theme.spacing.borderRadius.xl);
    root.style.setProperty('--border-radius-full', theme.spacing.borderRadius.full);

    root.style.setProperty('--box-shadow-none', theme.spacing.boxShadow.none);
    root.style.setProperty('--box-shadow-sm', theme.spacing.boxShadow.sm);
    root.style.setProperty('--box-shadow-md', theme.spacing.boxShadow.md);
    root.style.setProperty('--box-shadow-lg', theme.spacing.boxShadow.lg);
    root.style.setProperty('--box-shadow-xl', theme.spacing.boxShadow.xl);
}

/**
 * Met à jour le favicon
 */
function applyFavicon(faviconUrl: string) {
    // Supprimer l'ancien favicon
    const existingFavicon = document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
        existingFavicon.remove();
    }

    // Ajouter le nouveau favicon
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = faviconUrl;
    document.head.appendChild(link);
}
