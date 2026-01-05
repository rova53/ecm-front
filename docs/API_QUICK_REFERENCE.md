# API Services - Quick Reference

## 🚀 Import rapide

```typescript
// Services
import { authApi } from '@/services/auth.service';
import { productApi, categoryApi, brandApi } from '@/services/catalog.service';
import { cartApi } from '@/services/cart.service';
import { orderApi, addressApi } from '@/services/order.service';
import { configApi } from '@/services/config.service';

// Types
import type { 
    Product, Category, Brand,
    Cart, Order, User,
    ApiResponse, PaginatedResponse 
} from '@/types';
```

## 📋 Cheat Sheet

### Authentication

```typescript
// Login
const { user, tokens } = await authApi.login({ email, password });

// Register
const { user, tokens } = await authApi.register({ email, password, passwordConfirm, name, acceptTerms: true });

// Forgot password
await authApi.forgotPassword({ email });

// Reset password
await authApi.resetPassword({ token, password, passwordConfirm });

// Get profile
const user = await authApi.getProfile();

// Refresh token
const tokens = await authApi.refreshToken(refreshToken);
```

### Products

```typescript
// Get by ID
const product = await productApi.get(id);

// Get by slug
const product = await productApi.getBySlug(slug);

// Search with filters
const result = await productApi.searchProducts({
    search: 'shoes',
    filters: { minPrice: 50, maxPrice: 200, brands: ['Nike'] },
    page: 1,
    limit: 24,
});

// Featured products
const featured = await productApi.getFeaturedProducts(8);

// Similar products
const similar = await productApi.getSimilarProducts(productId, 4);
```

### Categories

```typescript
// All categories (tree)
const tree = await categoryApi.getTree();

// Root categories
const roots = await categoryApi.getRootCategories();

// By slug
const category = await categoryApi.getBySlug(slug);

// Breadcrumb
const breadcrumb = await categoryApi.getBreadcrumb(categoryId);
```

### Cart

```typescript
// Get cart
const cart = await cartApi.getCart();

// Add item
const cart = await cartApi.addItem({ productId, quantity });

// Update quantity
const cart = await cartApi.updateItem(itemId, { quantity });

// Remove item
const cart = await cartApi.removeItem(itemId);

// Clear cart
await cartApi.clearCart();

// Apply coupon
const cart = await cartApi.applyCoupon(code);

// Validate stock
const validation = await cartApi.validateStock();
```

### Orders

```typescript
// Create order
const order = await orderApi.createOrder({
    items: [{ productId, quantity }],
    shippingAddressId,
    shippingMethodId,
    paymentMethodId,
});

// Get user orders
const orders = await orderApi.getUserOrders({ page: 1, limit: 10 });

// Get by order number
const order = await orderApi.getByOrderNumber(orderNumber);

// Track order
const tracking = await orderApi.trackOrder(orderNumber);

// Cancel order
await orderApi.cancelOrder(orderId, reason);

// Download invoice
const pdfBlob = await orderApi.downloadInvoice(orderId);
```

### Addresses

```typescript
// Get all addresses
const addresses = await addressApi.getUserAddresses();

// Create address
const address = await addressApi.createAddress({
    firstName, lastName, address1, city, postalCode, country, phone
});

// Set default
await addressApi.setDefaultAddress(addressId);

// Delete
await addressApi.deleteAddress(addressId);
```

### Configuration

```typescript
// Get full config
const config = await configApi.getConfig();

// Get brand config
const brand = await configApi.getBrandConfig();

// Get feature flags
const features = await configApi.getFeatureFlags();

// Check feature
const enabled = await configApi.isFeatureEnabled('enableWishlist');

// Get translations
const translations = await configApi.getTranslations('fr');

// Get user preferences
const prefs = await configApi.getUserPreferences();

// Update preferences
await configApi.updateUserPreferences({ locale: 'en', theme: 'dark' });
```

## 🔧 Pagination

