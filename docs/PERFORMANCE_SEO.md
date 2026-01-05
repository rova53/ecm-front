# Performance & SEO - Documentation

## Vue d'ensemble

Ce document couvre toutes les optimisations de performance et SEO implémentées dans l'application, incluant :

- ✅ **Optimisation des images** (WebP/AVIF, lazy loading, placeholders)
- ✅ **Lazy loading avancé** (Intersection Observer, suspense, prefetch)
- ✅ **Métadonnées SEO** (Next.js 14 Metadata API, Open Graph, Twitter Cards)
- ✅ **Données structurées** (JSON-LD Schema.org pour Product, Organization, etc.)
- ✅ **Sitemap & Robots.txt** (Génération automatique)

---

## 📸 Instruction 9.1 — Optimisation des Images

### Configuration Next.js Image

Le fichier [next.config.js](../next.config.js) est configuré avec :

```javascript
images: {
    formats: ['image/avif', 'image/webp'],  // Formats modernes
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,  // Cache 1 an
}
```

### Composant OptimizedImage

#### Utilisation basique

```tsx
import { OptimizedImage } from '@/components/ui/OptimizedImage';

<OptimizedImage
    src="/products/shoe.jpg"
    alt="Chaussure de sport"
    width={800}
    height={600}
/>
```

#### Avec lazy loading et blur placeholder

```tsx
<OptimizedImage
    src="/products/shoe.jpg"
    alt="Chaussure de sport"
    width={800}
    height={600}
    lazy={true}           // Lazy loading activé
    blur={true}           // Placeholder blur
    showSkeleton={true}   // Skeleton pendant le chargement
/>
```

#### Image prioritaire (above the fold)

```tsx
<OptimizedImage
    src="/hero-banner.jpg"
    alt="Bannière"
    width={1920}
    height={1080}
    priority={true}  // Désactive lazy loading, charge immédiatement
/>
```

#### Gestion d'erreur avec fallback

```tsx
<OptimizedImage
    src="/products/missing.jpg"
    alt="Produit"
    width={600}
    height={450}
    fallbackSrc="/images/placeholder.png"
    onLoad={() => console.log('Image chargée')}
/>
```

### Composants spécialisés

#### ProductImage

Image de produit avec ratio 4:3 et sizes optimisés :

```tsx
import { ProductImage } from '@/components/ui/OptimizedImage';

<ProductImage
    src={product.image}
    alt={product.name}
    size="medium"  // 'small' | 'medium' | 'large'
/>
```

#### AvatarImage

Avatar circulaire optimisé :

```tsx
import { AvatarImage } from '@/components/ui/OptimizedImage';

<AvatarImage
    src={user.avatar}
    alt={user.name}
    size={48}  // Taille en pixels
/>
```

#### BackgroundImage

Image en arrière-plan avec overlay :

```tsx
import { BackgroundImage } from '@/components/ui/OptimizedImage';

<BackgroundImage
    src="/hero-bg.jpg"
    alt="Arrière-plan"
    fill
    overlay={true}
    overlayOpacity={0.4}
>
    <h1>Contenu par-dessus</h1>
</BackgroundImage>
```

### Bonnes pratiques

1. **Toujours spécifier width et height** pour éviter le CLS (Cumulative Layout Shift)
2. **Utiliser priority pour les images above the fold** (hero, logo)
3. **Lazy load par défaut** pour toutes les autres images
4. **Fournir un fallbackSrc** pour gérer les erreurs
5. **Utiliser des alt descriptifs** pour l'accessibilité et le SEO

---

## 🔄 Instruction 9.2 — Lazy Loading Avancé

### LazyLoad Component

Lazy load de n'importe quel composant avec Intersection Observer :

```tsx
import { LazyLoad } from '@/components/ui/LazyLoad';

<LazyLoad rootMargin="50px" threshold={0.01}>
    <HeavyComponent />
</LazyLoad>
```

