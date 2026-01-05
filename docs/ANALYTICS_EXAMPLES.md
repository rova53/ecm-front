# Exemples d'intégration Analytics

Ce document contient des exemples pratiques d'intégration du système de tracking dans différentes parties de l'application.

## 1. Configuration initiale

### Layout racine

```tsx
// app/layout.tsx
import { AnalyticsProvider } from '@/contexts/AnalyticsContext';
import { CookieConsent } from '@/components/analytics';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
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

### Layout avec tracking de pages

```tsx
// app/[locale]/layout.tsx
'use client';

import { usePageTracking } from '@/hooks/usePageTracking';

export default function LocaleLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Tracking automatique des pages
    usePageTracking();

    return <>{children}</>;
}
```

## 2. Tracking E-commerce

### Page liste de produits

```tsx
// app/[locale]/products/page.tsx
'use client';

import { useEffect } from 'react';
import { EcommerceTracker } from '@/services/analytics';
import { ProductCard } from '@/components/products';

export default function ProductsPage({ searchParams }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Charger les produits
        loadProducts(searchParams).then((data) => {
            setProducts(data);

            // Tracker la vue de liste
            EcommerceTracker.trackProductListView(
                data,
                'Search Results',
                'search-results'
            );
        });
    }, [searchParams]);

    return (
        <div>
            {products.map((product, index) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    listName="Search Results"
                />
            ))}
        </div>
    );
}
```

### Composant carte produit

```tsx
// components/products/ProductCard.tsx
'use client';

import { EcommerceTracker } from '@/services/analytics';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
    product: any;
    index?: number;
    listName?: string;
}

export function ProductCard({ product, index, listName }: ProductCardProps) {
    const router = useRouter();

    const handleClick = () => {
        // Tracker le clic
        EcommerceTracker.trackProductClick(
            product,
            listName,
            undefined,
            index
        );

        // Naviguer vers la page produit
        router.push(`/products/${product.slug}`);
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();

        // Ajouter au panier
        addToCart(product, 1);

        // Tracker l'ajout
        EcommerceTracker.trackAddToCart(product, 1);
    };

    return (
        <div onClick={handleClick}>
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}€</p>
            <button onClick={handleAddToCart}>Ajouter au panier</button>
        </div>
    );
}
```

### Page détail produit

```tsx
// app/[locale]/products/[slug]/page.tsx
'use client';

import { useEffect } from 'react';
import { EcommerceTracker } from '@/services/analytics';

export default function ProductPage({ params }: { params: { slug: string } }) {
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        // Charger le produit
        loadProduct(params.slug).then((data) => {
            setProduct(data);

            // Tracker la vue produit
            EcommerceTracker.trackProductView(data);
        });
    }, [params.slug]);

    const handleAddToCart = () => {
        // Ajouter au panier
        addToCart(product, quantity);

        // Tracker l'ajout
        EcommerceTracker.trackAddToCart(product, quantity);
    };

    if (!product) return <div>Loading...</div>;

    return (
        <div>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <p>{product.price}€</p>
            <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                min={1}
            />
            <button onClick={handleAddToCart}>Ajouter au panier</button>
        </div>
    );
}
```

### Store panier avec tracking

```typescript
// store/cart.store.ts
import { create } from 'zustand';
import { EcommerceTracker } from '@/services/analytics';

interface CartItem {
    product: any;
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (product: any, quantity: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],

    addItem: (product, quantity) => {
        const existingItem = get().items.find(
            (item) => item.product.id === product.id
        );

        if (existingItem) {
            // Mettre à jour la quantité
            set((state) => ({
                items: state.items.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                ),
            }));
        } else {
            // Ajouter nouveau produit
            set((state) => ({
                items: [...state.items, { product, quantity }],
            }));
        }

        // Tracker l'ajout
        EcommerceTracker.trackAddToCart(product, quantity);
    },

    removeItem: (productId) => {
        const item = get().items.find((i) => i.product.id === productId);

        if (item) {
            // Tracker la suppression
            EcommerceTracker.trackRemoveFromCart(item.product, item.quantity);
        }

        set((state) => ({
            items: state.items.filter((i) => i.product.id !== productId),
        }));
    },

    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            get().removeItem(productId);
            return;
        }

        set((state) => ({
            items: state.items.map((item) =>
                item.product.id === productId
                    ? { ...item, quantity }
                    : item
            ),
        }));
    },

    clearCart: () => {
        set({ items: [] });
    },
}));
```

### Page panier

```tsx
// app/[locale]/cart/page.tsx
'use client';

