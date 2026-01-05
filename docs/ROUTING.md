# Système de Routing - Documentation

## 📋 Vue d'ensemble

L'application utilise le **Next.js 14 App Router** avec une architecture organisée en groupes de routes. Le système inclut l'internationalisation (i18n), la protection des routes, et une gestion complète des erreurs.

## 🗂️ Structure des routes

```
src/app/
├── (public)/                    # Routes publiques (group route)
│   ├── layout.tsx              # Layout commun avec Header/Footer
│   ├── page.tsx                # / - Page d'accueil
│   ├── products/
│   │   ├── page.tsx            # /products - Liste des produits
│   │   └── [slug]/
│   │       └── page.tsx        # /products/[slug] - Détail produit
│   ├── cart/
│   │   └── page.tsx            # /cart - Panier
│   └── checkout/
│       └── page.tsx            # /checkout - Finalisation commande
│
├── (account)/                   # Routes protégées (group route)
│   └── account/
│       ├── layout.tsx          # Layout avec sidebar navigation
│       ├── profile/
│       │   └── page.tsx        # /account/profile - Profil
│       ├── orders/
│       │   ├── page.tsx        # /account/orders - Liste commandes
│       │   └── [id]/
│       │       └── page.tsx    # /account/orders/[id] - Détail
│       ├── addresses/
│       │   └── page.tsx        # /account/addresses - Adresses
│       ├── wishlist/
│       │   └── page.tsx        # /account/wishlist - Favoris
│       └── settings/
│           └── page.tsx        # /account/settings - Paramètres
│
├── (auth)/                      # Routes d'authentification (group route)
│   ├── login/
│   │   └── page.tsx            # /login - Connexion
│   └── register/
│       └── page.tsx            # /register - Inscription
│
├── theme-example/               # Page de démo du theming
│   └── page.tsx
│
├── layout.tsx                   # Layout racine avec ThemeProvider
├── not-found.tsx               # Page 404 personnalisée
├── error.tsx                   # Page d'erreur 500
├── global-error.tsx            # Erreur globale (fallback)
└── loading.tsx                 # État de chargement global
```

## 📍 Liste complète des routes

### Routes publiques

| Route | Fichier | Description | Paramètres |
|-------|---------|-------------|------------|
| `/` | `(public)/page.tsx` | Page d'accueil | - |
| `/products` | `(public)/products/page.tsx` | Liste des produits | `?category`, `?search`, `?sort` |
| `/products/[slug]` | `(public)/products/[slug]/page.tsx` | Détail d'un produit | `slug` (param) |
| `/cart` | `(public)/cart/page.tsx` | Panier d'achats | - |
| `/checkout` | `(public)/checkout/page.tsx` | Finalisation commande | - |

### Routes d'authentification

| Route | Fichier | Description | Paramètres |
|-------|---------|-------------|------------|
| `/login` | `(auth)/login/page.tsx` | Connexion | `?from` (redirect après login) |
| `/register` | `(auth)/register/page.tsx` | Inscription | - |

### Routes protégées (espace client)

| Route | Fichier | Description | Authentification |
|-------|---------|-------------|------------------|
| `/account/profile` | `(account)/account/profile/page.tsx` | Profil utilisateur | ✅ Requise |
| `/account/orders` | `(account)/account/orders/page.tsx` | Liste des commandes | ✅ Requise |
| `/account/orders/[id]` | `(account)/account/orders/[id]/page.tsx` | Détail d'une commande | ✅ Requise |
| `/account/addresses` | `(account)/account/addresses/page.tsx` | Gestion des adresses | ✅ Requise |
| `/account/wishlist` | `(account)/account/wishlist/page.tsx` | Produits favoris | ✅ Requise |
| `/account/settings` | `(account)/account/settings/page.tsx` | Paramètres du compte | ✅ Requise |

### Routes spéciales

| Route | Fichier | Description |
|-------|---------|-------------|
| `/theme-example` | `theme-example/page.tsx` | Démonstration du theming |
| `*` (404) | `not-found.tsx` | Page non trouvée |
| Erreur | `error.tsx` | Erreur serveur (500) |
| Erreur critique | `global-error.tsx` | Erreur globale |

## 🌐 Internationalisation (i18n)

### Locales supportées

- 🇫🇷 **Français** (fr) - Langue par défaut
- 🇬🇧 **Anglais** (en)
- 🇪🇸 **Espagnol** (es)
- 🇩🇪 **Allemand** (de)

### Structure avec i18n

```
/fr/products          → Version française
/en/products          → Version anglaise
/es/products          → Version espagnole
/de/products          → Version allemande
```

### Configuration

```typescript
// src/config/i18n.config.ts
export const i18n = {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'es', 'de'],
};
```

### Dictionnaires de traduction

Les traductions sont stockées dans `src/locales/`:
- `fr.json` - Français
- `en.json` - Anglais
- `es.json` - Espagnol
- `de.json` - Allemand

### Utilisation dans les composants

```typescript
import { getDictionary } from '@/lib/i18n';

export default async function Page({ params: { lang } }) {
    const dict = await getDictionary(lang);
    
    return <h1>{dict.common.home}</h1>;
}
```

## 🔒 Protection des routes

### Middleware

Le fichier `src/middleware.ts` gère :
1. **Détection de la locale** et redirection
2. **Protection des routes** nécessitant une authentification
3. **Redirections** pour les utilisateurs déjà connectés

### Routes protégées

Toutes les routes sous `/account/*` nécessitent une authentification :

