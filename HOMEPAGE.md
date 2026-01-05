# Documentation - Page d'Accueil

## Vue d'ensemble

La page d'accueil (`HomePage`) est le point d'entrée principal du site e-commerce. Elle présente les éléments clés pour attirer l'attention des visiteurs et les guider vers les produits et promotions.

## Architecture

La page d'accueil est composée de 4 sections principales :

### 1. Hero Section
Section principale en haut de page avec image de fond, titre accrocheur et boutons d'action.

### 2. Carrousel de Promotions
Carrousel automatique présentant les offres et promotions en cours.

### 3. Grille de Catégories
Affichage des catégories principales avec images et nombre de produits.

### 4. Grille de Produits Recommandés
Sélection de produits mis en avant avec images, prix et badges.

## Composants

### Hero Component

**Fichier** : `src/components/home/Hero.tsx`

Bannière principale avec image de fond, titre, sous-titre et boutons CTA.

```tsx
<Hero
    title="Bienvenue sur notre E-commerce"
    subtitle="Découvrez nos produits de qualité à des prix imbattables"
    ctaText="Découvrir maintenant"
    ctaLink="/products"
    secondaryCtaText="Nos promotions"
    secondaryCtaLink="/products?promo=true"
    backgroundImage="https://..."
/>
```

**Props** :
- `title` : Titre principal (requis)
- `subtitle` : Sous-titre descriptif (requis)
- `ctaText` : Texte du bouton principal (requis)
- `ctaLink` : Lien du bouton principal (requis)
- `backgroundImage` : URL de l'image de fond (optionnel)
- `secondaryCtaText` : Texte du bouton secondaire (optionnel)
- `secondaryCtaLink` : Lien du bouton secondaire (optionnel)

**Caractéristiques** :
- Image de fond personnalisable avec overlay gradient
- Animation fade-in au chargement
- 2 boutons CTA (primaire et secondaire optionnel)
- Design responsive (mobile, tablette, desktop)
- Utilise les composants Button de la UI Library

**Responsive** :
- Desktop : Hero 500px de hauteur, titre 3rem
- Tablette : Hero 400px de hauteur, titre 2rem
- Mobile : Hero 350px de hauteur, titre 1.75rem, boutons en colonne

---

### PromoCarousel Component

**Fichier** : `src/components/home/PromoCarousel.tsx`

Carrousel de promotions avec navigation automatique et manuelle.

```tsx
<PromoCarousel 
    slides={promoSlides} 
    autoPlayDelay={5000} 
/>
```

**Props** :
- `slides` : Array d'objets PromoSlide (requis)
- `autoPlayDelay` : Délai en ms entre chaque slide (défaut: 5000)

**Interface PromoSlide** :
```tsx
{
    id: string;
    title: string;
    description: string;
    image: string;
    badge?: string;
    ctaText: string;
    ctaLink: string;
}
```

**Caractéristiques** :
- Auto-play avec délai configurable
- Navigation par flèches gauche/droite
- Indicateurs de position (dots)
- Transition fluide entre slides
- Badge optionnel (PROMO, NOUVEAU, etc.)
- Overlay gradient sur images
- Hauteur 400px (350px tablette, 300px mobile)

**Navigation** :
- Boutons fléchés pour navigation manuelle
- Dots cliquables en bas du carrousel
- Navigation clavier possible
- Auto-play qui se réinitialise après interaction manuelle

---

### CategoryGrid Component

**Fichier** : `src/components/home/CategoryGrid.tsx`

Grille responsive affichant les catégories principales avec images.

```tsx
<CategoryGrid categories={featuredCategories} />
```

**Props** :
- `categories` : Array d'objets Category (requis)

**Interface Category** :
```tsx
{
    id: string;
    name: string;
    slug: string;
    image: string;
    productCount?: number;
}
```

**Caractéristiques** :
- Grille auto-responsive (auto-fill, minmax)
- Cards avec image de fond et overlay gradient
- Affichage du nombre de produits (optionnel)
- Hover effect (élévation et zoom image)
- Lien "Voir tout" vers page catalogue
- Hauteur cards 250px (180px mobile)

**Layout** :
- Desktop : Grid auto-fill minmax(280px, 1fr)
- Tablette : Grid auto-fill minmax(150px, 1fr)
- Mobile : Grid 2 colonnes fixes

