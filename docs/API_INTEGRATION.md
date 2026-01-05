# API Integration - Documentation

## Vue d'ensemble

Ce document couvre l'intégration complète de l'API avec tous les services implémentés :

- ✅ **Service API générique** (BaseApiService avec CRUD, pagination, cache, retry)
- ✅ **Service Auth** (Login, register, forgot/reset password, 2FA, social login)
- ✅ **Service Catalogue** (Produits, catégories, marques, recherche, filtres)
- ✅ **Service Panier** (Add, update, remove, coupons, shipping estimation)
- ✅ **Service Commandes** (Create, track, cancel, returns, invoices)
- ✅ **Configuration marque blanche** (Brand settings, theme, localization, feature flags)

---

## 📦 Instruction 10.1 — Service API Générique

### BaseApiService

Service de base avec méthodes CRUD complètes, pagination, cache et retry logic.

#### Création d'un service personnalisé

```typescript
import { BaseApiService } from '@/services/api.service';

interface MyResource {
    id: string;
    name: string;
    description: string;
}

class MyApiService extends BaseApiService<MyResource> {
    constructor() {
        super('/my-resources', true, 10 * 60 * 1000); // Cache activé, TTL 10min
    }
}

export const myApi = new MyApiService();
```

#### Méthodes disponibles

| Méthode | Description | Exemple |
|---------|-------------|---------|
| `get(id)` | Récupérer une ressource | `await service.get('123')` |
| `getAll(params?)` | Récupérer toutes les ressources | `await service.getAll({ page: 1, limit: 20 })` |
| `getPaginated(params?)` | Récupérer avec pagination | `await service.getPaginated({ page: 1 })` |
| `create(data)` | Créer une ressource | `await service.create({ name: 'Test' })` |
| `update(id, data)` | Mettre à jour | `await service.update('123', { name: 'Updated' })` |
| `delete(id)` | Supprimer | `await service.delete('123')` |
| `search(query, params?)` | Rechercher | `await service.search('keyword')` |
| `count(filters?)` | Compter | `await service.count({ active: true })` |

#### Pagination

```typescript
const result = await service.getPaginated({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    filters: {
        category: 'electronics',
        inStock: true,
    },
});

console.log(result.data); // Tableau d'items
console.log(result.pagination); // { page, limit, total, totalPages, hasNext, hasPrev }
```

#### Filtres et tri

```typescript
await service.getAll({
    sortBy: 'price',
    sortOrder: 'asc',
    filters: {
        minPrice: 10,
        maxPrice: 100,
        brands: ['Nike', 'Adidas'],
        colors: ['red', 'blue'],
    },
});
```

#### Cache

```typescript
// Le cache est automatique si activé dans le constructeur
const data = await service.getAll(); // Requête API
const cached = await service.getAll(); // Depuis le cache

// Invalider le cache manuellement
service.invalidateCache();
service.invalidateCache('/products'); // Pattern spécifique
```

#### Retry automatique

```typescript
// Retry automatique sur erreurs 5xx avec backoff exponentiel
const result = await service.withRetry(
    () => service.get('123'),
    {
        maxRetries: 3,
        retryDelay: 1000, // ms
        retryableStatuses: [408, 429, 500, 502, 503, 504],
    }
);
```

---

## 🔐 Instruction 10.2 — Service Auth

### authApi

Service d'authentification complet avec gestion des tokens, 2FA, et social login.

#### Connexion

```typescript
import { authApi } from '@/services/auth.service';

const response = await authApi.login({
    email: 'user@example.com',
    password: 'password123',
    remember: true,
});

console.log(response.user); // User object
console.log(response.tokens); // { accessToken, refreshToken, expiresIn }

// Stocker les tokens
localStorage.setItem('accessToken', response.tokens.accessToken);
localStorage.setItem('refreshToken', response.tokens.refreshToken);
```

#### Inscription

```typescript
const response = await authApi.register({
    email: 'newuser@example.com',
    password: 'SecurePass123!',
    passwordConfirm: 'SecurePass123!',
    name: 'John Doe',
    acceptTerms: true,
    newsletter: false,
});
```

#### Récupération de mot de passe

