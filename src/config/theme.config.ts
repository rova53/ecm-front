import type { Theme } from '@/types/theme.types';

/**
 * Thème par défaut de l'application
 * Utilisé en fallback si l'API ne répond pas ou si aucun thème n'est configuré
 */
export const defaultTheme: Theme = {
    id: 'default',
    name: 'Thème par défaut',

    logo: {
        main: '/logo.svg',
        alt: '/logo-white.svg',
        width: 180,
        height: 40,
    },

    favicon: {
        url: '/favicon.ico',
        type: 'image/x-icon',
    },

    colors: {
        // Couleurs principales - Bleu moderne
        primary: '#3b82f6',
        primaryHover: '#2563eb',
        primaryActive: '#1d4ed8',
        secondary: '#64748b',
        secondaryHover: '#475569',
        secondaryActive: '#334155',

        // Couleurs de texte
        textPrimary: '#0f172a',
        textSecondary: '#475569',
        textMuted: '#94a3b8',
        textOnPrimary: '#ffffff',
        textOnSecondary: '#ffffff',

        // Couleurs de fond
        background: '#ffffff',
        backgroundSecondary: '#f8fafc',
        backgroundTertiary: '#f1f5f9',

        // Couleurs de bordure
        border: '#e2e8f0',
        borderLight: '#f1f5f9',
        borderDark: '#cbd5e1',

        // Couleurs d'état
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#3b82f6',

        // E-commerce
        priceColor: '#0f172a',
        discountColor: '#dc2626',
        outOfStockColor: '#64748b',
    },

    typography: {
        fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontFamilyHeading:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontFamilyMono: '"Courier New", Courier, monospace',

        fontSize: {
            xs: '0.75rem', // 12px
            sm: '0.875rem', // 14px
            base: '1rem', // 16px
            lg: '1.125rem', // 18px
            xl: '1.25rem', // 20px
            '2xl': '1.5rem', // 24px
            '3xl': '1.875rem', // 30px
            '4xl': '2.25rem', // 36px
        },

        fontWeight: {
            light: 300,
            normal: 400,
            medium: 500,
            semibold: 600,
            bold: 700,
        },

        lineHeight: {
            tight: 1.25,
            normal: 1.5,
            relaxed: 1.75,
        },
    },

    spacing: {
        borderRadius: {
            none: '0',
            sm: '0.25rem', // 4px
            md: '0.5rem', // 8px
            lg: '0.75rem', // 12px
            xl: '1rem', // 16px
            full: '9999px',
        },

        boxShadow: {
            none: 'none',
            sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        },
    },
};
