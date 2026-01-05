# Gestion d'État Global - Documentation

## Vue d'ensemble

Ce projet utilise **Zustand** pour la gestion d'état global avec des middlewares de persistance (`persist`), de debug (`devtools`), et de stockage (`createJSONStorage`).

## Architecture des Stores

### 1. **Auth Store** (`auth.store.ts`)

Gestion de l'authentification et des sessions utilisateur.

#### État
```typescript
interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    session: Session | null;
    isLoading: boolean;
    error: string | null;
}
```

#### Utilisation

```tsx
import { useAuthStore } from '@/store';

function MyComponent() {
    const { user, login, logout, isSessionValid } = useAuthStore();
    
    // Connexion
    const handleLogin = async () => {
        const user = { id: '1', email: 'user@example.com', name: 'John Doe' };
        login(user, 'token123', 'refresh-token', 3600);
    };
    
    // Vérifier la validité de la session
    if (!isSessionValid()) {
        logout();
    }
    
    return <div>{user?.name}</div>;
}
```

#### Fonctionnalités clés

- **Gestion de session** : expiration automatique, refresh tokens
- **Persistance** : localStorage avec partialisation des données sensibles
- **Cookie sync** : synchronisation avec les cookies HTTP
- **Vérification automatique** : interval de 60s pour vérifier l'expiration
- **Rôles utilisateur** : `hasRole('admin')` pour les permissions

---

### 2. **Cart Store** (`cart.store.ts`)

Gestion du panier d'achat avec logique métier e-commerce.

#### État
```typescript
interface CartState {
    items: CartItem[];
    hydrated: boolean;
}
```

#### Utilisation

```tsx
import { useCartStore } from '@/store';

function CartComponent() {
    const { 
        items, 
        addItem, 
        removeItem, 
        updateQuantity,
        getFinalTotal,
        validateStock 
    } = useCartStore();
    
    // Ajouter un produit
    const handleAddToCart = (product: Product) => {
        addItem(product, 1);
    };
    
    // Valider le stock avant checkout
    const { valid, issues } = validateStock();
    if (!valid) {
        console.error('Problèmes de stock:', issues);
    }
    
    // Calculs
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const tax = getTax(0.20); // 20% TVA
    const shipping = getShipping(); // Gratuit > 50€
    const total = getFinalTotal();
    
    return <div>Total: {total}€</div>;
}
```

#### Fonctionnalités clés

- **Validation de stock** : vérification avant ajout/modification
- **Calculs automatiques** : sous-total, remise, taxes, frais de port
- **Frais de port intelligents** : gratuit au-dessus de 50€
- **Persistance** : seuls les `items` sont sauvegardés
- **Devtools** : integration avec Redux DevTools
- **Hydration tracking** : `hydrated` flag pour éviter les erreurs SSR

---

### 3. **Product Cache Store** (`product-cache.store.ts`)

Cache des produits avec gestion TTL (Time To Live) et stratégie LRU.

#### État
```typescript
interface ProductCacheState {
    cache: Map<string, CachedProduct>;
}
```

#### Utilisation

```tsx
import { useProductCacheStore } from '@/store';

function ProductList() {
    const { getCachedProduct, cacheProduct, isCached } = useProductCacheStore();
    
    const loadProduct = async (id: string) => {
        // Vérifier le cache d'abord
        const cached = getCachedProduct(id);
        if (cached) {
            return cached;
        }
        
        // Sinon, fetch et cache
        const product = await fetchProductFromAPI(id);
        cacheProduct(product, 5 * 60); // TTL de 5 minutes
        
        return product;
    };
}
```

#### Fonctionnalités clés

- **TTL configurable** : expiration automatique (défaut: 5 min)
- **Stratégie LRU** : éviction des anciens produits (max: 100)
- **Invalidation** : par ID ou par catégorie
- **Préchargement** : `cacheMultipleProducts()`
- **Statistiques** : comptage des hits/misses

---

### 4. **Notification Store** (`notification.store.ts`)

Gestion des notifications toast/alert.

#### Utilisation

```tsx
import { useNotificationStore } from '@/store';

function MyComponent() {
    const { addNotification } = useNotificationStore();
    
    const showSuccess = () => {
        addNotification('Produit ajouté au panier', 'success');
    };
    
    const showError = () => {
        addNotification('Erreur lors de l\'ajout', 'error', 5000);
    };
}
```

---

## Store Global Unifié

### Import centralisé

```tsx
import { 
    useStore, 
    useAuthStore, 
    useCartStore,
    resetAllStores,
    getApplicationState 
} from '@/store';
```

### Hook combiné `useStore()`

Accéder à tous les stores en une fois :

```tsx
function Dashboard() {
    const { auth, cart, notifications, productCache } = useStore();
    
    return (
        <div>
            <p>Utilisateur: {auth.user?.name}</p>
            <p>Articles au panier: {cart.getItemCount()}</p>
            <p>Produits en cache: {productCache.getCacheSize()}</p>
        </div>
    );
}
```

### Sélecteurs optimisés

Pour éviter les re-rendus inutiles :