```typescript
// Étape 1 : Demander un email de réinitialisation
await authApi.forgotPassword({
    email: 'user@example.com',
});

// Étape 2 : Réinitialiser avec le token reçu par email
await authApi.resetPassword({
    token: 'reset-token-from-email',
    password: 'NewPassword123!',
    passwordConfirm: 'NewPassword123!',
});
```

#### Changer le mot de passe (utilisateur connecté)

```typescript
await authApi.changePassword({
    currentPassword: 'OldPassword123',
    newPassword: 'NewPassword123!',
    newPasswordConfirm: 'NewPassword123!',
});
```

#### Rafraîchir le token

```typescript
const refreshToken = localStorage.getItem('refreshToken');
const newTokens = await authApi.refreshToken(refreshToken!);

localStorage.setItem('accessToken', newTokens.accessToken);
localStorage.setItem('refreshToken', newTokens.refreshToken);
```

#### Profil utilisateur

```typescript
// Récupérer le profil
const user = await authApi.getProfile();

// Mettre à jour le profil
const updatedUser = await authApi.updateProfile({
    name: 'Jane Doe',
    phone: '+33 1 23 45 67 89',
    avatar: 'https://example.com/avatar.jpg',
});
```

#### Vérification d'email

```typescript
// Vérifier l'email avec le token reçu
await authApi.verifyEmail({ token: 'verification-token' });

// Renvoyer l'email de vérification
await authApi.resendVerification({ email: 'user@example.com' });
```

#### Authentification sociale

```typescript
// Google
const response = await authApi.socialLogin('google', 'google-oauth-token');

// Facebook
const response = await authApi.socialLogin('facebook', 'facebook-token');

// Apple
const response = await authApi.socialLogin('apple', 'apple-token');
```

#### Authentification à deux facteurs (2FA)

```typescript
// Activer 2FA
const { secret, qrCode } = await authApi.enable2FA();
// Afficher le QR code à l'utilisateur

// Vérifier le code 2FA
await authApi.verify2FA('123456');

// Désactiver 2FA
await authApi.disable2FA('123456');
```

#### Vérifier l'existence d'un email

```typescript
const exists = await authApi.checkEmailExists('test@example.com');
if (exists) {
    console.log('Email déjà utilisé');
}
```

---

## 📚 Instruction 10.3 — Service Catalogue

### productApi

Service pour la gestion des produits avec recherche avancée.

#### Récupérer un produit

```typescript
import { productApi } from '@/services/catalog.service';

// Par ID
const product = await productApi.get('product-123');

// Par slug
const product = await productApi.getBySlug('nike-air-max-2024');
```

#### Lister les produits

```typescript
// Tous les produits avec pagination
const result = await productApi.getPaginated({
    page: 1,
    limit: 24,
    sortBy: 'price',
    sortOrder: 'asc',
});

// Produits en vedette
const featured = await productApi.getFeaturedProducts(8);

// Nouveaux produits
const newProducts = await productApi.getNewProducts(12);

// Produits en promotion
const onSale = await productApi.getOnSaleProducts(12);
```

#### Recherche avancée avec filtres

```typescript
const searchResult = await productApi.searchProducts({
    search: 'chaussures sport',
    page: 1,
    limit: 24,
    sortBy: 'relevance',
    sortOrder: 'desc',
    filters: {
        categorySlug: 'chaussures',
        minPrice: 50,
        maxPrice: 200,
        inStock: true,
        brands: ['Nike', 'Adidas'],
        colors: ['noir', 'blanc'],
        sizes: ['42', '43', '44'],
        rating: 4,
    },
});

console.log(searchResult.products); // Produits trouvés
console.log(searchResult.facets); // Filtres avec compteurs
console.log(searchResult.pagination); // Info pagination
```

#### Produits similaires et recommandations

```typescript
// Produits similaires
const similar = await productApi.getSimilarProducts('product-123', 4);

// Fréquemment achetés ensemble
const together = await productApi.getFrequentlyBoughtTogether('product-123', 3);
```

#### Avis produits

