# Guide de Navigation Rapide - Routes

## 🌐 URLs principales

### Pages publiques
```
/                        → Accueil
/products                → Liste des produits
/products/laptop-pro     → Détail d'un produit
/cart                    → Panier
/checkout                → Finaliser la commande
```

### Authentification
```
/login                   → Connexion
/register                → Inscription
```

### Espace client (🔒 Authentification requise)
```
/account/profile         → Mon profil
/account/orders          → Mes commandes
/account/orders/123      → Détail d'une commande
/account/addresses       → Mes adresses
/account/wishlist        → Mes favoris
/account/settings        → Paramètres
```

### Routes spéciales
```
/theme-example           → Démo du theming
```

## 🌍 Internationalisation

Toutes les routes sont préfixées par la locale :

```
/fr/products             → Version française
/en/products             → Version anglaise
/es/products             → Version espagnole
/de/products             → Version allemande
```

**Locale par défaut :** Français (`fr`)

## 🔒 Routes protégées

Les routes sous `/account/*` nécessitent une authentification.

**Comportement :**
- Utilisateur non connecté → Redirigé vers `/login?from=/account/xxx`
- Utilisateur connecté sur `/login` → Redirigé vers `/account/profile`

## 📖 Documentation complète

Consultez [ROUTING.md](./ROUTING.md) pour la documentation détaillée.

## 🛠️ Utilisation dans le code

### Générer une URL

```typescript
import { generatePath } from '@/config/routes.config';

const url = generatePath('productDetail', { slug: 'laptop' });
// /products/laptop
```

### Navigation

```typescript
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// Avec Link
<Link href="/products">Produits</Link>

// Programmatique
const router = useRouter();
router.push('/products');
```

### Accéder aux paramètres

```typescript
// Dans une page
export default function Page({ 
    params: { slug },
    searchParams: { category } 
}) {
    // params.slug → paramètre de route
    // searchParams.category → query parameter
}
```

## 🎯 Fichiers importants

- [src/middleware.ts](../src/middleware.ts) - Middleware d'authentification et i18n
- [src/config/routes.config.ts](../src/config/routes.config.ts) - Configuration des routes
- [src/config/i18n.config.ts](../src/config/i18n.config.ts) - Configuration i18n
- [docs/ROUTING.md](./ROUTING.md) - Documentation complète

---

**Le système de routing est opérationnel ! 🚀**
