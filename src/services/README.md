# Services API

Ce dossier contient tous les services API de l'application e-commerce.

## 📂 Structure

```
services/
├── api.service.ts           # Service API générique (BaseApiService)
├── auth.service.ts          # Authentification et gestion utilisateur
├── catalog.service.ts       # Produits, catégories, marques
├── cart.service.ts          # Gestion du panier
├── order.service.ts         # Commandes et adresses
├── config.service.ts        # Configuration marque blanche
├── product.service.ts       # Service produit legacy (à migrer)
├── theme.service.ts         # Service theme legacy (à migrer)
├── examples.service.ts      # Exemples d'intégration
└── index.ts                 # Point d'entrée (exports)
```

## 🚀 Démarrage rapide

### Import des services

```typescript
import { 
    authApi, 
    productApi, 
    cartApi, 
    orderApi, 
    configApi 
} from '@/services';
```

### Exemple basique

```typescript
// Récupérer des produits
const products = await productApi.getAll({ page: 1, limit: 20 });

// Ajouter au panier
const cart = await cartApi.addItem({ 
    productId: 'product-123', 
    quantity: 2 
});

// Créer une commande
const order = await orderApi.createOrder({
    items: [{ productId: 'product-123', quantity: 2 }],
    shippingAddressId: 'address-123',
    shippingMethodId: 'standard',
    paymentMethodId: 'card-123',
});
```

## 📚 Documentation

- **[API Integration Guide](../../docs/API_INTEGRATION.md)** - Documentation complète
- **[Quick Reference](../../docs/API_QUICK_REFERENCE.md)** - Cheat sheet
- **[Examples](./examples.service.ts)** - Exemples d'intégration

## 🔧 Services disponibles

### authApi - Authentification

```typescript
import { authApi } from '@/services/auth.service';

// Login
const { user, tokens } = await authApi.login({ email, password });

// Register
await authApi.register({ email, password, name, acceptTerms: true });

// Forgot password
await authApi.forgotPassword({ email });

// Profile
const user = await authApi.getProfile();
```

### productApi - Produits

```typescript
import { productApi } from '@/services/catalog.service';

// Get product
const product = await productApi.get('product-123');
const product = await productApi.getBySlug('nike-air-max');

// Search
const results = await productApi.searchProducts({
    search: 'shoes',
    filters: { minPrice: 50, maxPrice: 200 },
    page: 1,
    limit: 24,
});

// Featured products
const featured = await productApi.getFeaturedProducts(8);
```

### categoryApi - Catégories

```typescript
import { categoryApi } from '@/services/catalog.service';

// Get category tree
const tree = await categoryApi.getTree();

// Get by slug
const category = await categoryApi.getBySlug('sport-shoes');

// Get breadcrumb
const breadcrumb = await categoryApi.getBreadcrumb('category-123');
```

### brandApi - Marques

```typescript
import { brandApi } from '@/services/catalog.service';

// Get all brands
const brands = await brandApi.getAll();

// Get brand products
const products = await brandApi.getBrandProducts('brand-123');
```

### cartApi - Panier

```typescript
import { cartApi } from '@/services/cart.service';

// Get cart
const cart = await cartApi.getCart();

// Add item
await cartApi.addItem({ productId: 'product-123', quantity: 2 });

// Apply coupon
await cartApi.applyCoupon('PROMO20');

// Validate stock
const validation = await cartApi.validateStock();
```

### orderApi - Commandes

```typescript
import { orderApi } from '@/services/order.service';

// Create order
const order = await orderApi.createOrder({ /* ... */ });

// Get orders
const orders = await orderApi.getUserOrders({ page: 1 });

// Track order
const tracking = await orderApi.trackOrder('ORD-2024-12345');

// Cancel order
await orderApi.cancelOrder('order-123', 'reason');
```

### addressApi - Adresses

```typescript
import { addressApi } from '@/services/order.service';

// Get addresses
const addresses = await addressApi.getUserAddresses();

// Create address
const address = await addressApi.createAddress({ /* ... */ });

// Set default
await addressApi.setDefaultAddress('address-123');
```

### configApi - Configuration

```typescript
import { configApi } from '@/services/config.service';

// Get full config
const config = await configApi.getConfig();

// Get feature flags
const features = await configApi.getFeatureFlags();

// Check feature
const enabled = await configApi.isFeatureEnabled('enableWishlist');

// Get translations
const translations = await configApi.getTranslations('fr');
```

## 🏗️ BaseApiService

Tous les services étendent `BaseApiService` qui fournit :

### Méthodes CRUD

```typescript
// GET
await service.get(id);
await service.getAll(params);
await service.getPaginated(params);

// CREATE
await service.create(data);

// UPDATE
await service.update(id, data);
await service.patch(id, data);

// DELETE
await service.delete(id);
await service.deleteMany([id1, id2]);

// SEARCH
await service.search(query, params);
await service.count(filters);
await service.exists(id);
```

### Fonctionnalités

- ✅ **Pagination** automatique
- ✅ **Filtrage** avancé
- ✅ **Tri** (sortBy, sortOrder)
- ✅ **Cache** en mémoire avec TTL
- ✅ **Retry** automatique sur erreurs 5xx
- ✅ **TypeScript** complet

### Créer un service personnalisé

```typescript
import { BaseApiService } from '@/services/api.service';

interface MyResource {
    id: string;
    name: string;
}

class MyApiService extends BaseApiService<MyResource> {
    constructor() {
        super('/my-endpoint', true, 10 * 60 * 1000); // Cache 10min
    }
    
    // Custom methods
    async getPopular(limit = 10) {
        return this.getAll({ 
            sortBy: 'popularity', 
            sortOrder: 'desc',
            limit 
        });
    }
}

export const myApi = new MyApiService();
```

