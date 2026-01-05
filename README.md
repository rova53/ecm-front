# E-commerce Frontend - Architecture & Conventions

## 📋 Vue d'ensemble

Projet front-end moderne pour un site e-commerce construit avec **Next.js 14**, **TypeScript**, **React 18**, et une architecture scalable basée sur les meilleures pratiques.

## 🏗️ Architecture du projet

```
ecom2/
├── src/
│   ├── app/                    # App Router de Next.js (pages et layouts)
│   │   ├── layout.tsx          # Layout racine
│   │   └── page.tsx            # Page d'accueil
│   │
│   ├── components/             # Composants React réutilisables
│   │   ├── ui/                 # Composants UI de base (Button, Input, etc.)
│   │   ├── layout/             # Composants de mise en page (Header, Footer)
│   │   └── index.ts            # Export centralisé des composants
│   │
│   ├── features/               # Fonctionnalités métier organisées par domaine
│   │   ├── products/           # Tout ce qui concerne les produits
│   │   ├── cart/               # Tout ce qui concerne le panier
│   │   └── auth/               # Tout ce qui concerne l'authentification
│   │
│   ├── lib/                    # Bibliothèques et utilitaires externes
│   │   └── api-client.ts       # Client API configuré avec Axios
│   │
│   ├── hooks/                  # Hooks React personnalisés
│   │   └── index.ts            # useMediaQuery, useLocalStorage, etc.
│   │
│   ├── services/               # Services pour les appels API
│   │   └── product.service.ts  # Service produits
│   │
│   ├── store/                  # Gestion d'état global (Zustand)
│   │   └── cart.store.ts       # Store du panier
│   │
│   ├── types/                  # Types TypeScript globaux
│   │   └── index.ts            # Interfaces et types
│   │
│   ├── utils/                  # Fonctions utilitaires
│   │   └── index.ts            # formatPrice, slugify, etc.
│   │
│   ├── config/                 # Configuration de l'application
│   │   └── index.ts            # Variables de config centralisées
│   │
│   └── styles/                 # Styles globaux
│       └── globals.css         # CSS global
│
├── public/                     # Assets statiques (images, fonts, etc.)
│
├── .env.local                  # Variables d'environnement (DEV)
├── .env.staging                # Variables d'environnement (STAGING)
├── .env.production             # Variables d'environnement (PROD)
├── .env.example                # Template des variables d'environnement
│
├── .eslintrc.json              # Configuration ESLint
├── .prettierrc.json            # Configuration Prettier
├── .prettierignore             # Fichiers ignorés par Prettier
├── .editorconfig               # Configuration de l'éditeur
├── .gitignore                  # Fichiers ignorés par Git
│
├── tsconfig.json               # Configuration TypeScript
├── next.config.js              # Configuration Next.js
├── jest.config.ts              # Configuration Jest
├── jest.setup.ts               # Setup Jest
│
├── package.json                # Dépendances et scripts
└── README.md                   # Ce fichier
```

## 🎯 Conventions de code

### 1. **Nomenclature des fichiers**

- **Composants React** : PascalCase → `Button.tsx`, `ProductCard.tsx`
- **Hooks** : camelCase avec préfixe "use" → `useCart.ts`, `useAuth.ts`
- **Services** : camelCase avec suffixe ".service" → `product.service.ts`
- **Stores** : camelCase avec suffixe ".store" → `cart.store.ts`
- **Types** : PascalCase ou camelCase → `index.ts`, `Product.ts`
- **Utils** : camelCase → `formatPrice.ts`, `index.ts`

### 2. **Import des modules**

L'ordre des imports suit cette structure (appliqué par ESLint) :

```typescript
// 1. React et Next.js
import React from 'react';
import { useRouter } from 'next/navigation';

// 2. Bibliothèques externes
import axios from 'axios';
import { format } from 'date-fns';

// 3. Imports internes avec alias @/
import { Button } from '@/components';
import { useCart } from '@/hooks';
import type { Product } from '@/types';
```

### 3. **Alias de chemins**

Utilisez les alias configurés dans `tsconfig.json` :

```typescript
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks';
import { productService } from '@/services/product.service';
import type { Product } from '@/types';
```

### 4. **Composants React**

**Structure recommandée** :

```typescript
import type { ReactNode } from 'react';

// Types/Interfaces en haut
interface MyComponentProps {
  title: string;
  children?: ReactNode;
}

// Composant avec type explicite
export function MyComponent({ title, children }: MyComponentProps) {
  // Hooks en premier
  const [state, setState] = useState();

  // Fonctions handlers
  const handleClick = () => {
    // ...
  };

  // Rendu
  return (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
```

### 5. **Types TypeScript**

- Préférez `interface` pour les objets
- Utilisez `type` pour les unions, intersections, etc.
- Exportez les types depuis `@/types/index.ts`

```typescript
// ✅ Bon
export interface User {
  id: string;
  name: string;
}

export type Status = 'pending' | 'success' | 'error';

// ❌ Éviter
export type User = {
  id: string;
  name: string;
};
```

### 6. **Gestion d'état**

- **État local** : `useState`, `useReducer`
- **État global** : Zustand (voir `src/store/`)
- **État serveur** : React Query (à ajouter si nécessaire)