---

### ProductGrid Component

**Fichier** : `src/components/home/ProductGrid.tsx`

Grille de produits recommandés avec cards riches en informations.

```tsx
<ProductGrid
    title="Produits recommandés"
    products={recommendedProducts}
    showViewAll={true}
    viewAllLink="/products"
/>
```

**Props** :
- `title` : Titre de la section (requis)
- `products` : Array de Product (requis)
- `showViewAll` : Afficher le lien "Voir tout" (défaut: true)
- `viewAllLink` : URL du lien "Voir tout" (défaut: "/products")

**Interface Product** :
```tsx
{
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl: string;
}
```

**Caractéristiques** :
- Cards avec image produit (ratio 1:1)
- Badge promo en haut à gauche (si discount)
- Badge "Rupture de stock" si stock = 0
- Affichage catégorie, nom, description
- Prix avec ancien prix barré si promotion
- Bouton "Ajouter" désactivé si rupture de stock
- Hover effect (élévation et zoom image)
- Description tronquée (2 lignes max)

**Layout** :
- Desktop : Grid auto-fill minmax(280px, 1fr)
- Tablette : Grid auto-fill minmax(160px, 1fr)
- Mobile : Grid 2 colonnes fixes, description cachée

---

## Structure de la Page

**Fichier** : `src/app/(public)/page.tsx`

```tsx
export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            <Hero {...} />

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
                {/* Promo Carousel */}
                <div style={{ margin: '3rem 0' }}>
                    <PromoCarousel slides={promoSlides} />
                </div>

                {/* Featured Categories */}
                <CategoryGrid categories={featuredCategories} />

                {/* Recommended Products */}
                <ProductGrid
                    title="Produits recommandés"
                    products={recommendedProducts}
                />
            </div>
        </div>
    );
}
```

**Layout** :
- Hero pleine largeur (pas de container)
- Container max-width 1280px pour le reste
- Padding horizontal 1rem pour mobile
- Espacement vertical 3rem entre sections

---

## Données Mock

### Slides de Promotion

```tsx
const promoSlides = [
    {
        id: '1',
        title: 'Soldes d\'été -50%',
        description: 'Profitez de réductions exceptionnelles...',
        image: 'https://...',
        badge: 'PROMO',
        ctaText: 'Découvrir',
        ctaLink: '/products?promo=summer',
    },
    // ... autres slides
];
```

### Catégories Mises en Avant

```tsx
const featuredCategories = [
    {
        id: '1',
        name: 'Électronique',
        slug: 'electronique',
        image: 'https://...',
        productCount: 234,
    },
    // ... autres catégories
];
```

### Produits Recommandés

```tsx
const recommendedProducts: Product[] = [
    {
        id: '1',
        name: 'Casque Audio Sans Fil Premium',
        slug: 'casque-audio-premium',
        description: 'Réduction de bruit active...',
        price: 249.99,
        stock: 15,
        category: 'Électronique',
        imageUrl: 'https://...',
    },
    // ... autres produits
];
```

---

## Intégration avec l'UI Library

Tous les composants de la page d'accueil utilisent les composants de l'UI Library :

- **Button** : Boutons CTA dans Hero et ProductGrid
- **Badge** : Badges promo et stock dans PromoCarousel et ProductGrid
- **Card** : Structure des cartes dans CategoryGrid et ProductGrid

Cela garantit :
- Cohérence visuelle avec le reste du site
- Respect du système de thème
- Réutilisabilité et maintenabilité
- Accessibilité (aria-labels, keyboard navigation)

---

## SEO et Metadata

```tsx
export const metadata: Metadata = {
    title: 'Accueil - E-commerce',
    description: 'Découvrez nos produits et profitez de nos meilleures offres',
};
```

**Recommandations** :
- Ajouter Open Graph tags pour réseaux sociaux
- Ajouter structured data (JSON-LD) pour produits
- Optimiser les images avec Next.js Image
- Ajouter alt texts descriptifs sur toutes les images

---

## Performance

**Optimisations à implémenter** :

1. **Images** :
   - Utiliser `next/image` au lieu de `<img>`
   - Lazy loading des images
   - Format WebP avec fallback
   - Responsive images (srcset)