```tsx
import { useStoreSelector } from '@/store';

function CartTotal() {
    // Ne re-rend que si le total change
    const total = useStoreSelector((store) => store.cart.getFinalTotal());
    
    return <div>Total: {total}€</div>;
}
```

### Utilitaires globaux

#### Réinitialiser tous les stores

```tsx
import { resetAllStores } from '@/store';

function LogoutButton() {
    const handleLogout = () => {
        resetAllStores(); // Efface tout
    };
}
```

#### Export/Import d'état

```tsx
import { exportApplicationState, importApplicationState } from '@/store';

// Sauvegarder l'état
const state = exportApplicationState();
localStorage.setItem('backup', JSON.stringify(state));

// Restaurer l'état
const backup = localStorage.getItem('backup');
if (backup) {
    importApplicationState(backup);
}
```

---

## Bonnes Pratiques

### 1. **Persistance sélective**

Utilisez `partialize` pour ne persister que les données nécessaires :

```typescript
persist(
    (set, get) => ({ /* ... */ }),
    {
        partialize: (state) => ({
            items: state.items, // Seulement items
        })
    }
)
```

### 2. **Hydration SSR**

Évitez les erreurs d'hydratation avec `hydrated` :

```tsx
function CartButton() {
    const { hydrated, getItemCount } = useCartStore();
    
    if (!hydrated) {
        return <div>Chargement...</div>;
    }
    
    return <div>Panier ({getItemCount()})</div>;
}
```

### 3. **Devtools**

Activez les devtools uniquement en développement :

```typescript
devtools(
    (set, get) => ({ /* ... */ }),
    {
        name: 'MyStore',
        enabled: process.env.NODE_ENV === 'development'
    }
)
```

### 4. **Actions nommées**

Utilisez des actions nommées pour le debug :

```typescript
set(
    { items: [...state.items, newItem] },
    false, // Pas de remplacement
    'cart/addItem' // Nom de l'action
);
```

### 5. **Validation avant modification**

Toujours valider avant de modifier l'état :

```typescript
addItem: (product, quantity) => {
    // Vérifier le stock d'abord
    if (product.stock < quantity) {
        console.warn('Stock insuffisant');
        return;
    }
    
    set(/* ... */);
}
```

---

## Middleware Stack

Les stores utilisent plusieurs middlewares dans cet ordre :

```
devtools(
    persist(
        (set, get) => ({ /* état */ }),
        { /* config persist */ }
    ),
    { /* config devtools */ }
)
```

1. **Inner** : état de base
2. **Persist** : persistance localStorage
3. **Devtools** : debug avec Redux DevTools

---

## Debugging

### Redux DevTools

1. Installer [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools)
2. Ouvrir DevTools (F12)
3. Onglet "Redux" pour voir les actions

### Console logs

```tsx
import { getApplicationState } from '@/store';

// Afficher tout l'état
console.log(getApplicationState());

// Afficher un store spécifique
console.log(useCartStore.getState());
```

### Performance

Utilisez `useStoreSelector` pour optimiser :

```tsx
// ❌ Mauvais : re-rend à chaque changement du cart
const cart = useCartStore();

// ✅ Bon : re-rend seulement si total change
const total = useStoreSelector(store => store.cart.getFinalTotal());
```

---

## Sécurité

### Données sensibles

- ⚠️ Ne jamais persister les **tokens complets** en production
- ✅ Utiliser `partialize` pour exclure les données sensibles
- ✅ Utiliser **httpOnly cookies** pour les tokens

### Exemple sécurisé

```typescript
partialize: (state) => ({
    user: state.user,
    // ❌ Ne pas persister : state.session.token
    session: {
        expiresAt: state.session?.expiresAt,
        // Seulement métadonnées
    }
})
```

---

## Migration depuis un autre state manager

### Depuis Redux

```tsx
// Redux
const dispatch = useDispatch();
dispatch(addToCart(product));

// Zustand
const { addItem } = useCartStore();
addItem(product, 1);
```

### Depuis Context API

```tsx
// Context
const { cart, setCart } = useContext(CartContext);

// Zustand
const { items, addItem } = useCartStore();
```

---

## Tests

### Tester un store

```tsx
import { renderHook, act } from '@testing-library/react';
import { useCartStore } from '@/store';

test('ajouter un produit au panier', () => {
    const { result } = renderHook(() => useCartStore());
    
    act(() => {
        result.current.addItem(mockProduct, 1);
    });
    
    expect(result.current.items).toHaveLength(1);
    expect(result.current.getItemCount()).toBe(1);
});
```

### Reset entre tests

```tsx
beforeEach(() => {
    useCartStore.getState().clearCart();
});
```

---

## Ressources

- [Zustand Documentation](https://docs.pmnd.rs/zustand)
- [Persist Middleware](https://docs.pmnd.rs/zustand/integrations/persisting-store-data)
- [DevTools Middleware](https://docs.pmnd.rs/zustand/integrations/devtools)
- [TypeScript Guide](https://docs.pmnd.rs/zustand/guides/typescript)

---

## Changelog

### v1.0.0 - 2024
- ✅ Auth store avec gestion de session
- ✅ Cart store avec validation et calculs
- ✅ Product cache store avec TTL
- ✅ Store global unifié
- ✅ Documentation complète