import { useEffect } from 'react';
import { useCartStore } from '@/store/cart.store';
import { EcommerceTracker } from '@/services/analytics';

export default function CartPage() {
    const items = useCartStore((state) => state.items);

    useEffect(() => {
        if (items.length > 0) {
            // Tracker la vue du panier
            EcommerceTracker.trackViewCart(items);
        }
    }, [items]);

    const handleCheckout = () => {
        // Naviguer vers checkout
        router.push('/checkout');

        // Tracker le début du checkout
        EcommerceTracker.trackBeginCheckout(items);
    };

    return (
        <div>
            <h1>Panier</h1>
            {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
            ))}
            <button onClick={handleCheckout}>Commander</button>
        </div>
    );
}
```

### Page checkout

```tsx
// app/[locale]/checkout/page.tsx
'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cart.store';
import { EcommerceTracker } from '@/services/analytics';

export default function CheckoutPage() {
    const items = useCartStore((state) => state.items);
    const [step, setStep] = useState(1);

    const handleShippingSubmit = (shippingData) => {
        // Tracker les infos de livraison
        EcommerceTracker.trackAddShippingInfo(
            items,
            shippingData.shippingMethod
        );

        setStep(2);
    };

    const handlePaymentSubmit = (paymentData) => {
        // Tracker les infos de paiement
        EcommerceTracker.trackAddPaymentInfo(
            items,
            paymentData.paymentType
        );

        setStep(3);
    };

    const handleConfirmOrder = async (orderData) => {
        try {
            // Créer la commande
            const order = await createOrder(orderData);

            // Tracker l'achat
            EcommerceTracker.trackPurchase({
                id: order.id,
                items: items,
                total: order.total,
                tax: order.tax,
                shipping: order.shipping,
                coupon: orderData.coupon,
            });

            // Vider le panier
            useCartStore.getState().clearCart();

            // Rediriger vers confirmation
            router.push(`/order/${order.id}/confirmation`);
        } catch (error) {
            console.error('Order failed', error);
        }
    };

    return (
        <div>
            {step === 1 && <ShippingForm onSubmit={handleShippingSubmit} />}
            {step === 2 && <PaymentForm onSubmit={handlePaymentSubmit} />}
            {step === 3 && <OrderReview onConfirm={handleConfirmOrder} />}
        </div>
    );
}
```

## 3. Tracking des conversions

### Formulaire d'inscription

```tsx
// components/auth/RegisterForm.tsx
'use client';

import { ConversionTracker } from '@/services/analytics';
import { analyticsService } from '@/services/analytics';

