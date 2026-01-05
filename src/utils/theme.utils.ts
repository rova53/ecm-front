/**
 * Utilitaire pour récupérer une valeur de CSS variable
 */
export function getCSSVariable(variable: string): string {
    if (typeof window === 'undefined') return '';
    return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

/**
 * Utilitaire pour définir une CSS variable
 */
export function setCSSVariable(variable: string, value: string): void {
    if (typeof window === 'undefined') return;
    document.documentElement.style.setProperty(variable, value);
}

/**
 * Hook pour utiliser les couleurs du thème dans les composants
 */
export const themeColors = {
    primary: 'var(--color-primary)',
    primaryHover: 'var(--color-primary-hover)',
    primaryActive: 'var(--color-primary-active)',
    secondary: 'var(--color-secondary)',
    secondaryHover: 'var(--color-secondary-hover)',
    secondaryActive: 'var(--color-secondary-active)',

    textPrimary: 'var(--color-text-primary)',
    textSecondary: 'var(--color-text-secondary)',
    textMuted: 'var(--color-text-muted)',
    textOnPrimary: 'var(--color-text-on-primary)',
    textOnSecondary: 'var(--color-text-on-secondary)',

    background: 'var(--color-background)',
    backgroundSecondary: 'var(--color-background-secondary)',
    backgroundTertiary: 'var(--color-background-tertiary)',

    border: 'var(--color-border)',
    borderLight: 'var(--color-border-light)',
    borderDark: 'var(--color-border-dark)',

    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    error: 'var(--color-error)',
    info: 'var(--color-info)',

    price: 'var(--color-price)',
    discount: 'var(--color-discount)',
    outOfStock: 'var(--color-out-of-stock)',
};
