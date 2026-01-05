import React from 'react';
import Script from 'next/script';

/**
 * Types de données structurées Schema.org
 */

// Product Schema
export interface ProductSchema {
    name: string;
    description: string;
    image: string | string[];
    sku?: string;
    mpn?: string;
    brand?: string;
    price: number;
    priceCurrency?: string;
    availability?: 'InStock' | 'OutOfStock' | 'PreOrder' | 'Discontinued';
    condition?: 'NewCondition' | 'UsedCondition' | 'RefurbishedCondition' | 'DamagedCondition';
    url?: string;
    rating?: {
        ratingValue: number;
        reviewCount: number;
        bestRating?: number;
        worstRating?: number;
    };
    offers?: {
        price: number;
        priceCurrency: string;
        availability: string;
        url?: string;
        priceValidUntil?: string;
    };
}

// Breadcrumb Schema
export interface BreadcrumbItem {
    name: string;
    url: string;
}

// Organization Schema
export interface OrganizationSchema {
    name: string;
    url: string;
    logo?: string;
    description?: string;
    address?: {
        streetAddress: string;
        addressLocality: string;
        postalCode: string;
        addressCountry: string;
    };
    contactPoint?: {
        telephone: string;
        contactType: string;
        email?: string;
    };
    sameAs?: string[]; // Réseaux sociaux
}

// WebSite Schema
export interface WebSiteSchema {
    name: string;
    url: string;
    description?: string;
    potentialAction?: {
        target: string;
        queryInput: string;
    };
}

/**
 * Composant pour ajouter le schema Product
 */
interface ProductSchemaProps {
    product: ProductSchema;
}

export const ProductStructuredData: React.FC<ProductSchemaProps> = ({ product }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: Array.isArray(product.image) ? product.image : [product.image],
        sku: product.sku,
        mpn: product.mpn,
        brand: product.brand
            ? {
                '@type': 'Brand',
                name: product.brand,
            }
            : undefined,
        offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: product.priceCurrency || 'EUR',
            availability: `https://schema.org/${product.availability || 'InStock'}`,
            url: product.url,
            priceValidUntil: product.offers?.priceValidUntil,
        },
        aggregateRating: product.rating
            ? {
                '@type': 'AggregateRating',
                ratingValue: product.rating.ratingValue,
                reviewCount: product.rating.reviewCount,
                bestRating: product.rating.bestRating || 5,
                worstRating: product.rating.worstRating || 1,
            }
            : undefined,
    };

    return (
        <Script
            id="product-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema Breadcrumb
 */
interface BreadcrumbSchemaProps {
    items: BreadcrumbItem[];
}

export const BreadcrumbStructuredData: React.FC<BreadcrumbSchemaProps> = ({ items }) => {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Accueil',
                item: baseUrl,
            },
            ...items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 2,
                name: item.name,
                item: `${baseUrl}${item.url}`,
            })),
        ],
    };

    return (
        <Script
            id="breadcrumb-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema Organization
 */
interface OrganizationSchemaProps {
    organization: OrganizationSchema;
}

export const OrganizationStructuredData: React.FC<OrganizationSchemaProps> = ({
    organization,
}) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: organization.name,
        url: organization.url,
        logo: organization.logo,
        description: organization.description,
        address: organization.address
            ? {
                '@type': 'PostalAddress',
                streetAddress: organization.address.streetAddress,
                addressLocality: organization.address.addressLocality,
                postalCode: organization.address.postalCode,
                addressCountry: organization.address.addressCountry,
            }
            : undefined,
        contactPoint: organization.contactPoint
            ? {
                '@type': 'ContactPoint',
                telephone: organization.contactPoint.telephone,
                contactType: organization.contactPoint.contactType,
                email: organization.contactPoint.email,
            }
            : undefined,
        sameAs: organization.sameAs,
    };

    return (
        <Script
            id="organization-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema WebSite avec recherche
 */
interface WebSiteSchemaProps {
    website: WebSiteSchema;
}

export const WebSiteStructuredData: React.FC<WebSiteSchemaProps> = ({ website }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: website.name,
        url: website.url,
        description: website.description,
        potentialAction: website.potentialAction
            ? {
                '@type': 'SearchAction',
                target: website.potentialAction.target,
                'query-input': website.potentialAction.queryInput,
            }
            : undefined,
    };

    return (
        <Script
            id="website-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema ItemList (liste de produits)
 */
interface ItemListSchemaProps {
    items: Array<{
        name: string;
        url: string;
        image?: string;
    }>;
    title?: string;
}

export const ItemListStructuredData: React.FC<ItemListSchemaProps> = ({ items, title }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: title,
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: item.url,
            name: item.name,
            image: item.image,
        })),
    };

    return (
        <Script
            id="itemlist-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema Review
 */
interface ReviewSchemaProps {
    productName: string;
    reviews: Array<{
        author: string;
        rating: number;
        reviewBody: string;
        datePublished: string;
    }>;
}

export const ReviewStructuredData: React.FC<ReviewSchemaProps> = ({ productName, reviews }) => {
    const schema = reviews.map((review) => ({
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
            '@type': 'Product',
            name: productName,
        },
        author: {
            '@type': 'Person',
            name: review.author,
        },
        reviewRating: {
            '@type': 'Rating',
            ratingValue: review.rating,
            bestRating: 5,
            worstRating: 1,
        },
        reviewBody: review.reviewBody,
        datePublished: review.datePublished,
    }));

    return (
        <Script
            id="review-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Composant pour ajouter le schema FAQ
 */
interface FAQSchemaProps {
    questions: Array<{
        question: string;
        answer: string;
    }>;
}

export const FAQStructuredData: React.FC<FAQSchemaProps> = ({ questions }) => {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <Script
            id="faq-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

/**
 * Helper pour générer le schema Product à partir d'un objet produit
 */
export function generateProductSchema(product: {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category?: string;
    brand?: string;
    stock?: number;
    slug?: string;
    rating?: number;
    reviewCount?: number;
}): ProductSchema {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

    return {
        name: product.name,
        description: product.description,
        image: product.image,
        sku: product.id,
        brand: product.brand,
        price: product.price,
        priceCurrency: 'EUR',
        availability: product.stock && product.stock > 0 ? 'InStock' : 'OutOfStock',
        url: product.slug ? `${baseUrl}/products/${product.slug}` : undefined,
        rating:
            product.rating && product.reviewCount
                ? {
                    ratingValue: product.rating,
                    reviewCount: product.reviewCount,
                    bestRating: 5,
                    worstRating: 1,
                }
                : undefined,
    };
}

export default {
    ProductStructuredData,
    BreadcrumbStructuredData,
    OrganizationStructuredData,
    WebSiteStructuredData,
    ItemListStructuredData,
    ReviewStructuredData,
    FAQStructuredData,
    generateProductSchema,
};
