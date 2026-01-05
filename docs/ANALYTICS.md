# Analytics & Tracking

Guide complet pour l'implémentation du tracking analytics dans le projet ecom2.

## Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Configuration](#configuration)
- [Tracking des pages](#tracking-des-pages)
- [Événements e-commerce](#événements-e-commerce)
- [Événements de conversion](#événements-de-conversion)
- [Gestion du consentement](#gestion-du-consentement)
- [Intégration dans l'application](#intégration-dans-lapplication)
- [Débogage](#débogage)
- [Bonnes pratiques](#bonnes-pratiques)

## Vue d'ensemble

Le système de tracking est conçu avec :

- **Google Analytics 4 (GA4)** : Provider analytics principal
- **Architecture modulaire** : Provider pattern pour faciliter l'ajout d'autres services
- **TypeScript** : Types stricts pour tous les événements
- **Gestion du consentement** : Conformité RGPD avec bannière de cookies
- **Tracking e-commerce** : Événements GA4 Enhanced Ecommerce
- **Queue d'événements** : Les événements sont mis en queue si le consentement n'est pas donné

## Configuration

### 1. Obtenir un ID de mesure GA4

1. Créer une propriété GA4 dans Google Analytics
2. Obtenir l'ID de mesure (format: `G-XXXXXXXXXX`)

### 2. Variables d'environnement

```env
# .env.local
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=false
```

### 3. Intégrer le provider

Dans votre layout racine :

```tsx
// app/layout.tsx
import { AnalyticsProvider } from '@/contexts/AnalyticsContext';
import { CookieConsent } from '@/components/analytics';

export default function RootLayout({ children }) {
    return (
        <html>
            <body>
                <AnalyticsProvider
                    measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!}
                    debug={process.env.NEXT_PUBLIC_GA_DEBUG === 'true'}
                >
                    {children}
                    <CookieConsent />
                </AnalyticsProvider>
            </body>
        </html>
    );
}
```

## Tracking des pages

### Tracking automatique

Utilisez le hook `usePageTracking` dans votre layout :

```tsx
// app/layout.tsx
'use client';

import { usePageTracking } from '@/hooks/usePageTracking';

export default function Layout({ children }) {
    usePageTracking(); // Tracker automatiquement chaque changement de page

    return <>{children}</>;
}
```

### Tracking manuel

```typescript
import { analyticsService } from '@/services/analytics';

analyticsService.trackPageView({
    page_title: 'Page d\'accueil',
    page_location: window.location.href,
    page_path: '/fr',
    page_referrer: document.referrer,
});
```

## Événements e-commerce

Le module `EcommerceTracker` simplifie le tracking des événements e-commerce.

### Vue de liste de produits

```typescript
import { EcommerceTracker } from '@/services/analytics';

// Sur la page de liste de produits
EcommerceTracker.trackProductListView(
    products,
    'Search Results',
    'search-results'
);
```

### Vue de produit

```typescript
// Sur la page de détail produit
EcommerceTracker.trackProductView(product);
```

### Clic sur un produit

```typescript
// Quand l'utilisateur clique sur un produit dans une liste
EcommerceTracker.trackProductClick(
    product,
    'Featured Products',
    'homepage-featured',
    index
);
```

### Ajout au panier

```typescript
// Quand l'utilisateur ajoute un produit au panier
EcommerceTracker.trackAddToCart(product, quantity);
```

### Suppression du panier

```typescript
// Quand l'utilisateur supprime un produit du panier
EcommerceTracker.trackRemoveFromCart(product, quantity);
```

### Vue du panier

```typescript
// Sur la page panier
const cartItems = [
    { product: { id: '1', name: 'Product 1', price: 99 }, quantity: 2 },
    { product: { id: '2', name: 'Product 2', price: 49 }, quantity: 1 },
];

EcommerceTracker.trackViewCart(cartItems);
```

### Début du checkout

```typescript
// Quand l'utilisateur commence le checkout
EcommerceTracker.trackBeginCheckout(cartItems, 'PROMO10');
```

### Informations de livraison

```typescript
// Quand l'utilisateur ajoute ses informations de livraison
EcommerceTracker.trackAddShippingInfo(cartItems, 'Standard');
```

### Informations de paiement

```typescript
// Quand l'utilisateur sélectionne un moyen de paiement
EcommerceTracker.trackAddPaymentInfo(cartItems, 'Credit Card');
```

### Achat

```typescript
// Après confirmation de la commande
EcommerceTracker.trackPurchase({
    id: 'ORDER-12345',
    items: cartItems,
    total: 297.50,
    tax: 47.50,
    shipping: 5.00,
    coupon: 'PROMO10',
});
```

### Remboursement

```typescript
// Lors d'un remboursement
EcommerceTracker.trackRefund({
    id: 'ORDER-12345',
    total: 297.50,
    items: cartItems, // Optionnel : pour remboursement partiel
});
```

## Événements de conversion

Le module `ConversionTracker` gère les événements de conversion non e-commerce.

### Inscription

```typescript
import { ConversionTracker } from '@/services/analytics';

// Après une inscription réussie
ConversionTracker.trackSignup('email'); // ou 'google', 'facebook'
```

### Connexion

```typescript
// Après une connexion réussie
ConversionTracker.trackLogin('email');
```

### Recherche

```typescript
// Quand l'utilisateur effectue une recherche
ConversionTracker.trackSearch('laptop', 42); // 42 résultats
```

### Sélection de contenu

```typescript
// Quand l'utilisateur sélectionne un contenu
ConversionTracker.trackSelectContent('category', 'electronics');
```

### Partage

```typescript
// Quand l'utilisateur partage du contenu
ConversionTracker.trackShare('facebook', 'product', 'product-123');
```

### Newsletter

```typescript
// Inscription à la newsletter
ConversionTracker.trackNewsletterSignup('footer');
```

### Wishlist

```typescript
// Ajout à la liste de souhaits
ConversionTracker.trackAddToWishlist(product);
```

### Avis

```typescript
// Soumission d'un avis
ConversionTracker.trackReviewSubmit('product-123', 5);
```

### Événement personnalisé

```typescript
// Pour tout autre événement de conversion
ConversionTracker.trackCustomConversion('video_watched', {
    video_id: 'demo-video',
    duration: 120,
    completion_rate: 0.75,
});
```

## Gestion du consentement

### Bannière de cookies

Le composant `CookieConsent` affiche automatiquement la bannière :

```tsx
import { CookieConsent } from '@/components/analytics';

<CookieConsent />
```

### Hook de consentement

```typescript
import { useAnalytics } from '@/contexts/AnalyticsContext';

function MyComponent() {
    const { consent, updateConsent, hasConsent } = useAnalytics();

    // Vérifier si le consentement est donné
    if (hasConsent) {
        // Charger des scripts tiers
    }

    // Mettre à jour le consentement
    const handleAccept = () => {
        updateConsent({
            analytics: true,
            marketing: true,
            preferences: true,
            timestamp: Date.now(),
        });
    };
}
```

### Mise à jour programmatique

```typescript
import { analyticsService } from '@/services/analytics';

analyticsService.updateConsent({
    analytics: true,
    marketing: false,
    preferences: true,
    timestamp: Date.now(),
});
```

## Intégration dans l'application

### Dans un composant produit

```tsx
'use client';

import { EcommerceTracker } from '@/services/analytics';

export function ProductCard({ product, index, listName }) {
    const handleClick = () => {
        EcommerceTracker.trackProductClick(
            product,
            listName,
            undefined,
            index
        );
    };

    const handleAddToCart = () => {
        EcommerceTracker.trackAddToCart(product, 1);
    };

    return (
        <div onClick={handleClick}>
            <h3>{product.name}</h3>
            <button onClick={handleAddToCart}>Ajouter au panier</button>
        </div>
    );
}
```

### Dans un store Zustand

```typescript
import { create } from 'zustand';
import { EcommerceTracker } from '@/services/analytics';

export const useCartStore = create((set, get) => ({
    items: [],
    
    addItem: (product, quantity) => {
        set((state) => ({
            items: [...state.items, { product, quantity }],
        }));
        
        // Tracker l'ajout au panier
        EcommerceTracker.trackAddToCart(product, quantity);
    },
    
    removeItem: (productId) => {
        const item = get().items.find(i => i.product.id === productId);
        if (item) {
            EcommerceTracker.trackRemoveFromCart(item.product, item.quantity);
        }
        
        set((state) => ({
            items: state.items.filter(i => i.product.id !== productId),
        }));
    },
}));
```

### Dans une page de checkout

```tsx
'use client';

import { useState } from 'react';
import { EcommerceTracker } from '@/services/analytics';
import { useCartStore } from '@/store/cart.store';

export function CheckoutPage() {
    const cartItems = useCartStore((state) => state.items);
    const [step, setStep] = useState(1);

    // Tracker le début du checkout
    useEffect(() => {
        EcommerceTracker.trackBeginCheckout(cartItems);
    }, []);

    const handleShippingSubmit = (shippingInfo) => {
        EcommerceTracker.trackAddShippingInfo(
            cartItems,
            shippingInfo.method
        );
        setStep(2);
    };

    const handlePaymentSubmit = (paymentInfo) => {
        EcommerceTracker.trackAddPaymentInfo(
            cartItems,
            paymentInfo.type
        );
        setStep(3);
    };

    const handlePurchase = async (order) => {
        // Après confirmation du paiement
        EcommerceTracker.trackPurchase({
            id: order.id,
            items: cartItems,
            total: order.total,
            tax: order.tax,
            shipping: order.shipping,
        });
    };

    return (
        <div>
            {/* Formulaire de checkout */}
        </div>
    );
}
```

## Débogage

### Mode debug

Activer le mode debug dans la configuration :

```typescript
<AnalyticsProvider
    measurementId="G-XXXXXXXXXX"
    debug={true}
>
```

Cela affichera tous les événements dans la console :

```
[GA4] Initialized with ID: G-XXXXXXXXXX
[GA4] Page view: { page_path: "/fr/products" }
[GA4] Ecommerce event: add_to_cart { ... }
```

### Vérifier le statut

```typescript
import { analyticsService } from '@/services/analytics';

const status = analyticsService.getStatus();
console.log(status);
// {
//   isInitialized: true,
//   hasConsent: true,
//   queueLength: 0
// }
```

### Google Analytics DebugView

1. Activer le mode debug dans GA4
2. Ouvrir DebugView dans Google Analytics
3. Les événements apparaissent en temps réel

### Extension Chrome

Installer l'extension **Google Analytics Debugger** pour voir tous les événements dans la console.

## Bonnes pratiques

### 1. Tracker au bon moment

```typescript
// ✅ Bon : Après l'action réussie
const handleAddToCart = async () => {
    try {
        await addToCart(product);
        EcommerceTracker.trackAddToCart(product, quantity);
    } catch (error) {
        // Ne pas tracker si l'action échoue
    }
};

// ❌ Mauvais : Avant de savoir si l'action réussit
const handleAddToCart = async () => {
    EcommerceTracker.trackAddToCart(product, quantity);
    await addToCart(product);
};
```

### 2. Utiliser les bons formats

```typescript
// ✅ Bon : Informations complètes
EcommerceTracker.trackProductView({
    id: 'laptop-123',
    name: 'Laptop Pro 15"',
    brand: 'TechBrand',
    category: 'Electronics',
    price: 1299.99,
});

// ❌ Mauvais : Informations manquantes
EcommerceTracker.trackProductView({
    id: '123',
    name: 'Product',
});
```

### 3. Respecter le consentement

```typescript
// ✅ Bon : Vérifier le consentement
import { useAnalytics } from '@/contexts/AnalyticsContext';

function Component() {
    const { hasConsent } = useAnalytics();
    
    if (hasConsent) {
        // Charger des scripts marketing tiers
    }
}

// ❌ Mauvais : Ignorer le consentement
// Charger des scripts sans vérification
```

### 4. Ne pas tracker d'informations sensibles

```typescript
// ✅ Bon : Pas d'informations personnelles
ConversionTracker.trackSignup('email');

// ❌ Mauvais : Informations sensibles
ConversionTracker.trackSignup('john.doe@example.com');
```

### 5. Utiliser des noms d'événements cohérents

```typescript
// ✅ Bon : Noms standardisés GA4
analyticsService.trackEvent('add_to_cart', { ... });

// ❌ Mauvais : Noms custom
analyticsService.trackEvent('cart_add', { ... });
```

### 6. Tester en développement

```typescript
// Utiliser le mode debug en dev
const isDev = process.env.NODE_ENV === 'development';

<AnalyticsProvider
    measurementId={GA_ID}
    debug={isDev}
>
```

## Types disponibles

### Produit analytics

```typescript
interface AnalyticsProduct {
    item_id: string;
    item_name: string;
    item_brand?: string;
    item_category?: string;
    price: number;
    quantity?: number;
    currency?: string;
    discount?: number;
    coupon?: string;
    index?: number;
}
```

### Événements e-commerce

Tous les événements GA4 Enhanced Ecommerce sont typés :

- `view_item_list`
- `view_item`
- `select_item`
- `add_to_cart`
- `remove_from_cart`
- `view_cart`
- `begin_checkout`
- `add_shipping_info`
- `add_payment_info`
- `purchase`
- `refund`

### Événements de conversion

- `sign_up`
- `login`
- `search`
- `select_content`
- `share`
- `newsletter_signup`
- `add_to_wishlist`
- `review_submit`

## Ressources

- [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)
- [GA4 Enhanced Ecommerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)
- [RGPD et cookies](https://www.cnil.fr/fr/cookies-et-autres-traceurs)
- [Consent Mode v2](https://developers.google.com/tag-platform/security/guides/consent)

## Support

Pour toute question ou problème :

1. Vérifier que GA4 est correctement configuré
2. Activer le mode debug
3. Vérifier la console et DebugView
4. S'assurer que le consentement est donné
5. Vérifier que les événements sont bien formatés
