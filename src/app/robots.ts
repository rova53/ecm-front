import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/api/',
                    '/admin/',
                    '/account/',
                    '/checkout/',
                    '/cart/',
                    '/search/',
                    '/*?*', // Désactiver les pages avec query params
                ],
            },
            {
                userAgent: 'Googlebot',
                allow: '/',
                disallow: [
                    '/api/',
                    '/admin/',
                    '/account/',
                    '/checkout/',
                ],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