```typescript
const result = await service.getPaginated({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    filters: { /* ... */ },
});

// Result structure:
{
    data: T[],
    pagination: {
        page: number,
        limit: number,
        total: number,
        totalPages: number,
        hasNext: boolean,
        hasPrev: boolean,
    }
}
```

## 🎯 Error Handling

```typescript
import { ApiError, NetworkError } from '@/utils/error-handler';

try {
    const data = await service.get(id);
} catch (error) {
    if (error instanceof ApiError) {
        console.log(error.statusCode); // 404, 500, etc.
        console.log(error.message);
        console.log(error.code); // Error code from API
        console.log(error.validationErrors); // Field errors
    } else if (error instanceof NetworkError) {
        console.log('Network error');
    }
}
```

## 🔄 Cache

```typescript
// Cache is automatic for:
// - productApi: 10 minutes
// - categoryApi: 30 minutes
// - brandApi: 1 hour
// - configApi: 1 hour

// Manually invalidate cache
service.invalidateCache();
service.invalidateCache('/products'); // Pattern
```

## ♻️ Retry

```typescript
// Automatic retry for 5xx errors
const result = await service.withRetry(
    () => service.get(id),
    { 
        maxRetries: 3,
        retryDelay: 1000,
        retryableStatuses: [408, 429, 500, 502, 503, 504]
    }
);
```

## 📊 Response Types

```typescript
// Standard API response
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    errors?: Record<string, string[]>;
    meta?: Record<string, unknown>;
}

// Paginated response
interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}
```

## 🌐 Base Service

Create custom services by extending BaseApiService:

```typescript
import { BaseApiService } from '@/services/api.service';

interface MyResource {
    id: string;
    name: string;
}

class MyService extends BaseApiService<MyResource> {
    constructor() {
        super('/my-endpoint', true, 10 * 60 * 1000);
    }
    
    // Add custom methods
    async customMethod() {
        return this.get('custom-path');
    }
}

export const myService = new MyService();
```

## 🔐 Authentication Flow

```typescript
// 1. Login
const { user, tokens } = await authApi.login({ email, password });
localStorage.setItem('accessToken', tokens.accessToken);
localStorage.setItem('refreshToken', tokens.refreshToken);

// 2. Use token (automatic via interceptor)
const products = await productApi.getAll();

// 3. Refresh when expired
const newTokens = await authApi.refreshToken(refreshToken);
localStorage.setItem('accessToken', newTokens.accessToken);

// 4. Logout
await authApi.logout();
localStorage.removeItem('accessToken');
localStorage.removeItem('refreshToken');
```

## 🛒 Shopping Flow

```typescript
// 1. Browse products
const products = await productApi.searchProducts({ page: 1 });

// 2. View product
const product = await productApi.getBySlug(slug);

// 3. Add to cart
const cart = await cartApi.addItem({ productId, quantity });

// 4. Apply coupon
await cartApi.applyCoupon('PROMO20');

// 5. Checkout
const order = await orderApi.createOrder({ /* ... */ });

// 6. Track order
const tracking = await orderApi.trackOrder(order.orderNumber);
```

## 📱 Real-time Updates

```typescript
// Poll for cart updates
setInterval(async () => {
    const cart = await cartApi.getCart();
    updateUI(cart);
}, 30000); // Every 30s

// Poll for order status
const pollOrderStatus = async (orderId: string) => {
    const order = await orderApi.getOrderDetails(orderId);
    if (order.status === 'delivered') {
        clearInterval(intervalId);
    }
};

const intervalId = setInterval(() => pollOrderStatus(orderId), 60000);
```

## 🧪 Testing

```typescript
import { productApi } from '@/services/catalog.service';

describe('Product API', () => {
    it('should fetch product', async () => {
        const product = await productApi.get('123');
        expect(product.id).toBe('123');
    });
    
    it('should handle errors', async () => {
        await expect(productApi.get('invalid')).rejects.toThrow();
    });
});
```

## 📖 Full Documentation

See [API_INTEGRATION.md](./API_INTEGRATION.md) for complete documentation.

## 🎨 Examples

See [examples.service.ts](../services/examples.service.ts) for real-world integration examples.