```typescript
const protectedRoutes = ['/account'];
```

Si l'utilisateur n'est pas authentifié, il est redirigé vers `/login?from=/account/profile`.

### Redirections automatiques

- Utilisateur **non connecté** accédant à `/account/*` → Redirigé vers `/login`
- Utilisateur **connecté** accédant à `/login` ou `/register` → Redirigé vers `/account/profile`

## 🎯 Groupes de routes (Route Groups)

Les groupes de routes permettent d'organiser le code sans affecter l'URL :

### `(public)` - Routes publiques
- Layout commun avec Header et Footer
- Accessible sans authentification

### `(account)` - Espace client
- Layout avec sidebar de navigation
- Toutes les routes nécessitent une authentification
- Partagent le même layout

### `(auth)` - Authentification
- Pages de login et register
- Layout minimal (pas de header/footer)

## 🔄 Redirections et Navigation

### Helper de génération d'URL

```typescript
import { generatePath } from '@/config/routes.config';

// Générer une URL avec paramètres
const url = generatePath('productDetail', { slug: 'laptop' });
// Résultat: /products/laptop

// Avec query parameters
const url = generatePath('products', {}, { category: 'electronics' });
// Résultat: /products?category=electronics
```

### Navigation programmatique

```typescript
'use client';

import { useRouter } from 'next/navigation';

export function MyComponent() {
    const router = useRouter();
    
    const goToProduct = (slug: string) => {
        router.push(`/products/${slug}`);
    };
    
    return <button onClick={() => goToProduct('laptop')}>Voir</button>;
}
```

### Liens avec Next.js Link

```typescript
import Link from 'next/link';

<Link href="/products">Voir les produits</Link>
<Link href={`/products/${product.slug}`}>Détails</Link>
```

## 📄 Métadonnées (SEO)

Chaque page peut définir ses métadonnées :

```typescript
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Produits - E-commerce',
    description: 'Découvrez notre catalogue de produits',
};
```

### Métadonnées dynamiques

```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
    const product = await getProduct(params.slug);
    
    return {
        title: `${product.name} - E-commerce`,
        description: product.description,
    };
}
```

## 🚨 Gestion des erreurs

### Page 404 (not-found.tsx)

Affichée quand :
- Une page n'existe pas
- `notFound()` est appelé explicitement

```typescript
import { notFound } from 'next/navigation';

if (!product) {
    notFound();
}
```

### Page d'erreur (error.tsx)

Gère les erreurs serveur (500) et autres exceptions :

```typescript
'use client';

export default function Error({ error, reset }) {
    return (
        <div>
            <h1>Une erreur s'est produite</h1>
            <button onClick={() => reset()}>Réessayer</button>
        </div>
    );
}
```

### Erreur globale (global-error.tsx)

Fallback pour les erreurs critiques qui ne peuvent pas être gérées par error.tsx.

## 🔍 Paramètres de recherche (Search Params)

### Accès aux search params

```typescript
export default function ProductsPage({
    searchParams,
}: {
    searchParams: { category?: string; search?: string };
}) {
    return <div>Catégorie: {searchParams.category}</div>;
}
```

### Modification des search params

```typescript
'use client';

import { useSearchParams, useRouter } from 'next/navigation';

export function FilterComponent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const updateCategory = (category: string) => {
        const params = new URLSearchParams(searchParams);
        params.set('category', category);
        router.push(`/products?${params.toString()}`);
    };
    
    return <button onClick={() => updateCategory('electronics')}>Électronique</button>;
}
```

## 🎨 États de chargement

### loading.tsx

Affiche un état de chargement pendant le chargement de la page :

```typescript
export default function Loading() {
    return <div>Chargement...</div>;
}
```

### Suspense personnalisé

```typescript
import { Suspense } from 'react';

<Suspense fallback={<Skeleton />}>
    <ProductList />
</Suspense>
```

## 📊 Configuration des routes

Le fichier `src/config/routes.config.ts` centralise toutes les configurations de routes :

```typescript
export const routes = {
    home: {
        path: '/',
        name: 'Accueil',
        category: 'public',
        requiresAuth: false,
    },
    // ... autres routes
};
```

## 🔧 Middleware - Configuration avancée

### Matcher

Le middleware s'exécute sur toutes les routes sauf :
- `/api/*` - Routes API
- `/_next/*` - Fichiers Next.js
- `/favicon.ico`, `/logo.*` - Assets statiques

```typescript
export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|logo).*)',
    ],
};
```

## 🚀 Bonnes pratiques

1. **Utiliser les Route Groups** pour organiser le code
2. **Définir les métadonnées** pour chaque page (SEO)
3. **Gérer les états de chargement** avec loading.tsx
4. **Valider les paramètres** et gérer les cas d'erreur
5. **Utiliser le helper generatePath** pour les URLs dynamiques
6. **Implémenter notFound()** pour les ressources inexistantes
7. **Protéger les routes sensibles** via le middleware
8. **Internationaliser** toutes les pages publiques

## 📝 TODO - Améliorations futures

- [ ] Implémenter l'authentification complète (JWT, sessions)
- [ ] Ajouter des routes admin (`/admin/*`)
- [ ] Implémenter le SSR complet pour le SEO
- [ ] Ajouter des sitemaps dynamiques
- [ ] Mettre en place le prefetching intelligent
- [ ] Ajouter des webhooks pour les événements

---

**Le système de routing est maintenant complet et documenté ! 🎉**
