import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

    // Pages statiques
    const staticPages = [
        '',
        '/products',
        '/cart',
        '/checkout',
        '/about',
        '/contact',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // TODO: Ajouter dynamiquement les produits depuis la base de données
    // const products = await fetchProducts();
    // const productPages = products.map((product) => ({
    //     url: `${baseUrl}/products/${product.slug}`,
    //     lastModified: product.updatedAt,
    //     changeFrequency: 'daily' as const,
    //     priority: 0.7,
    // }));

    // TODO: Ajouter dynamiquement les catégories
    // const categories = await fetchCategories();
    // const categoryPages = categories.map((category) => ({
    //     url: `${baseUrl}/categories/${category.slug}`,
    //     lastModified: new Date(),
    //     changeFrequency: 'weekly' as const,
    //     priority: 0.6,
    // }));

    return [
        ...staticPages,
        // ...productPages,
        // ...categoryPages,
    ];
}