export function RegisterForm() {
    const handleSubmit = async (data) => {
        try {
            // Créer le compte
            const user = await register(data);

            // Tracker l'inscription
            ConversionTracker.trackSignup('email');

            // Définir l'ID utilisateur
            analyticsService.setUserId(user.id);

            // Définir les propriétés utilisateur
            analyticsService.setUserProperties({
                customer_type: 'new',
                preferred_language: data.language,
            });

            router.push('/account');
        } catch (error) {
            console.error('Registration failed', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Formulaire */}
        </form>
    );
}
```

### Formulaire de connexion

```tsx
// components/auth/LoginForm.tsx
'use client';

import { ConversionTracker } from '@/services/analytics';
import { analyticsService } from '@/services/analytics';

export function LoginForm() {
    const handleSubmit = async (credentials) => {
        try {
            // Se connecter
            const user = await login(credentials);

            // Tracker la connexion
            ConversionTracker.trackLogin('email');

            // Définir l'ID utilisateur
            analyticsService.setUserId(user.id);

            // Définir les propriétés utilisateur
            analyticsService.setUserProperties({
                customer_type: user.orderCount > 0 ? 'returning' : 'new',
                lifetime_value: user.totalSpent,
            });

            router.push('/account');
        } catch (error) {
            console.error('Login failed', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Formulaire */}
        </form>
    );
}
```

### Connexion sociale

```tsx
// components/auth/SocialLogin.tsx
'use client';

import { ConversionTracker } from '@/services/analytics';

export function SocialLogin() {
    const handleGoogleLogin = async () => {
        try {
            const user = await loginWithGoogle();
            
            // Tracker avec la méthode
            ConversionTracker.trackLogin('google');
            analyticsService.setUserId(user.id);
            
            router.push('/account');
        } catch (error) {
            console.error('Google login failed', error);
        }
    };

    return (
        <div>
            <button onClick={handleGoogleLogin}>
                Continuer avec Google
            </button>
        </div>
    );
}
```

### Barre de recherche

```tsx
// components/layout/SearchBar.tsx
'use client';

import { useState } from 'react';
import { ConversionTracker } from '@/services/analytics';

export function SearchBar() {
    const [query, setQuery] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();

        // Effectuer la recherche
        const results = await searchProducts(query);

        // Tracker la recherche
        ConversionTracker.trackSearch(query, results.length);

        // Afficher les résultats
        router.push(`/products?search=${encodeURIComponent(query)}`);
    };

    return (
        <form onSubmit={handleSearch}>
            <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher..."
            />
            <button type="submit">Rechercher</button>
        </form>
    );
}
```

### Newsletter

```tsx
// components/newsletter/NewsletterForm.tsx
'use client';

import { ConversionTracker } from '@/services/analytics';

export function NewsletterForm() {
    const [email, setEmail] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // S'abonner à la newsletter
            await subscribeToNewsletter(email);

            // Tracker l'inscription
            ConversionTracker.trackNewsletterSignup('footer');

            // Afficher un message de succès
            showSuccess('Merci pour votre inscription !');
        } catch (error) {
            console.error('Newsletter subscription failed', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                required
            />
            <button type="submit">S'abonner</button>
        </form>
    );
}
```

### Wishlist

```tsx
// components/products/AddToWishlistButton.tsx
'use client';

import { ConversionTracker } from '@/services/analytics';

export function AddToWishlistButton({ product }) {
    const handleAddToWishlist = async () => {
        try {
            // Ajouter à la wishlist
            await addToWishlist(product.id);

            // Tracker l'ajout
            ConversionTracker.trackAddToWishlist(product);

            showSuccess('Ajouté à votre liste de souhaits');
        } catch (error) {
            console.error('Failed to add to wishlist', error);
        }
    };

    return (
        <button onClick={handleAddToWishlist}>
            ♥ Ajouter aux favoris
        </button>
    );
}
```

### Avis produit

```tsx
// components/products/ReviewForm.tsx
'use client';

import { useState } from 'react';
import { ConversionTracker } from '@/services/analytics';

export function ReviewForm({ productId }) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Soumettre l'avis
            await submitReview(productId, { rating, comment });

            // Tracker la soumission
            ConversionTracker.trackReviewSubmit(productId, rating);

            showSuccess('Merci pour votre avis !');
        } catch (error) {
            console.error('Failed to submit review', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Note</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                    <option value={5}>5 étoiles</option>
                    <option value={4}>4 étoiles</option>
                    <option value={3}>3 étoiles</option>
                    <option value={2}>2 étoiles</option>
                    <option value={1}>1 étoile</option>
                </select>
            </div>
            <div>
                <label>Commentaire</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                />
            </div>
            <button type="submit">Publier mon avis</button>
        </form>
    );
}
```

## 4. Déconnexion

```tsx
// components/account/LogoutButton.tsx
'use client';

import { analyticsService } from '@/services/analytics';

export function LogoutButton() {
    const handleLogout = () => {
        // Supprimer l'ID utilisateur du tracking
        analyticsService.setUserId(null);

        // Déconnecter l'utilisateur
        logout();

        router.push('/');
    };

    return <button onClick={handleLogout}>Se déconnecter</button>;
}
```

## 5. Variables d'environnement

```env
# .env.local
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=false

# .env.development
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA_DEBUG=true

# .env.production
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-YYYYYYYYYY
NEXT_PUBLIC_GA_DEBUG=false
```