#### Avec fallback personnalisé

```tsx
<LazyLoad 
    fallback={<Spinner />}
    onVisible={() => console.log('Composant visible')}
>
    <ExpensiveChart />
</LazyLoad>
```

### Hook useIntersectionObserver

Détecter la visibilité d'un élément :

```tsx
import { useIntersectionObserver } from '@/components/ui/LazyLoad';

function MyComponent() {
    const [ref, isVisible] = useIntersectionObserver({
        rootMargin: '100px',
        threshold: 0.5,
    });

    return (
        <div ref={ref}>
            {isVisible ? <Content /> : <Placeholder />}
        </div>
    );
}
```

### HOC withLazyLoad

Transformer un composant en version lazy :

```tsx
import { withLazyLoad } from '@/components/ui/LazyLoad';

const LazyProductCard = withLazyLoad(ProductCard, {
    fallback: <ProductCardSkeleton />,
    rootMargin: '100px',
});

// Utilisation
<LazyProductCard product={product} />
```

### LazySection

Section entière avec lazy loading :

```tsx
import { LazySection } from '@/components/ui/LazyLoad';

<LazySection 
    title="Produits similaires"
    skeleton={<ProductGridSkeleton />}
>
    <ProductGrid products={relatedProducts} />
</LazySection>
```

### Lazy Component avec React.lazy

```tsx
import { createLazyComponent } from '@/components/ui/LazyLoad';

const LazyChart = createLazyComponent(
    () => import('./HeavyChart'),
    <ChartSkeleton />
);

// Utilisation
<LazyChart data={data} />
```

### Préchargement intelligent

#### PrefetchOnHover

Précharger au survol :

```tsx
import { PrefetchOnHover } from '@/components/ui/LazyLoad';

<PrefetchOnHover onPrefetch={() => prefetchProductDetails(product.id)}>
    <ProductCard product={product} />
</PrefetchOnHover>
```

#### usePrefetchOnScroll

Précharger au scroll :

```tsx
import { usePrefetchOnScroll } from '@/components/ui/LazyLoad';

function ProductList() {
    usePrefetchOnScroll(
        () => fetchNextPage(),
        { threshold: 0.8 }  // Précharge à 80% du scroll
    );
}
```

### Stratégies de chargement

| Stratégie | Quand utiliser | Exemple |
|-----------|----------------|---------|
| **Eager** | Above the fold, critique | Hero, navigation |
| **Lazy** | Below the fold, non-critique | Produits, images |
| **Prefetch** | Interaction probable | Hover, scroll |
| **On-demand** | Interaction explicite | Modales, onglets |

---

## 🔍 Instruction 9.3 — Métadonnées et SEO Technique

### Metadata API Next.js 14

#### Métadonnées statiques (layout.tsx)

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'E-Commerce - Boutique en ligne',
    description: 'Découvrez notre sélection de produits',
};
```

#### Métadonnées dynamiques (page.tsx)

```tsx
import { generateMetadata } from '@/lib/seo';

export async function generateMetadata({ params }): Promise<Metadata> {
    const product = await fetchProduct(params.slug);
    
    return generateMetadata({
        title: `${product.name} - ${product.price}€`,
        description: product.description,
        ogImage: product.image,
        canonical: `/products/${product.slug}`,
    });
}
```

### Helpers SEO

#### Page produit

```tsx
import { generateProductMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
    const product = await fetchProduct(params.slug);
    return generateProductMetadata(product);
}
```

#### Page catégorie

```tsx
import { generateCategoryMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
    const category = await fetchCategory(params.slug);
    return generateCategoryMetadata(category);
}
```

#### Page recherche

```tsx
import { generateSearchMetadata } from '@/lib/seo';

export async function generateMetadata({ searchParams }) {
    return generateSearchMetadata(searchParams.q, resultsCount);
}
```

### Open Graph & Twitter Cards

```tsx
import { generateSocialMeta } from '@/lib/seo';