```typescript
// Récupérer les avis
const reviews = await productApi.getProductReviews('product-123', {
    page: 1,
    limit: 10,
    sortBy: 'helpful',
    sortOrder: 'desc',
});

// Créer un avis
await productApi.createReview({
    productId: 'product-123',
    rating: 5,
    title: 'Excellent produit !',
    comment: 'Très satisfait de mon achat, je recommande.',
    images: ['https://example.com/review-image.jpg'],
});

// Marquer un avis comme utile
await productApi.markReviewHelpful('product-123', 'review-456');
```

#### Vérifier le stock

```typescript
const { available, stock } = await productApi.checkStock('product-123', 2);
if (available) {
    console.log(`${stock} unités disponibles`);
}
```

### categoryApi

Service pour la gestion des catégories.

```typescript
import { categoryApi } from '@/services/catalog.service';

// Arbre de catégories complet
const tree = await categoryApi.getTree();

// Catégories racines
const roots = await categoryApi.getRootCategories();

// Par slug
const category = await categoryApi.getBySlug('chaussures-sport');

// Sous-catégories
const children = await categoryApi.getChildren('category-123');

// Fil d'Ariane
const breadcrumb = await categoryApi.getBreadcrumb('category-123');
```

### brandApi

Service pour la gestion des marques.

```typescript
import { brandApi } from '@/services/catalog.service';

// Toutes les marques
const brands = await brandApi.getAll();

// Par slug
const brand = await brandApi.getBySlug('nike');

// Produits d'une marque
const products = await brandApi.getBrandProducts('brand-123', {
    page: 1,
    limit: 24,
});

// Marques populaires
const popular = await brandApi.getPopularBrands(10);
```

---

## 🛒 Instruction 10.4 — Service Panier

### cartApi

Service pour la gestion du panier d'achat.

#### Récupérer le panier

```typescript
import { cartApi } from '@/services/cart.service';

const cart = await cartApi.getCart();
console.log(cart.items); // Articles
console.log(cart.total); // Total
console.log(cart.coupon); // Code promo appliqué
```

#### Ajouter des produits

```typescript
// Ajouter un produit
const updatedCart = await cartApi.addItem({
    productId: 'product-123',
    quantity: 2,
    variantId: 'variant-456', // Optionnel
    options: { color: 'red', size: '42' }, // Optionnel
});

// Ajouter plusieurs produits
const cart = await cartApi.addItems([
    { productId: 'product-123', quantity: 1 },
    { productId: 'product-456', quantity: 2 },
]);
```

#### Mettre à jour / Supprimer

```typescript
// Mettre à jour la quantité
await cartApi.updateItem('item-123', { quantity: 3 });

// Supprimer un article
await cartApi.removeItem('item-123');

// Vider le panier
await cartApi.clearCart();
```

#### Codes promo

```typescript
// Valider un code (sans l'appliquer)
const validation = await cartApi.validateCoupon('PROMO20');
if (validation.valid) {
    console.log(`Réduction : ${validation.coupon?.discount}€`);
}

// Appliquer un code promo
const cart = await cartApi.applyCoupon('PROMO20');

// Retirer le code promo
await cartApi.removeCoupon();
```

#### Livraison

```typescript
// Méthodes de livraison disponibles
const methods = await cartApi.getShippingMethods();

// Estimer les frais de livraison
const shippingMethods = await cartApi.estimateShipping({
    country: 'FR',
    postalCode: '75001',
    city: 'Paris',
});

// Calculer le total avec livraison
const totals = await cartApi.calculateTotal('shipping-method-123');
console.log(totals.shipping); // Frais de port
console.log(totals.total); // Total final
```

#### Fonctionnalités avancées

```typescript
// Sauvegarder pour plus tard
await cartApi.saveForLater('item-123');

// Restaurer un article sauvegardé
await cartApi.restoreSavedItem('item-123');

// Récupérer les articles sauvegardés
const savedItems = await cartApi.getSavedItems();

// Valider le stock
const validation = await cartApi.validateStock();
if (!validation.valid) {
    console.log('Problèmes de stock :', validation.issues);
}

// Fusionner panier guest avec panier utilisateur
await cartApi.mergeCart('guest-cart-id');

// Recommandations pour le panier
const recommendations = await cartApi.getCartRecommendations(4);

// Appliquer une carte cadeau
await cartApi.applyGiftCard('GIFT-1234-5678');
```

---

