'use client';

import { createContext, useContext } from 'react';

import type { ThemeContextValue } from '@/types/theme.types';
import { defaultTheme } from '@/config/theme.config';

/**
 * Contexte du thème
 */
export const ThemeContext = createContext<ThemeContextValue>({
    theme: defaultTheme,
    isLoading: false,
    error: null,
    refreshTheme: async () => { },
});

/**
 * Hook pour accéder au thème dans les composants
 * @example
 * const { theme, isLoading } = useTheme();
 * const primaryColor = theme.colors.primary;
 */
export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
}