### 7. **Appels API**

Utilisez les services dans `src/services/` :

```typescript
import { productService } from '@/services/product.service';

// Dans un composant
const products = await productService.getAll();
```

## 🔧 Configuration des environnements

### Variables d'environnement

Trois environnements sont configurés :

1. **Développement** (`.env.local`)
2. **Staging** (`.env.staging`)
3. **Production** (`.env.production`)

**Variables publiques** (accessibles côté client) :
- Préfixe : `NEXT_PUBLIC_`
- Exemple : `NEXT_PUBLIC_API_URL`

**Variables privées** (côté serveur uniquement) :
- Pas de préfixe
- Exemple : `DATABASE_URL`, `AUTH_SECRET`

### Utilisation

```typescript
// Dans le code
import config from '@/config';

const apiUrl = config.api.baseUrl;
```

## 🚀 Scripts disponibles

```bash
# Développement
npm run dev                    # Lance le serveur de développement

# Build
npm run build                  # Build pour production
npm run build:staging          # Build pour staging
npm run build:production       # Build pour production

# Production
npm start                      # Lance le serveur de production

# Qualité du code
npm run lint                   # Vérifie le code avec ESLint
npm run lint:fix               # Corrige automatiquement les erreurs
npm run format                 # Formate le code avec Prettier
npm run format:check           # Vérifie le formatage
npm run type-check             # Vérifie les types TypeScript

# Tests
npm test                       # Lance les tests
npm run test:watch             # Lance les tests en mode watch
npm run test:coverage          # Lance les tests avec couverture
```

## 📦 Technologies utilisées

### Core
- **Next.js 14** - Framework React avec App Router
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique

### Gestion d'état
- **Zustand** - État global léger et performant

### API & Data
- **Axios** - Client HTTP

### Styling
- **CSS Modules** / **Tailwind CSS** (à configurer selon les besoins)

### Qualité du code
- **ESLint** - Linting
- **Prettier** - Formatage
- **TypeScript** - Vérification des types

### Testing
- **Jest** - Framework de test
- **Testing Library** - Tests de composants

## 🎨 Conventions de style

### CSS/Styling

- Utilisez des classes CSS utilitaires ou CSS Modules
- Préférez les composants stylisés réutilisables
- Maintenez la cohérence visuelle

### Accessibilité

- Utilisez des balises sémantiques HTML
- Ajoutez des attributs ARIA quand nécessaire
- Testez avec un lecteur d'écran
- Assurez un contraste suffisant

## 📝 Bonnes pratiques

1. **Performance**
   - Utilisez `next/image` pour les images
   - Lazy load des composants lourds
   - Optimisez les bundles

2. **SEO**
   - Metadata dans chaque page
   - Structure sémantique HTML
   - URLs propres et descriptives

3. **Sécurité**
   - Ne jamais exposer de secrets côté client
   - Valider les entrées utilisateur
   - Utiliser HTTPS en production

4. **Code**
   - Composants petits et réutilisables
   - Fonctions pures quand possible
   - Tests pour la logique critique

## 🔄 Git Workflow

```bash
# Créer une branche
git checkout -b feature/nom-feature

# Commiter avec des messages clairs
git commit -m "feat: ajout du système de panier"

# Pousser et créer une PR
git push origin feature/nom-feature
```

**Convention de commits** :
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation
- `style:` - Formatage, pas de changement de code
- `refactor:` - Refactoring du code
- `test:` - Ajout de tests
- `chore:` - Maintenance

## 📚 Ressources

### Documentation par fonctionnalité

- **[API Integration](./docs/API_INTEGRATION.md)** - Guide complet d'intégration des services API
- **[API Quick Reference](./docs/API_QUICK_REFERENCE.md)** - Cheat sheet des services API
- **[Error Handling](./docs/ERROR_HANDLING.md)** - Système de gestion des erreurs
- **[Performance & SEO](./docs/PERFORMANCE_SEO.md)** - Optimisations et SEO
- **[Theming](./docs/THEMING.md)** - Système de thèmes
- **[Routing](./docs/ROUTING.md)** - Configuration des routes
- **[UI Library](./docs/UI_LIBRARY.md)** - Bibliothèque de composants

### Guides officiels

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation React](https://react.dev)
- [Documentation TypeScript](https://www.typescriptlang.org/docs)
- [Documentation Zustand](https://docs.pmnd.rs/zustand)

### Services API

L'application dispose d'un système complet de services API :

```typescript
import { 
    authApi,           // Authentification (login, register, 2FA)
    productApi,        // Produits (search, filters, reviews)
    categoryApi,       // Catégories (tree, breadcrumb)
    brandApi,          // Marques
    cartApi,           // Panier (add, update, coupons)
    orderApi,          // Commandes (create, track, returns)
    addressApi,        // Adresses de livraison
    configApi          // Configuration (brand, features, localization)
} from '@/services';
```

Voir [Services README](./src/services/README.md) pour plus de détails.

## 🤝 Contribution

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Commitez vos changements (`git commit -m 'feat: Add AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

**Prêt à démarrer ?**

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local

# Lancer le serveur de développement
npm run dev
```

Votre application sera disponible sur [http://localhost:3000](http://localhost:3000) 🚀