## 🔐 Authentification

L'authentification est gérée automatiquement via l'intercepteur Axios :

```typescript
// Dans api-client.ts
this.client.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
```

Pour protéger une route :

```typescript
// Middleware Next.js
export function middleware(request: NextRequest) {
    const token = request.cookies.get('auth_token');
    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }
}
```

## 🎯 Gestion des erreurs

Toutes les erreurs API sont transformées en erreurs typées :

```typescript
import { ApiError, NetworkError } from '@/utils/error-handler';

try {
    const data = await productApi.get('invalid-id');
} catch (error) {
    if (error instanceof ApiError) {
        console.log(error.statusCode); // 404
        console.log(error.message); // 'Product not found'
        console.log(error.code); // 'PRODUCT_NOT_FOUND'
        console.log(error.validationErrors); // { field: ['error'] }
    } else if (error instanceof NetworkError) {
        console.log('Network error - check your connection');
    }
}
```

Les erreurs sont également automatiquement loggées dans le store d'erreurs :

```typescript
import { useErrorStore } from '@/store/error.store';

const errors = useErrorStore(state => state.errors);
const stats = useErrorStore(state => state.statistics);
```

## 💾 Cache

Le cache est géré automatiquement pour certains services :

| Service | Cache | TTL |
|---------|-------|-----|
| productApi | ✅ | 10 minutes |
| categoryApi | ✅ | 30 minutes |
| brandApi | ✅ | 1 heure |
| configApi | ✅ | 1 heure |
| authApi | ❌ | - |
| cartApi | ❌ | - |
| orderApi | ❌ | - |

Invalider le cache manuellement :

```typescript
// Invalider tout le cache d'un service
productApi.invalidateCache();

// Invalider avec pattern
productApi.invalidateCache('/products/123');

// Effacer tout le cache de l'app
import { cache } from '@/services/api.service';
cache.invalidate();
```

## ♻️ Retry automatique

Les requêtes échouées (5xx, timeout) sont automatiquement retentées :

```typescript
// Configuration par défaut
{
    maxRetries: 3,
    retryDelay: 1000, // ms
    retryableStatuses: [408, 429, 500, 502, 503, 504]
}

// Utilisation explicite
const result = await service.withRetry(
    () => service.get('123'),
    { maxRetries: 5, retryDelay: 2000 }
);
```

## 📊 Pagination

Toutes les listes sont paginées :

```typescript
const result = await productApi.getPaginated({
    page: 1,
    limit: 24,
    sortBy: 'price',
    sortOrder: 'asc',
    filters: {
        category: 'shoes',
        inStock: true,
    },
});

console.log(result.data); // Product[]
console.log(result.pagination);
// {
//     page: 1,
//     limit: 24,
//     total: 150,
//     totalPages: 7,
//     hasNext: true,
//     hasPrev: false
// }
```

## 🔄 Filtrage et tri

```typescript
await productApi.getAll({
    // Pagination
    page: 1,
    limit: 24,
    
    // Tri
    sortBy: 'price',
    sortOrder: 'desc',
    
    // Recherche
    search: 'nike shoes',
    
    // Filtres
    filters: {
        categorySlug: 'sport-shoes',
        minPrice: 50,
        maxPrice: 200,
        inStock: true,
        brands: ['Nike', 'Adidas'],
        colors: ['black', 'white'],
        sizes: ['42', '43'],
        rating: 4,
    },
});
```

## 🧪 Tests

Exemple de test unitaire :

```typescript
import { productApi } from '@/services/catalog.service';

describe('ProductApiService', () => {
    beforeEach(() => {
        productApi.invalidateCache();
    });
    
    it('should fetch product by id', async () => {
        const product = await productApi.get('product-123');
        expect(product.id).toBe('product-123');
        expect(product.name).toBeDefined();
    });
    
    it('should handle 404 errors', async () => {
        await expect(
            productApi.get('invalid-id')
        ).rejects.toThrow(ApiError);
    });
    
    it('should cache results', async () => {
        const first = await productApi.getAll();
        const second = await productApi.getAll();
        // Second call should be from cache (faster)
    });
});
```

## 📖 Exemples d'intégration

Voir [examples.service.ts](./examples.service.ts) pour des exemples complets :

- Parcours d'authentification
- Recherche et filtrage de produits
- Page produit complète
- Ajout au panier
- Checkout complet
- Création de commande
- Suivi de commande
- Retour/remboursement
- Configuration de l'app
- Initialisation de l'app

## 🔗 Liens utiles

- [API Integration Guide](../../docs/API_INTEGRATION.md)
- [Quick Reference](../../docs/API_QUICK_REFERENCE.md)
- [Error Handling Guide](../../docs/ERROR_HANDLING.md)
- [Architecture Guide](../../ARCHITECTURE.md)

## 🛠️ Configuration

La configuration de l'API se trouve dans `src/config/index.ts` :

```typescript
export default {
    api: {
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
        timeout: 30000,
    },
};
```

Variables d'environnement requises :

```env
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 🚧 Migrations

Les anciens services (`product.service.ts`, `theme.service.ts`) sont toujours présents pour la compatibilité mais devraient être migrés vers les nouveaux services :

```typescript
// Ancien
import { getProducts } from '@/services/product.service';

// Nouveau
import { productApi } from '@/services/catalog.service';
const products = await productApi.getAll();
```

## 🤝 Contribution

Pour ajouter un nouveau service :

1. Créer un nouveau fichier `my-service.service.ts`
2. Étendre `BaseApiService<T>`
3. Définir les interfaces TypeScript
4. Exporter dans `index.ts`
5. Ajouter la documentation dans ce README
6. Ajouter des tests

## 📝 License

MIT
