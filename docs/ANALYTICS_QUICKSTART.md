# Analytics Quick Start Guide

Guide de démarrage rapide pour intégrer le tracking analytics en 5 minutes.

## 1. Obtenir l'ID GA4 (2 min)

1. Aller sur [Google Analytics](https://analytics.google.com)
2. Créer une propriété GA4
3. Copier l'ID de mesure (format: `G-XXXXXXXXXX`)

## 2. Configuration (1 min)

Créer `.env.local` :

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=true
```

## 3. Intégration layout (2 min)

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
                    debug={process.env.NODE_ENV === 'development'}
                >
                    {children}
                    <CookieConsent />
                </AnalyticsProvider>
            </body>
        </html>
    );
}
```

```tsx
// app/[locale]/layout.tsx
'use client';

import { usePageTracking } from '@/hooks/usePageTracking';

export default function LocaleLayout({ children }) {
    usePageTracking(); // Tracking auto des pages
    return <>{children}</>;
}
```

## 4. C'est tout ! ✅

Le tracking est maintenant actif :
- ✅ Pages vues trackées automatiquement
- ✅ Bannière de cookies affichée
- ✅ GA4 configuré et prêt

## 5. Ajouter le tracking e-commerce (optionnel)

### Dans vos composants produit :

```tsx
import { EcommerceTracker } from '@/services/analytics';

// Vue produit
EcommerceTracker.trackProductView(product);

// Ajout au panier
EcommerceTracker.trackAddToCart(product, quantity);

// Achat
EcommerceTracker.trackPurchase({
    id: order.id,
    items: cartItems,
    total: order.total,
});
```

## 6. Vérifier que ça marche

### En développement :

1. Ouvrir la console navigateur
2. Voir les logs `[GA4]` pour chaque événement
3. Accepter les cookies dans la bannière
4. Naviguer sur le site
5. Voir les événements dans la console

### En production :

1. Ouvrir Google Analytics
2. Aller dans "Realtime" → "Overview"
3. Voir les utilisateurs en temps réel
4. Aller dans "Realtime" → "Events"
5. Voir tous les événements trackés

### DebugView GA4 :

1. Dans GA4, aller dans "Admin" → "DebugView"
2. Activer DebugView
3. Voir tous les événements en temps réel avec détails

## Événements trackés automatiquement

- ✅ `page_view` - Chaque page visitée
- ✅ Toutes les propriétés de page (title, path, referrer)

## Événements e-commerce disponibles

```tsx
import { EcommerceTracker } from '@/services/analytics';

EcommerceTracker.trackProductListView(products, 'Search Results');
EcommerceTracker.trackProductView(product);
EcommerceTracker.trackProductClick(product, 'Featured');
EcommerceTracker.trackAddToCart(product, quantity);
EcommerceTracker.trackRemoveFromCart(product, quantity);
EcommerceTracker.trackViewCart(cartItems);
EcommerceTracker.trackBeginCheckout(cartItems);
EcommerceTracker.trackAddShippingInfo(cartItems, 'Standard');
EcommerceTracker.trackAddPaymentInfo(cartItems, 'Card');
EcommerceTracker.trackPurchase(order);
EcommerceTracker.trackRefund(order);
```

## Événements de conversion disponibles

```tsx
import { ConversionTracker } from '@/services/analytics';

ConversionTracker.trackSignup('email');
ConversionTracker.trackLogin('email');
ConversionTracker.trackSearch(query, resultsCount);
ConversionTracker.trackNewsletterSignup('footer');
ConversionTracker.trackAddToWishlist(product);
ConversionTracker.trackReviewSubmit(productId, rating);
```

## Debugging

Si le tracking ne fonctionne pas :

1. ✅ Vérifier que l'ID GA4 est correct
2. ✅ Vérifier que le consentement est donné
3. ✅ Activer le mode debug
4. ✅ Regarder la console pour les logs `[GA4]`
5. ✅ Vérifier la section Network pour les requêtes `google-analytics.com`

## Ressources

- 📖 [Documentation complète](./ANALYTICS.md)
- 💡 [Exemples d'intégration](./ANALYTICS_EXAMPLES.md)
- 🔗 [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)

## Support

Questions ? Vérifier la [documentation complète](./ANALYTICS.md) qui contient :
- Guide détaillé de chaque événement
- Exemples de code complets
- Bonnes pratiques
- Troubleshooting
