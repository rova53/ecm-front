# Store Management

Ce dossier contient tous les stores de gestion d'état global de l'application, utilisant [Zustand](https://zustand-demo.pmnd.rs/).

## 📦 Stores disponibles

### 1. Auth Store (`auth.store.ts`)
Gestion de l'authentification et des sessions utilisateur.

**Fichier** : [auth.store.ts](./auth.store.ts)  
**Documentation** : [STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md#1-auth-store-authstorets)

```tsx
import { useAuthStore } from '@/store';

const { user, login, logout, isSessionValid } = useAuthStore();
```

### 2. Cart Store (`cart.store.ts`)
Gestion du panier d'achat avec validation de stock et calculs e-commerce.

**Fichier** : [cart.store.ts](./cart.store.ts)  
**Documentation** : [STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md#2-cart-store-cartstorets)

```tsx
import { useCartStore } from '@/store';

const { items, addItem, getFinalTotal } = useCartStore();
```

### 3. Product Cache Store (`product-cache.store.ts`)
Cache des produits avec TTL et stratégie LRU.

**Fichier** : [product-cache.store.ts](./product-cache.store.ts)  
**Documentation** : [STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md#3-product-cache-store-product-cachestorets)

```tsx
import { useProductCacheStore } from '@/store';

const { getCachedProduct, cacheProduct } = useProductCacheStore();
```

### 4. Notification Store (`notification.store.ts`)
Gestion des notifications toast/alert.

**Fichier** : [notification.store.ts](./notification.store.ts)  
**Documentation** : [STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md#4-notification-store-notificationstorets)

```tsx
import { useNotificationStore } from '@/store';

const { addNotification } = useNotificationStore();
addNotification('Message', 'success');
```

## 🌐 Store Global Unifié

Le fichier [index.ts](./index.ts) exporte un store global unifié :

```tsx
import { useStore } from '@/store';

const { auth, cart, notifications, productCache } = useStore();
```

**Utilitaires disponibles** :
- `resetAllStores()` - Réinitialiser tous les stores
- `getApplicationState()` - Obtenir l'état complet
- `exportApplicationState()` - Exporter l'état (backup)
- `importApplicationState(json)` - Importer l'état (restore)
- `useStoreSelector(selector)` - Hook optimisé avec sélecteur

## 📚 Documentation complète

Consultez [docs/STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md) pour :
- Guides d'utilisation détaillés
- Exemples de code
- Bonnes pratiques
- Debugging
- Sécurité
- Tests

## 🔧 Technologies

- **Zustand** 4.x - State management
- **Persist Middleware** - Persistance localStorage
- **Devtools Middleware** - Integration Redux DevTools
- **TypeScript** - Typage strict

## 🚀 Quick Start

```tsx
// 1. Importer un store
import { useCartStore } from '@/store';

// 2. L'utiliser dans un composant
function MyComponent() {
    const { items, addItem } = useCartStore();
    
    return (
        <button onClick={() => addItem(product, 1)}>
            Ajouter au panier ({items.length})
        </button>
    );
}
```

## ⚠️ Important

- Les stores utilisent `localStorage` pour la persistance
- Utiliser `hydrated` pour éviter les erreurs SSR
- Les devtools sont activés uniquement en développement
- Les données sensibles (tokens) ne sont pas persistées

---

**Voir aussi** :
- [ARCHITECTURE.md](../ARCHITECTURE.md) - Architecture générale
- [STATE_MANAGEMENT.md](../docs/STATE_MANAGEMENT.md) - Guide complet
