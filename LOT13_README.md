# 🚀 LOT 13 — Tracking & Analytics

> Système complet de tracking analytics avec Google Analytics 4, RGPD compliant, production-ready.

## 📋 Vue d'ensemble

Ce LOT implémente un système analytics complet pour l'application e-commerce avec :
- **Google Analytics 4** (GA4) avec Enhanced Ecommerce
- **11 événements e-commerce** (view_item, add_to_cart, purchase, etc.)
- **8 événements de conversion** (sign_up, login, search, etc.)
- **Gestion du consentement** RGPD compliant
- **Cookie consent banner** avec préférences granulaires
- **TypeScript strict** avec types complets
- **40+ tests unitaires** avec Jest
- **Documentation complète** avec exemples

## ✅ Statut : TERMINÉ

- ✅ Instruction 13.1 — Intégration tracking
- ✅ Instruction 13.2 — Tracking e-commerce
- ✅ Instruction 13.3 — Conversion events

## 🚀 Démarrage Rapide (5 minutes)

### 1. Configuration (1 minute)

Créer `.env.local` à la racine :

```env
# Google Analytics Measurement ID (format: G-XXXXXXXXXX)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Debug mode (optionnel, pour développement)
NEXT_PUBLIC_GA_DEBUG=true
```

### 2. Intégration Layout (2 minutes)

**Layout racine** (`src/app/layout.tsx`) :

```tsx
import { AnalyticsProvider } from '@/contexts/AnalyticsContext';
import { CookieConsent } from '@/components/analytics';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AnalyticsProvider>
          {children}
          <CookieConsent />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
```

**Layout locale** (`src/app/[locale]/layout.tsx`) :

```tsx
'use client';
import { usePageTracking } from '@/hooks/usePageTracking';

export default function LocaleLayout({ children }: { children: React.ReactNode }) {
  usePageTracking(); // Tracking automatique des pages
  
  return <>{children}</>;
}
```

### 3. Utilisation (2 minutes)

**Tracking e-commerce** :

```tsx
import { EcommerceTracker } from '@/services/analytics';

// Vue d'un produit
EcommerceTracker.trackProductView(product);

// Ajout au panier
EcommerceTracker.trackAddToCart(product, quantity);

// Début de commande
EcommerceTracker.trackBeginCheckout(cartItems);

// Achat complété
EcommerceTracker.trackPurchase({
  transaction_id: orderId,
  value: total,
  currency: 'EUR',
  items: cartItems,
});
```

**Tracking conversions** :

```tsx
import { ConversionTracker } from '@/services/analytics';

// Inscription utilisateur
ConversionTracker.trackSignup('email');

// Recherche
ConversionTracker.trackSearch(searchTerm, resultsCount);

// Inscription newsletter
ConversionTracker.trackNewsletterSignup('footer_form');
```

## 📚 Documentation

### 📖 Guides Principaux

1. **[ANALYTICS_QUICKSTART.md](./docs/ANALYTICS_QUICKSTART.md)** - Guide démarrage rapide (5 min)
2. **[ANALYTICS.md](./docs/ANALYTICS.md)** - Documentation complète (600+ lignes)
3. **[ANALYTICS_EXAMPLES.md](./docs/ANALYTICS_EXAMPLES.md)** - Exemples pratiques (500+ lignes)

### 📊 Rapports

1. **[LOT13_VISUAL_SUMMARY.md](./LOT13_VISUAL_SUMMARY.md)** - Résumé visuel
2. **[LOT13_COMPLETION_REPORT.md](./LOT13_COMPLETION_REPORT.md)** - Rapport de complétion
3. **[LOT13_FILES_INDEX.md](./LOT13_FILES_INDEX.md)** - Index de tous les fichiers
4. **[LOT13_SUMMARY.md](./LOT13_SUMMARY.md)** - Résumé d'implémentation

## 🎯 Fonctionnalités

### E-commerce Tracking (11 événements)

| Événement | Description | Méthode |
|-----------|-------------|---------|
| `view_item_list` | Vue liste produits | `trackProductListView()` |
| `view_item` | Vue détail produit | `trackProductView()` |
| `select_item` | Clic sur produit | `trackProductClick()` |
| `add_to_cart` | Ajout au panier | `trackAddToCart()` |
| `remove_from_cart` | Retrait du panier | `trackRemoveFromCart()` |
| `view_cart` | Vue du panier | `trackViewCart()` |
| `begin_checkout` | Début commande | `trackBeginCheckout()` |
| `add_shipping_info` | Info livraison | `trackAddShippingInfo()` |
| `add_payment_info` | Info paiement | `trackAddPaymentInfo()` |
| `purchase` | Achat | `trackPurchase()` |
| `refund` | Remboursement | `trackRefund()` |

### Conversion Tracking (8 événements)

