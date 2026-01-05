/**
 * Types pour le système de theming marque blanche
 */

export interface ThemeColors {
    // Couleurs principales
    primary: string;
    primaryHover: string;
    primaryActive: string;
    secondary: string;
    secondaryHover: string;
    secondaryActive: string;

    // Couleurs de texte
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    textOnPrimary: string;
    textOnSecondary: string;

    // Couleurs de fond
    background: string;
    backgroundSecondary: string;
    backgroundTertiary: string;

    // Couleurs de bordure
    border: string;
    borderLight: string;
    borderDark: string;

    // Couleurs d'état
    success: string;
    warning: string;
    error: string;
    info: string;

    // Couleurs spécifiques e-commerce
    priceColor: string;
    discountColor: string;
    outOfStockColor: string;
}

export interface ThemeTypography {
    // Polices
    fontFamily: string;
    fontFamilyHeading: string;
    fontFamilyMono: string;

    // Tailles de police
    fontSize: {
        xs: string;
        sm: string;
        base: string;
        lg: string;
        xl: string;
        '2xl': string;
        '3xl': string;
        '4xl': string;
    };

    // Poids de police
    fontWeight: {
        light: number;
        normal: number;
        medium: number;
        semibold: number;
        bold: number;
    };

    // Hauteur de ligne
    lineHeight: {
        tight: number;
        normal: number;
        relaxed: number;
    };
}

export interface ThemeSpacing {
    borderRadius: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        full: string;
    };

    boxShadow: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
}

export interface ThemeLogo {
    // Logo principal (pour fond clair)
    main: string;
    // Logo alternatif (pour fond sombre)
    alt?: string;
    // Dimensions recommandées
    width?: number;
    height?: number;
}

export interface ThemeFavicon {
    // URL du favicon
    url: string;
    // Type (ico, png, svg)
    type?: string;
}

export interface Theme {
    // Identifiant du thème
    id: string;
    name: string;

    // Assets visuels
    logo: ThemeLogo;
    favicon: ThemeFavicon;

    // Styles
    colors: ThemeColors;
    typography: ThemeTypography;
    spacing: ThemeSpacing;

    // Métadonnées
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ThemeContextValue {
    theme: Theme;
    isLoading: boolean;
    error: string | null;
    refreshTheme: () => Promise<void>;
}
