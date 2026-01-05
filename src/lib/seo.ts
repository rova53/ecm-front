import { Metadata } from 'next';

export interface SEOConfig {
    title: string;
    description: string;
    keywords?: string[];
    author?: string;
    ogImage?: string;
    ogType?: 'website' | 'article' | 'product';
    twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
    canonical?: string;
    noindex?: boolean;
    nofollow?: boolean;
}

/**
 * Configuration SEO par défaut pour l'application
 */
export const defaultSEO: SEOConfig = {
    title: 'E-Commerce - Boutique en ligne',
    description: 'Découvrez notre sélection de produits de qualité avec livraison rapide.',
    keywords: ['e-commerce', 'boutique en ligne', 'achats', 'produits'],
    author: 'E-Commerce Team',
    ogType: 'website',
    twitterCard: 'summary_large_image',
};

/**
 * Générer les métadonnées Next.js à partir d'une configuration SEO
 */
export function generateMetadata(config: Partial<SEOConfig>): Metadata {
    const seo = { ...defaultSEO, ...config };

    const metadata: Metadata = {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        authors: seo.author ? [{ name: seo.author }] : undefined,
        robots: {
            index: !seo.noindex,
            follow: !seo.nofollow,
            googleBot: {
                index: !seo.noindex,
                follow: !seo.nofollow,
            },
        },
        openGraph: {
            type: seo.ogType as 'website' | 'article',
            title: seo.title,
            description: seo.description,
            images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
            siteName: 'E-Commerce',
        },
        twitter: {
            card: seo.twitterCard,
            title: seo.title,
            description: seo.description,
            images: seo.ogImage ? [seo.ogImage] : undefined,
        },
        alternates: {
            canonical: seo.canonical,
        },
    };

    return metadata;
}

/**
 * Générer les métadonnées pour une page produit
 */
export function generateProductMetadata(product: {
    name: string;
    description: string;
    price: number;
    image: string;
    category?: string;
    brand?: string;
    inStock?: boolean;
    slug?: string;
}): Metadata {
    const title = `${product.name} - ${product.price}€`;
    const description = product.description.substring(0, 160);

    return generateMetadata({
        title,
        description,
        keywords: [
            product.name,
            product.category || '',
            product.brand || '',
            'acheter',
            'en ligne',
        ].filter(Boolean),
        ogType: 'product',
        ogImage: product.image,
        canonical: product.slug ? `/products/${product.slug}` : undefined,
    });
}

/**
 * Générer les métadonnées pour une page de catégorie
 */
export function generateCategoryMetadata(category: {
    name: string;
    description?: string;
    image?: string;
    slug: string;
    productCount?: number;
}): Metadata {
    const title = `${category.name} - Boutique`;
    const description =
        category.description ||
        `Découvrez notre sélection de ${category.name.toLowerCase()}${category.productCount ? ` (${category.productCount} produits)` : ''
        }`;

    return generateMetadata({
        title,
        description,
        keywords: [category.name, 'catégorie', 'produits', 'boutique'],
        ogImage: category.image,
        canonical: `/categories/${category.slug}`,
    });
}

/**
 * Générer les métadonnées pour la page d'accueil
 */
export function generateHomeMetadata(): Metadata {
    return generateMetadata({
        title: 'E-Commerce - Votre boutique en ligne',
        description:
            'Découvrez notre large sélection de produits de qualité. Livraison rapide et paiement sécurisé.',
        keywords: [
            'e-commerce',
            'boutique en ligne',
            'achats en ligne',
            'produits',
            'livraison rapide',
        ],
        ogType: 'website',
        canonical: '/',
    });
}

/**
 * Générer les métadonnées pour les pages de recherche
 */
export function generateSearchMetadata(query: string, resultsCount?: number): Metadata {
    const title = `Résultats pour "${query}" ${resultsCount ? `(${resultsCount})` : ''}`;
    const description = `Découvrez les produits correspondant à votre recherche "${query}"`;

    return generateMetadata({
        title,
        description,
        noindex: true, // Ne pas indexer les pages de recherche
        canonical: `/search?q=${encodeURIComponent(query)}`,
    });
}

/**
 * Utilitaire pour créer des breadcrumbs SEO
 */
export interface Breadcrumb {
    name: string;
    url: string;
}

export function createBreadcrumbs(items: Breadcrumb[]): string {
    const breadcrumbs = [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
        },
        ...items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 2,
            name: item.name,
            item: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'}${item.url}`,
        })),
    ];

    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
    });
}

/**
 * Générer les tags meta pour les réseaux sociaux
 */
export function generateSocialMeta(config: {
    title: string;
    description: string;
    image?: string;
    url?: string;
    type?: string;
}) {
    return {
        openGraph: {
            title: config.title,
            description: config.description,
            type: config.type || 'website',
            url: config.url,
            images: config.image
                ? [
                    {
                        url: config.image,
                        width: 1200,
                        height: 630,
                        alt: config.title,
                    },
                ]
                : undefined,
            siteName: 'E-Commerce',
            locale: 'fr_FR',
        },
        twitter: {
            card: 'summary_large_image' as const,
            title: config.title,
            description: config.description,
            images: config.image ? [config.image] : undefined,
            creator: '@ecommerce',
        },
    };
}

export default {
    generateMetadata,
    generateProductMetadata,
    generateCategoryMetadata,
    generateHomeMetadata,
    generateSearchMetadata,
    createBreadcrumbs,
    generateSocialMeta,
};