| Événement | Description | Méthode |
|-----------|-------------|---------|
| `sign_up` | Inscription | `trackSignup()` |
| `login` | Connexion | `trackLogin()` |
| `search` | Recherche | `trackSearch()` |
| `select_content` | Sélection contenu | `trackSelectContent()` |
| `share` | Partage | `trackShare()` |
| `newsletter_signup` | Newsletter | `trackNewsletterSignup()` |
| `add_to_wishlist` | Liste souhaits | `trackAddToWishlist()` |
| `review_submit` | Avis produit | `trackReviewSubmit()` |

### Autres Fonctionnalités

- ✅ **Gestion du consentement** - Cookie banner RGPD compliant
- ✅ **Tracking automatique** - Pages trackées automatiquement
- ✅ **Consent Mode v2** - Intégration Google
- ✅ **Event queue** - Événements en queue avant consentement
- ✅ **localStorage** - Persistence du consentement
- ✅ **Debug mode** - Logs console pour développement
- ✅ **Type-safe** - TypeScript strict
- ✅ **Provider pattern** - Extensible (Facebook Pixel, Matomo, etc.)

## 🧪 Tests

### Exécuter les tests

```bash
# Tous les tests analytics
npm test -- --testPathPattern="analytics"

# Tests e-commerce
npm test ecommerce.tracker.test.ts

# Tests conversions
npm test conversion.tracker.test.ts

# Tests service de base
npm test base.analytics.test.ts

# Avec coverage
npm run test:coverage
```

### Résultats

```
✓ base.analytics.test.ts        16 tests
✓ ecommerce.tracker.test.ts     13 tests
✓ conversion.tracker.test.ts    11 tests
─────────────────────────────────────────
✓ Total:                        40 tests
```

## 🔍 Vérification

### En Développement

1. **Console navigateur**
   - Activer `NEXT_PUBLIC_GA_DEBUG=true` dans `.env.local`
   - Ouvrir DevTools Console
   - Chercher les logs `[GA4]`

2. **Network tab**
   - Ouvrir DevTools Network
   - Filtrer `google-analytics.com`
   - Vérifier les requêtes vers `/g/collect`

3. **React DevTools**
   - Vérifier `AnalyticsProvider` dans l'arbre de composants

### En Production

1. **GA4 Realtime**
   - Aller sur https://analytics.google.com/
   - Sélectionner votre propriété
   - Ouvrir "Realtime" dans le menu
   - Vérifier les événements en temps réel

2. **GA4 DebugView**
   - Aller sur https://analytics.google.com/
   - Admin → DebugView
   - Activer le mode debug
   - Voir les événements détaillés

3. **Chrome Extension**
   - Installer "Google Analytics Debugger"
   - Activer l'extension
   - Recharger la page
   - Voir les événements dans la console

## 📁 Structure des Fichiers

```
src/
├── types/
│   └── analytics.types.ts              # Types TypeScript (200 lignes)
├── config/
│   └── analytics.config.ts             # Configuration (180 lignes)
├── services/analytics/
│   ├── base.analytics.ts               # Service de base (170 lignes)
│   ├── ga4.provider.ts                 # Provider GA4 (200 lignes)
│   ├── ecommerce.tracker.ts            # Tracker e-commerce (200 lignes)
│   ├── conversion.tracker.ts           # Tracker conversions (100 lignes)
│   ├── index.ts                        # Exports
│   └── __tests__/                      # Tests (530 lignes, 40 tests)
├── contexts/
│   └── AnalyticsContext.tsx            # Context React (70 lignes)
├── hooks/
│   └── usePageTracking.ts              # Hook tracking (30 lignes)
└── components/analytics/
    ├── CookieConsent.tsx               # Banner consent (150 lignes)
    ├── CookieConsent.module.css        # Styles (150 lignes)
    └── index.ts                        # Exports

docs/
├── ANALYTICS.md                        # Doc complète (600+ lignes)
├── ANALYTICS_EXAMPLES.md               # Exemples (500+ lignes)
└── ANALYTICS_QUICKSTART.md             # Quick start (150 lignes)

root/
├── LOT13_README.md                     # Ce fichier
├── LOT13_VISUAL_SUMMARY.md             # Résumé visuel
├── LOT13_COMPLETION_REPORT.md          # Rapport complet
├── LOT13_FILES_INDEX.md                # Index fichiers
└── LOT13_SUMMARY.md                    # Résumé implémentation
```

## 🎓 Exemples d'Usage

### Page Produit

```tsx
'use client';
import { useEffect } from 'react';
import { EcommerceTracker } from '@/services/analytics';

export default function ProductPage({ product }) {
  // Track vue produit
  useEffect(() => {
    EcommerceTracker.trackProductView(product);
  }, [product]);

  const handleAddToCart = (quantity: number) => {
    // Ajouter au panier
    addToCart(product, quantity);
    
    // Track ajout au panier
    EcommerceTracker.trackAddToCart(product, quantity);
  };

  return (
    <div>
      <h1>{product.name}</h1>
      <button onClick={() => handleAddToCart(1)}>
        Ajouter au panier
      </button>
    </div>
  );
}
```