## 📦 Instruction 10.5 — Service Commandes

### orderApi

Service pour la gestion des commandes.

#### Créer une commande

```typescript
import { orderApi } from '@/services/order.service';

const order = await orderApi.createOrder({
    items: [
        { productId: 'product-123', quantity: 2 },
        { productId: 'product-456', quantity: 1 },
    ],
    shippingAddressId: 'address-123',
    billingAddressId: 'address-123',
    sameAsShipping: true,
    shippingMethodId: 'standard',
    paymentMethodId: 'card-123',
    couponCode: 'PROMO20',
    notes: 'Livraison le matin si possible',
});

console.log(order.orderNumber); // Numéro de commande
console.log(order.total); // Total
```

#### Récupérer les commandes

```typescript
// Toutes les commandes de l'utilisateur
const orders = await orderApi.getUserOrders({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
});

// Par numéro de commande
const order = await orderApi.getByOrderNumber('ORD-2024-12345');

// Détails d'une commande
const details = await orderApi.getOrderDetails('order-123');
```

#### Recherche et filtres

```typescript
const results = await orderApi.searchOrders(
    'chaussures', // Query
    {
        status: ['shipped', 'delivered'],
        dateFrom: '2024-01-01',
        dateTo: '2024-12-31',
        minAmount: 50,
        maxAmount: 500,
    },
    { page: 1, limit: 20 }
);
```

#### Tracking

```typescript
const tracking = await orderApi.trackOrder('ORD-2024-12345');

console.log(tracking.status); // Status actuel
console.log(tracking.trackingNumber); // Numéro de suivi
console.log(tracking.estimatedDelivery); // Date estimée
console.log(tracking.timeline); // Historique des événements

tracking.timeline.forEach(event => {
    console.log(`${event.date}: ${event.description} (${event.location})`);
});
```

#### Actions sur les commandes

```typescript
// Annuler une commande
await orderApi.cancelOrder('order-123', 'Je ne veux plus ce produit');

// Confirmer la réception
await orderApi.confirmDelivery('order-123');

// Télécharger la facture
const pdfBlob = await orderApi.downloadInvoice('order-123');
const url = URL.createObjectURL(pdfBlob);
window.open(url);

// Recommander (ajouter au panier)
const result = await orderApi.reorder('order-123');
console.log(`${result.itemsAdded} articles ajoutés au panier`);
```

#### Retours et remboursements

```typescript
// Créer une demande de retour
const returnRequest = await orderApi.createReturn({
    orderId: 'order-123',
    items: [
        {
            orderItemId: 'item-456',
            quantity: 1,
            reason: 'Taille incorrecte',
            comment: 'Trop petit',
        },
    ],
    images: ['https://example.com/photo-produit.jpg'],
});

// Récupérer les demandes de retour
const returns = await orderApi.getReturns({ page: 1 });

// Détails d'un retour
const returnDetails = await orderApi.getReturnDetails('return-123');

// Annuler un retour
await orderApi.cancelReturn('return-123');
```

#### Statistiques

```typescript
const stats = await orderApi.getOrderStats();

console.log(stats.totalOrders); // Nombre total de commandes
console.log(stats.totalSpent); // Montant total dépensé
console.log(stats.averageOrderValue); // Panier moyen
console.log(stats.ordersByStatus); // { pending: 2, shipped: 5, delivered: 10 }

// Produits fréquemment commandés
const frequent = await orderApi.getFrequentlyOrdered(10);

// Vérifier si un produit a été acheté
const hasBought = await orderApi.hasOrderedProduct('product-123');
if (hasBought) {
    console.log('Vous avez déjà acheté ce produit');
}
```

### addressApi

Service pour la gestion des adresses.