export const metadata = {
    ...generateSocialMeta({
        title: 'Mon Produit',
        description: 'Description du produit',
        image: '/products/image.jpg',
        url: '/products/mon-produit',
        type: 'product',
    }),
};
```

### Sitemap.xml

Généré automatiquement à `/sitemap.xml` :

```typescript
// src/app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: 'https://example.com',
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        // ... autres pages
    ];
}
```

### Robots.txt

Généré automatiquement à `/robots.txt` :

```typescript
// src/app/robots.ts
export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/admin/', '/account/'],
            },
        ],
        sitemap: 'https://example.com/sitemap.xml',
    };
}
```

### Checklist SEO

- ✅ Titre unique pour chaque page (50-60 caractères)
- ✅ Description unique (150-160 caractères)
- ✅ URL canonique pour éviter le contenu dupliqué
- ✅ Open Graph pour les réseaux sociaux
- ✅ Twitter Cards pour Twitter
- ✅ Alt text pour toutes les images
- ✅ Sitemap.xml à jour
- ✅ Robots.txt configuré
- ✅ Données structurées (voir section suivante)

---

## 📊 Instruction 9.4 — Schema Product & Données Structurées

### Product Schema

```tsx
import { ProductStructuredData, generateProductSchema } from '@/components/seo';

export default function ProductPage({ product }) {
    const schema = generateProductSchema(product);
    
    return (
        <>
            <ProductStructuredData product={schema} />
            {/* Contenu de la page */}
        </>
    );
}
```

#### Schema complet

```tsx
<ProductStructuredData
    product={{
        name: 'Chaussure de sport',
        description: 'Chaussure légère et confortable',
        image: 'https://example.com/shoe.jpg',
        sku: 'SHOE-123',
        brand: 'Nike',
        price: 89.99,
        priceCurrency: 'EUR',
        availability: 'InStock',
        url: 'https://example.com/products/shoe-123',
        rating: {
            ratingValue: 4.5,
            reviewCount: 120,
        },
    }}
/>
```

### Breadcrumb Schema

```tsx
import { BreadcrumbStructuredData } from '@/components/seo';

<BreadcrumbStructuredData
    items={[
        { name: 'Chaussures', url: '/categories/chaussures' },
        { name: 'Sport', url: '/categories/chaussures/sport' },
        { name: 'Nike Air Max', url: '/products/nike-air-max' },
    ]}
/>
```

### Organization Schema

```tsx
import { OrganizationStructuredData } from '@/components/seo';

<OrganizationStructuredData
    organization={{
        name: 'E-Commerce SAS',
        url: 'https://example.com',
        logo: 'https://example.com/logo.png',
        description: 'Boutique en ligne de qualité',
        address: {
            streetAddress: '123 Rue du Commerce',
            addressLocality: 'Paris',
            postalCode: '75001',
            addressCountry: 'FR',
        },
        contactPoint: {
            telephone: '+33 1 23 45 67 89',
            contactType: 'Customer Service',
            email: 'contact@example.com',
        },
        sameAs: [
            'https://facebook.com/example',
            'https://twitter.com/example',
            'https://instagram.com/example',
        ],
    }}
/>
```

### WebSite Schema avec recherche

```tsx
import { WebSiteStructuredData } from '@/components/seo';

<WebSiteStructuredData
    website={{
        name: 'E-Commerce',
        url: 'https://example.com',
        description: 'Boutique en ligne',
        potentialAction: {
            target: 'https://example.com/search?q={search_term_string}',
            queryInput: 'required name=search_term_string',
        },
    }}
/>
```

### ItemList Schema

Pour les pages de catégories ou listes de produits :

```tsx
import { ItemListStructuredData } from '@/components/seo';

<ItemListStructuredData
    title="Chaussures de sport"
    items={products.map(product => ({
        name: product.name,
        url: `/products/${product.slug}`,
        image: product.image,
    }))}
