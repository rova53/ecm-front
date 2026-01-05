# Architecture Documentation

## 🎯 Principes d'architecture

### 1. Separation of Concerns (SoC)

Le projet suit le principe de séparation des préoccupations :

- **Présentation** (`src/components/`, `src/app/`) : Interface utilisateur et routing
- **Logique métier** (`src/features/`) : Fonctionnalités organisées par domaine
- **Services** (`src/services/`) : Communication avec les APIs externes
- **État** (`src/store/`) : Gestion de l'état global de l'application
- **Utilitaires** (`src/utils/`, `src/lib/`) : Fonctions réutilisables

### 2. Feature-Based Architecture

Pour une meilleure scalabilité, organisez le code par fonctionnalité dans `src/features/` :

```
src/features/
├── products/
│   ├── components/         # Composants spécifiques aux produits
│   │   ├── ProductCard.tsx
│   │   └── ProductList.tsx
│   ├── hooks/              # Hooks spécifiques
│   │   └── useProducts.ts
│   ├── services/           # Services API
│   │   └── product.service.ts
│   ├── types/              # Types TypeScript
│   │   └── product.types.ts
│   └── index.ts            # Export public de la feature
│
├── cart/
│   ├── components/
│   ├── hooks/
│   ├── store/
│   └── index.ts
│
└── auth/
    ├── components/
    ├── hooks/
    ├── services/
    └── index.ts
```

**Avantages** :
- Code isolé et facile à maintenir
- Tests plus simples
- Réutilisation facilitée
- Onboarding des nouveaux développeurs simplifié

### 3. Component Patterns

#### Composants Présentationnels vs Conteneurs

**Composants Présentationnels** (Dumb Components) :
```typescript
// src/components/ui/Button.tsx
interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
```

**Composants Conteneurs** (Smart Components) :
```typescript
// src/features/products/components/ProductList.tsx
export function ProductList() {
  const { products, loading } = useProducts();

  if (loading) return <Loader />;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### 4. Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                     User Interface                       │
│                   (React Components)                     │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    Custom Hooks                          │
│          (useProducts, useCart, useAuth)                 │
└─────────────────────────────────────────────────────────┘
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
┌───────────────────────┐   ┌───────────────────────┐
│   Global State        │   │    API Services       │
│   (Zustand Stores)    │   │   (HTTP Requests)     │
└───────────────────────┘   └───────────────────────┘
                                        │
                                        ▼
                            ┌───────────────────────┐
                            │   Backend API         │
                            │   (REST / GraphQL)    │
                            └───────────────────────┘
```

### 5. State Management Strategy

#### État Local (useState, useReducer)
Pour un état limité à un composant :
```typescript
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

#### État Global (Zustand)
Pour un état partagé entre plusieurs composants :
```typescript
// src/store/cart.store.ts
export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (product) => set((state) => ({
    items: [...state.items, { product, quantity: 1 }]
  })),
}));
```

#### État Serveur (React Query - optionnel)
Pour les données du serveur avec cache :
```typescript
function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productService.getAll(),
  });
}
```

### 6. Error Handling

#### Client-side
```typescript
// src/lib/api-client.ts
this.client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirection vers login
      window.location.href = '/login';
    }
    
    // Logger l'erreur
    console.error('API Error:', error);
    
    return Promise.reject(error);
  }
);
```

#### Component-level
```typescript
function ProductList() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    productService.getAll()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <ErrorMessage message={error} />;
  // ...
}
```

### 7. Performance Optimization

#### Code Splitting
```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />,
});
```

#### Memoization
```typescript
import { memo, useMemo, useCallback } from 'react';

export const ProductCard = memo(({ product }: Props) => {
  const formattedPrice = useMemo(
    () => formatPrice(product.price),
    [product.price]
  );

  const handleClick = useCallback(() => {
    addToCart(product);
  }, [product]);

  return (/* ... */);
});
```

### 8. Testing Strategy

```
┌─────────────────────────────────────────────┐
│         Testing Pyramid                      │
├─────────────────────────────────────────────┤
│                  E2E Tests                   │ ← Peu de tests
│              (Playwright, Cypress)           │
├─────────────────────────────────────────────┤
│             Integration Tests                │ ← Tests modérés
│         (Testing Library + MSW)              │
├─────────────────────────────────────────────┤
│              Unit Tests                      │ ← Beaucoup de tests
│          (Jest, Vitest)                      │
└─────────────────────────────────────────────┘
```

**Exemple de test** :
```typescript
// src/components/ui/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('should render with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 📐 Design Patterns

### 1. Custom Hooks Pattern
Encapsuler la logique réutilisable :
```typescript
// src/hooks/useDebounce.ts
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
```

### 2. Compound Components Pattern
Pour des composants complexes avec plusieurs parties :
```typescript
// Usage
<Select>
  <Select.Trigger>Choose option</Select.Trigger>
  <Select.Options>
    <Select.Option value="1">Option 1</Select.Option>
    <Select.Option value="2">Option 2</Select.Option>
  </Select.Options>
</Select>
```

### 3. Render Props Pattern
Pour partager la logique entre composants :
```typescript
<DataFetcher url="/api/products">
  {({ data, loading, error }) => (
    loading ? <Loader /> : <ProductList products={data} />
  )}
</DataFetcher>
```

### 4. Higher-Order Component (HOC)
Pour ajouter des fonctionnalités à des composants :
```typescript
export function withAuth<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AuthComponent(props: P) {
    const { user, loading } = useAuth();
    
    if (loading) return <Loader />;
    if (!user) return <Redirect to="/login" />;
    
    return <Component {...props} />;
  };
}
```

## 🔐 Security Best Practices

1. **Validation des entrées** : Toujours valider côté client ET serveur
2. **XSS Protection** : React échappe automatiquement, mais attention à `dangerouslySetInnerHTML`
3. **CSRF Protection** : Utiliser des tokens CSRF
4. **Authentification sécurisée** : Tokens HTTP-only cookies
5. **HTTPS** : Toujours en production
6. **Pas de secrets côté client** : Ne jamais exposer de clés API

## 📊 Monitoring & Analytics

Intégrer des outils de monitoring :
- **Sentry** : Tracking des erreurs
- **Google Analytics** : Analyse du trafic
- **Vercel Analytics** : Performance

```typescript
// src/lib/analytics.ts
export const analytics = {
  track: (event: string, properties?: Record<string, any>) => {
    if (config.features.enableAnalytics) {
      // Envoyer à votre service d'analytics
    }
  },
};
```

---

Cette architecture garantit un code **maintenable**, **scalable** et **performant** ! 🚀