```typescript
import { addressApi } from '@/services/order.service';

// Récupérer toutes les adresses
const addresses = await addressApi.getUserAddresses();

// Créer une adresse
const newAddress = await addressApi.createAddress({
    firstName: 'John',
    lastName: 'Doe',
    address1: '123 Rue du Commerce',
    city: 'Paris',
    postalCode: '75001',
    country: 'FR',
    phone: '+33 1 23 45 67 89',
    isDefault: true,
});

// Mettre à jour une adresse
await addressApi.updateAddress('address-123', {
    phone: '+33 6 12 34 56 78',
});

// Supprimer une adresse
await addressApi.deleteAddress('address-123');

// Définir comme adresse par défaut
await addressApi.setDefaultAddress('address-456');

// Récupérer l'adresse par défaut
const defaultAddress = await addressApi.getDefaultAddress();

// Valider une adresse
const validation = await addressApi.validateAddress({
    address1: '123 Rue Inexistante',
    city: 'Paris',
    postalCode: '75001',
    country: 'FR',
});

if (!validation.valid) {
    console.log('Adresse invalide :', validation.errors);
    console.log('Suggestions :', validation.suggestions);
}
```

---

## ⚙️ Instruction 10.6 — Configuration Marque Blanche

### configApi

Service pour la configuration de l'application (marque blanche).

#### Configuration complète

```typescript
import { configApi } from '@/services/config.service';

const config = await configApi.getConfig();

console.log(config.brand); // Nom, logo, couleurs
console.log(config.features); // Feature flags
console.log(config.localization); // Langues, devises
console.log(config.payment); // Méthodes de paiement
console.log(config.shipping); // Méthodes de livraison
```

#### Configuration de la marque

```typescript
const brandConfig = await configApi.getBrandConfig();

console.log(brandConfig.name); // Nom de la marque
console.log(brandConfig.logo); // URL du logo
console.log(brandConfig.colors); // { primary, secondary, accent, ... }
console.log(brandConfig.contact); // Email, téléphone, adresse
console.log(brandConfig.social); // Réseaux sociaux
```

#### Feature Flags

```typescript
const features = await configApi.getFeatureFlags();

if (features.enableWishlist) {
    // Afficher la fonctionnalité wishlist
}

if (features.enableReviews) {
    // Afficher les avis
}

if (features.maintenanceMode) {
    // Afficher la page de maintenance
}

// Vérifier une fonctionnalité spécifique
const chatEnabled = await configApi.isFeatureEnabled('enableChat');
```

#### Localisation

```typescript
const localization = await configApi.getLocalizationConfig();

console.log(localization.defaultLocale); // 'fr'
console.log(localization.supportedLocales); // ['fr', 'en', 'es', 'de']
console.log(localization.currency); // 'EUR'

// Récupérer les traductions
const translations = await configApi.getTranslations('fr');
console.log(translations['common.add_to_cart']); // 'Ajouter au panier'

// Devises supportées
const currencies = await configApi.getSupportedCurrencies();
// [{ code: 'EUR', symbol: '€', rate: 1 }, { code: 'USD', symbol: '$', rate: 1.1 }]
```

#### Paiement et livraison

```typescript
// Méthodes de paiement actives
const paymentMethods = await configApi.getPaymentMethods();
// [{ id: 'card', name: 'Carte bancaire', type: 'card', enabled: true }, ...]

// Méthodes de livraison
const shippingMethods = await configApi.getShippingMethods('FR');
// [{ id: 'standard', name: 'Standard', price: 4.99, estimatedDays: '3-5', ... }]
```

#### SEO et Analytics

```typescript
// Configuration SEO
const seo = await configApi.getSeoConfig();
console.log(seo.siteName);
console.log(seo.defaultTitle);
console.log(seo.defaultDescription);

// Configuration Analytics
const analytics = await configApi.getAnalyticsConfig();
if (analytics.googleAnalytics?.enabled) {
    // Initialiser GA avec analytics.googleAnalytics.trackingId
}
```

#### Mode maintenance

```typescript
const maintenance = await configApi.checkMaintenanceMode();

if (maintenance.enabled) {
    console.log(maintenance.title); // 'Maintenance en cours'
    console.log(maintenance.message); // 'Nous revenons bientôt...'
    console.log(maintenance.estimatedEnd); // '2024-12-28T10:00:00Z'
}
```

#### Préférences utilisateur

```typescript
// Récupérer les préférences
const prefs = await configApi.getUserPreferences();
console.log(prefs.locale); // 'fr'
console.log(prefs.currency); // 'EUR'
console.log(prefs.theme); // 'light' | 'dark' | 'auto'

// Mettre à jour les préférences
await configApi.updateUserPreferences({
    locale: 'en',
    currency: 'USD',
    theme: 'dark',
    notifications: {
        email: true,
        push: false,
        orderUpdates: true,
        promotions: false,
    },
});

// Effacer le cache de configuration
configApi.clearCache();
```