/>
```

### Review Schema

```tsx
import { ReviewStructuredData } from '@/components/seo';

<ReviewStructuredData
    productName="Nike Air Max"
    reviews={[
        {
            author: 'Jean Dupont',
            rating: 5,
            reviewBody: 'Excellentes chaussures !',
            datePublished: '2024-01-15',
        },
    ]}
/>
```

### FAQ Schema

```tsx
import { FAQStructuredData } from '@/components/seo';

<FAQStructuredData
    questions={[
        {
            question: 'Quelle est la livraison ?',
            answer: 'Livraison gratuite dès 50€ d\'achat.',
        },
        {
            question: 'Puis-je retourner un produit ?',
            answer: 'Oui, retours gratuits sous 30 jours.',
        },
    ]}
/>
```

### Validation des données structurées

Testez vos données structurées avec :
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)

---

## ⚡ Optimisations de Performance

### Core Web Vitals

| Métrique | Cible | Implémentation |
|----------|-------|----------------|
| **LCP** | < 2.5s | Images optimisées, lazy loading, CDN |
| **FID** | < 100ms | Code splitting, prefetch stratégique |
| **CLS** | < 0.1 | Width/height sur images, skeletons |

### Techniques implémentées

#### 1. Code Splitting

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
    loading: () => <Skeleton />,
    ssr: false,
});
```

#### 2. Prefetching

```tsx
import Link from 'next/link';

<Link href="/products" prefetch={true}>
    Voir les produits
</Link>
```

#### 3. Compression

- Gzip/Brotli activé dans `next.config.js`
- Images en WebP/AVIF
- Minification automatique du JS/CSS

#### 4. Caching

```typescript
// Cache des images : 1 an
minimumCacheTTL: 31536000

// Headers de cache personnalisés
export const revalidate = 3600; // 1 heure
```

---

## 📈 Monitoring

### Outils recommandés

1. **Google PageSpeed Insights** - Performance globale
2. **Lighthouse** - Audit complet (Performance, SEO, Accessibilité)
3. **Google Search Console** - Indexation et erreurs
4. **WebPageTest** - Tests détaillés de performance

### Commandes utiles

```bash
# Analyser le bundle
npm run build
npm run analyze

# Tester localement
npm run build
npm run start

# Lighthouse CLI
lighthouse https://example.com --view
```

---

## 🎯 Checklist de déploiement

### Performance

- [ ] Toutes les images sont optimisées (WebP/AVIF)
- [ ] Lazy loading activé pour les images below the fold
- [ ] Priority sur les images above the fold
- [ ] Code splitting configuré
- [ ] Bundle size analysé (< 200KB initial)
- [ ] Compression activée (Gzip/Brotli)

### SEO

- [ ] Métadonnées uniques sur chaque page
- [ ] Sitemap.xml généré et soumis
- [ ] Robots.txt configuré
- [ ] Données structurées validées
- [ ] Open Graph configuré
- [ ] Twitter Cards configurées
- [ ] URL canoniques définies
- [ ] Alt text sur toutes les images

### Accessibilité

- [ ] Alt text descriptifs
- [ ] Contraste des couleurs suffisant
- [ ] Navigation au clavier
- [ ] ARIA labels où nécessaire

---

## 📚 Ressources

### Documentation officielle
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Schema.org](https://schema.org/)
- [Google Search Central](https://developers.google.com/search)

### Guides
- [Web.dev - Core Web Vitals](https://web.dev/vitals/)
- [MDN - Lazy Loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Lazy_loading)
- [Google - Structured Data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

---

## Changelog

### v1.0.0 - 2024-12
- ✅ OptimizedImage avec WebP/AVIF
- ✅ LazyLoad avec Intersection Observer
- ✅ Metadata API Next.js 14
- ✅ Données structurées Schema.org
- ✅ Sitemap & Robots.txt automatiques
- ✅ Documentation complète