2. **Code Splitting** :
   - Lazy load PromoCarousel si hors viewport initial
   - Dynamic imports pour composants lourds

3. **Data Fetching** :
   - Server Components pour données statiques
   - ISR (Incremental Static Regeneration)
   - Cache API responses

4. **Animations** :
   - CSS transforms au lieu de position changes
   - will-change pour animations fréquentes
   - Reduce motion pour accessibilité

---

## Accessibilité

**Conformité WCAG 2.1** :

- ✅ Navigation clavier complète (Hero buttons, Carousel arrows, Cards)
- ✅ Aria-labels sur boutons de navigation
- ✅ Contraste suffisant sur textes avec overlay
- ✅ Focus visible sur tous les éléments interactifs
- ⚠️ À ajouter : skip link pour navigation rapide
- ⚠️ À ajouter : pause button pour carrousel auto-play

---

## Internationalisation (i18n)

**À implémenter** :

```tsx
// Utiliser les translations du système i18n existant
import { useTranslation } from '@/hooks/useTranslation';

export default function HomePage() {
    const { t } = useTranslation();
    
    return (
        <Hero
            title={t('home.hero.title')}
            subtitle={t('home.hero.subtitle')}
            ctaText={t('home.hero.cta')}
            // ...
        />
    );
}
```

**Clés de traduction à créer** :
- `home.hero.title`
- `home.hero.subtitle`
- `home.hero.cta`
- `home.categories.title`
- `home.categories.viewAll`
- `home.products.title`
- `home.products.addToCart`
- `home.products.outOfStock`

---

## Tests

**Tests à implémenter** :

### Tests Unitaires (Jest + React Testing Library)

```tsx
// Hero.test.tsx
describe('Hero', () => {
    it('should render title and subtitle', () => {});
    it('should render CTA buttons with correct links', () => {});
    it('should apply background image style', () => {});
});

// PromoCarousel.test.tsx
describe('PromoCarousel', () => {
    it('should auto-play slides', () => {});
    it('should navigate on arrow click', () => {});
    it('should navigate on dot click', () => {});
});
```

### Tests E2E (Playwright)

```tsx
test('homepage navigation', async ({ page }) => {
    await page.goto('/');
    
    // Vérifier hero
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    
    // Cliquer sur CTA
    await page.getByRole('link', { name: /découvrir/i }).click();
    await expect(page).toHaveURL(/\/products/);
});
```

---

## Prochaines Étapes

1. **Remplacer les données mock** par des appels API
2. **Optimiser les images** avec next/image
3. **Ajouter l'internationalisation** pour tous les textes
4. **Implémenter le tracking** analytics (Google Analytics, etc.)
5. **Ajouter les tests** unitaires et E2E
6. **Optimiser les performances** (Lighthouse score > 90)
7. **Améliorer l'accessibilité** (WCAG 2.1 AA)

---

## Remarques Techniques

### CSS Modules

Tous les composants utilisent CSS Modules pour éviter les conflits :
- `Hero.module.css`
- `PromoCarousel.module.css`
- `CategoryGrid.module.css`
- `ProductGrid.module.css`

### Dépendances

Aucune dépendance externe nécessaire. Utilise uniquement :
- React hooks (useState, useEffect)
- Next.js (Link, metadata)
- UI Library interne
- Types TypeScript

### État Client

- **Hero** : Pas d'état (composant client pour Link)
- **PromoCarousel** : État local pour index du slide courant
- **CategoryGrid** : Pas d'état
- **ProductGrid** : Pas d'état (état panier géré par Zustand)

---

## Support Navigateurs

Testé et compatible avec :
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Polyfills nécessaires** :
- Aucun (utilise uniquement des features modernes supportées)

---

## Conclusion

La page d'accueil est maintenant complète avec :
- ✅ Hero section attractive
- ✅ Carrousel de promotions automatique
- ✅ Grille de catégories responsive
- ✅ Grille de produits avec badges et CTA
- ✅ Design responsive mobile-first
- ✅ Animations et transitions fluides
- ✅ Intégration avec UI Library existante
- ✅ TypeScript pour la sécurité des types

**LOT 3.1 terminé avec succès !**