#### Version de l'application

```typescript
const { version, buildDate } = await configApi.getVersion();
console.log(`v${version} (${buildDate})`);
```

---

## 🔧 Utilisation avancée

### Gestion des erreurs

Toutes les erreurs API sont automatiquement catchées et transformées en erreurs typées :

```typescript
try {
    const product = await productApi.get('invalid-id');
} catch (error) {
    if (error instanceof ApiError) {
        console.log(error.statusCode); // 404
        console.log(error.message); // 'Product not found'
        console.log(error.code); // 'PRODUCT_NOT_FOUND'
        console.log(error.validationErrors); // { field: ['error'] }
    }
}
```

### Intercepteurs personnalisés

```typescript
import { apiClient } from '@/lib/api-client';

// Les intercepteurs sont déjà configurés pour :
// - Ajouter le token d'authentification
// - Gérer les erreurs 401 (redirection vers login)
// - Logger les erreurs dans le store
// - Transformer les erreurs Axios en erreurs typées
```

### Cache stratégique

```typescript
// Services avec cache activé :
// - productApi : 10 minutes
// - categoryApi : 30 minutes
// - brandApi : 1 heure
// - configApi : 1 heure

// Services sans cache :
// - authApi (données sensibles)
// - cartApi (données temps réel)
// - orderApi (données temps réel)
```

### TypeScript

Tous les services sont entièrement typés :

```typescript
import { Product, Order, Cart, User, Category, Brand } from '@/services';

// Les types sont automatiquement inférés
const product: Product = await productApi.get('123');
const orders: Order[] = await orderApi.getUserOrders();
```

---

## 📚 Bonnes pratiques

### 1. Toujours utiliser try/catch

```typescript
try {
    const product = await productApi.get(id);
} catch (error) {
    // Gérer l'erreur (afficher notification, redirection, etc.)
}
```

### 2. Utiliser les hooks personnalisés

```typescript
import { useApiError } from '@/hooks/useErrors';

function ProductPage({ id }: { id: string }) {
    const { data, loading, error } = useApiError(
        async () => await productApi.get(id),
        [id]
    );

    if (loading) return <Spinner />;
    if (error) return <ErrorDisplay error={error} />;
    return <ProductDetails product={data} />;
}
```

### 3. Invalider le cache après mutation

```typescript
// Le cache est automatiquement invalidé après :
// - create()
// - update()
// - delete()

// Pour invalider manuellement :
productApi.invalidateCache();
categoryApi.invalidateCache('/categories/123');
```

### 4. Utiliser le retry pour les opérations critiques

```typescript
const order = await orderApi.withRetry(
    () => orderApi.createOrder(data),
    { maxRetries: 3 }
);
```

### 5. Pagination côté serveur

```typescript
const [page, setPage] = useState(1);
const [products, setProducts] = useState<Product[]>([]);

useEffect(() => {
    const fetchProducts = async () => {
        const result = await productApi.getPaginated({ page, limit: 24 });
        setProducts(result.data);
    };
    fetchProducts();
}, [page]);
```

---

## 🧪 Tests

### Exemple de test unitaire

```typescript
import { productApi } from '@/services/catalog.service';

describe('ProductApiService', () => {
    it('should fetch product by id', async () => {
        const product = await productApi.get('product-123');
        expect(product).toBeDefined();
        expect(product.id).toBe('product-123');
    });

    it('should handle 404 errors', async () => {
        await expect(productApi.get('invalid-id')).rejects.toThrow(ApiError);
    });
});
```

---

## Changelog

### v1.0.0 - 2024-12
- ✅ BaseApiService avec CRUD complet
- ✅ Auth API (login, register, 2FA, social)
- ✅ Catalog API (produits, catégories, marques)
- ✅ Cart API (panier, coupons, shipping)
- ✅ Order API (commandes, tracking, retours)
- ✅ Config API (marque blanche, feature flags)
- ✅ Cache et retry automatiques
- ✅ TypeScript strict
- ✅ Documentation complète