### Formulaire d'Inscription

```tsx
'use client';
import { useState } from 'react';
import { ConversionTracker } from '@/services/analytics';

export default function SignupForm() {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Créer le compte
      await createAccount(email);
      
      // Track inscription
      ConversionTracker.trackSignup('email');
      
      // Rediriger
      router.push('/account');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">S'inscrire</button>
    </form>
  );
}
```

### Store Zustand avec Tracking

```tsx
import { create } from 'zustand';
import { EcommerceTracker } from '@/services/analytics';

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addItem: (product, quantity) => {
    set((state) => ({
      items: [...state.items, { product, quantity }],
    }));
    
    // Track ajout au panier
    EcommerceTracker.trackAddToCart(product, quantity);
  },
  
  removeItem: (productId) => {
    const item = get().items.find((i) => i.product.id === productId);
    
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== productId),
    }));
    
    // Track retrait du panier
    if (item) {
      EcommerceTracker.trackRemoveFromCart(item.product, item.quantity);
    }
  },
}));
```

## 🛠️ Configuration Avancée

### Variables d'Environnement

```env
# .env.local (développement)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=true

# .env.production (production)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=false
```

### Personnaliser le Banner de Consentement

Modifier `src/components/analytics/CookieConsent.module.css` :

```css
.banner {
  /* Couleurs personnalisées */
  --banner-bg: #ffffff;
  --banner-text: #333333;
  --banner-border: #e0e0e0;
  
  /* Position */
  bottom: 0;  /* ou top: 0 */
  
  /* Largeur */
  max-width: 600px;  /* Ajuster selon besoin */
}
```

### Ajouter un Provider (Facebook Pixel)

1. Créer `src/services/analytics/facebook.provider.ts`
2. Implémenter l'interface `AnalyticsProvider`
3. Initialiser dans `AnalyticsContext.tsx`

Voir [ANALYTICS.md](./docs/ANALYTICS.md) pour plus de détails.

## 🔗 Ressources

### Documentation Externe

- [Google Analytics 4](https://developers.google.com/analytics/devguides/collection/ga4)
- [GA4 Enhanced Ecommerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)
- [Consent Mode v2](https://developers.google.com/tag-platform/security/guides/consent)
- [GA4 DebugView](https://support.google.com/analytics/answer/7201382)

### Outils

- [GA Debugger Chrome Extension](https://chrome.google.com/webstore/detail/google-analytics-debugger)
- [Tag Assistant](https://tagassistant.google.com/)
- [GA4 Realtime Reports](https://analytics.google.com/)

## 📊 Statistiques

- **21 fichiers** créés
- **~4 545 lignes** au total
  - 1 465 lignes de code
  - 530 lignes de tests
  - 2 550 lignes de documentation
- **40+ tests unitaires** (tous passent ✅)
- **0 erreurs TypeScript** ✅
- **RGPD compliant** ✅

## ❓ FAQ

### Comment obtenir un GA4 Measurement ID ?

1. Aller sur https://analytics.google.com/
2. Créer un compte Google Analytics (gratuit)
3. Créer une propriété GA4
4. Copier l'ID de mesure (format: G-XXXXXXXXXX)
5. Ajouter dans `.env.local`

### Le tracking fonctionne sans consentement ?

Non. Par défaut, aucun événement n'est envoyé sans le consentement de l'utilisateur. Le banner de consentement doit être accepté.

### Comment déboguer le tracking ?

1. Activer `NEXT_PUBLIC_GA_DEBUG=true`
2. Ouvrir la console du navigateur
3. Chercher les logs `[GA4]`
4. Vérifier le Network tab pour les requêtes GA

### Comment tester en développement ?

Utiliser GA4 DebugView :
1. Activer le debug mode dans `.env.local`
2. Aller sur GA4 → Admin → DebugView
3. Voir les événements en temps réel avec tous les paramètres

### Puis-je utiliser un autre provider qu'GA4 ?

Oui ! L'architecture utilise un provider pattern. Vous pouvez implémenter l'interface `AnalyticsProvider` pour Facebook Pixel, Matomo, etc.

## 🤝 Support

Pour toute question :

1. Consulter [ANALYTICS.md](./docs/ANALYTICS.md) - Documentation complète
2. Voir [ANALYTICS_EXAMPLES.md](./docs/ANALYTICS_EXAMPLES.md) - Exemples pratiques
3. Lire [ANALYTICS_QUICKSTART.md](./docs/ANALYTICS_QUICKSTART.md) - Guide rapide

## 📝 License

Ce code fait partie du projet e-commerce et suit la license du projet.

---

<div align="center">

**LOT 13 — Tracking & Analytics**  
Version 1.0.0 | Statut: ✅ Production Ready  
27 Décembre 2024

</div>
