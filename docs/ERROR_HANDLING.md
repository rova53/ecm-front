# Gestion des Erreurs - Documentation

## Vue d'ensemble

Ce projet implémente un système centralisé et robuste de gestion des erreurs API et UX, avec :
- **Store d'erreurs global** (Zustand)
- **Intercepteurs API** automatiques
- **Error Boundary React** pour capturer les erreurs
- **Composants UI** pour afficher les erreurs
- **Hooks personnalisés** pour simplifier la gestion

## Architecture

```
src/
├── store/
│   └── error.store.ts         # Store Zustand centralisé
├── utils/
│   └── error-handler.ts       # Utilitaires de gestion d'erreurs
├── components/error/
│   ├── ErrorBoundary.tsx      # Boundary React
│   ├── ErrorDisplay.tsx       # Composants d'affichage
│   ├── ErrorDisplay.module.css
│   └── index.ts
├── hooks/
│   └── useErrors.ts           # Hooks personnalisés
└── lib/
    └── api-client.ts          # Client API avec intercepteurs
```

---

## Store d'Erreurs

### Types d'erreurs

```typescript
type ErrorType = 'api' | 'validation' | 'network' | 'auth' | 'unknown';
type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';
```

### Utilisation du store

```tsx
import { useErrorStore } from '@/store/error.store';

function MyComponent() {
    const { addError, errors, clearError } = useErrorStore();
    
    // Ajouter une erreur
    const errorId = addError({
        message: 'Erreur lors du chargement',
        type: 'api',
        severity: 'medium',
    });
    
    // Récupérer les erreurs non résolues
    const unresolvedErrors = useErrorStore((state) => 
        state.getUnresolvedErrors()
    );
    
    // Marquer comme résolue
    useErrorStore.getState().markAsResolved(errorId);
}
```

### Méthodes du store

| Méthode | Description |
|---------|-------------|
| `addError()` | Ajouter une erreur générique |
| `addApiError()` | Ajouter une erreur API avec status code |
| `addValidationError()` | Ajouter une erreur de validation |
| `addNetworkError()` | Ajouter une erreur réseau |
| `addAuthError()` | Ajouter une erreur d'authentification |
| `removeError(id)` | Supprimer une erreur |
| `clearAllErrors()` | Effacer toutes les erreurs |
| `markAsResolved(id)` | Marquer comme résolue |
| `getErrorById(id)` | Récupérer par ID |
| `getErrorsByType(type)` | Filtrer par type |
| `getUnresolvedErrors()` | Erreurs non résolues |
| `getStats()` | Statistiques d'erreurs |

---

## Utilitaires d'Erreurs

### Classes d'erreurs

```typescript
import { ApiError, NetworkError, ValidationError } from '@/utils/error-handler';

// Erreur API avec status HTTP
throw new ApiError('Produit introuvable', 404, 'NOT_FOUND');

// Erreur réseau
throw new NetworkError('Impossible de contacter le serveur');

// Erreur de validation
throw new ValidationError('Email invalide', 'email');
```

### Gestion centralisée

```tsx
import { handleError } from '@/utils/error-handler';

try {
    await apiClient.post('/endpoint', data);
} catch (error) {
    // Ajoute automatiquement au store + affiche notification
    handleError(error, {
        showNotification: true,
        context: 'ProductForm',
    });
}
```

### Wrapper API avec gestion d'erreurs

```tsx
import { withErrorHandling } from '@/utils/error-handler';

const fetchProducts = async () => {
    return await withErrorHandling(
        () => apiClient.get('/products'),
        {
            showNotification: true,
            context: 'ProductList',
            onError: (err) => console.error(err),
        }
    );
};
```

---

## Error Boundary

### Utilisation basique

```tsx
import { ErrorBoundary } from '@/components/error';

function App() {
    return (
        <ErrorBoundary>
            <MyComponent />
        </ErrorBoundary>
    );
}
```

### Avec fallback personnalisé

```tsx
<ErrorBoundary
    fallback={(error, reset) => (
        <div>
            <h1>Oups ! 😕</h1>
            <p>{error.message}</p>
            <button onClick={reset}>Réessayer</button>
        </div>
    )}
>
    <MyComponent />
</ErrorBoundary>
```

### Avec callback d'erreur

```tsx
<ErrorBoundary
    onError={(error, errorInfo) => {
        // Log vers un service externe
        logErrorToService(error, errorInfo);
    }}
>
    <MyComponent />
</ErrorBoundary>
```

### Reset avec dépendances

```tsx
const [userId, setUserId] = useState('123');

<ErrorBoundary resetKeys={[userId]}>
    <UserProfile userId={userId} />
</ErrorBoundary>
// Reset automatique si userId change
```

---

## Composants d'Affichage

### ErrorDisplay (inline)

```tsx
import { ErrorDisplay } from '@/components/error';

<ErrorDisplay
    error={{
        id: '1',
        message: 'Impossible de charger le produit',
        type: 'api',
        severity: 'medium',
        timestamp: Date.now(),
    }}
    variant="inline"
    onDismiss={() => clearError()}
    onRetry={() => refetch()}
/>
```

### ErrorPage (page complète)

```tsx
import { ErrorPage } from '@/components/error';
import { useRouter } from 'next/navigation';

<ErrorPage
    title="Erreur 404"
    message="Page introuvable"
    onRetry={() => window.location.reload()}
    onGoHome={() => router.push('/')}
/>
```

### ErrorList (liste d'erreurs)

```tsx
import { ErrorList } from '@/components/error';
import { useErrorStore } from '@/store/error.store';

const errors = useErrorStore((state) => state.getUnresolvedErrors());

<ErrorList
    errors={errors}
    onDismiss={(id) => clearError(id)}
    onRetry={(id) => retryError(id)}
    showDetails={process.env.NODE_ENV === 'development'}
/>
```

---

## Hooks Personnalisés

### 1. useErrorHandler

Gestion basique des erreurs dans un composant.

```tsx
import { useErrorHandler } from '@/hooks/useErrors';

function MyComponent() {
    const { error, setError, clearError, hasError } = useErrorHandler('MyComponent');
    
    const handleSubmit = async () => {
        try {
            await apiCall();
        } catch (err) {
            setError(err);
        }
    };
    
    if (hasError) {
        return <ErrorDisplay error={error!} />;
    }
}
```

### 2. useApiError

Gestion complète des appels API avec loading/error/data.

```tsx
import { useApiError } from '@/hooks/useErrors';

function ProductList() {
    const { execute, loading, error, data } = useApiError({
        showNotification: true,
        onSuccess: (products) => console.log('Loaded:', products),
    });
    
    useEffect(() => {
        execute(() => apiClient.get('/products'));
    }, []);
    
    if (loading) return <Spinner />;
    if (error) return <ErrorDisplay error={error} />;
    
    return <div>{data?.map(...)}</div>;
}
```

### 3. useRetry

Retry automatique en cas d'erreur.

```tsx
import { useRetry } from '@/hooks/useErrors';

const { execute, retryCount, isRetrying } = useRetry(
    () => apiClient.get('/products'),
    {
        maxRetries: 3,
        delay: 1000,
        onRetry: (attempt) => console.log(`Tentative ${attempt}...`),
        onMaxRetriesReached: () => alert('Échec après 3 tentatives'),
    }
);

useEffect(() => {
    execute();
}, []);
```

### 4. useValidationErrors

Gestion des erreurs de validation de formulaire.

```tsx
import { useValidationErrors } from '@/hooks/useErrors';

const { errors, setFieldError, getFieldError, hasFieldError } = useValidationErrors();

const handleSubmit = (data) => {
    if (!data.email) {
        setFieldError('email', 'Email requis');
        return;
    }
    
    // Submit...
};

return (
    <input
        type="email"
        className={hasFieldError('email') ? 'error' : ''}
    />
    {hasFieldError('email') && (
        <span className="error">{getFieldError('email')}</span>
    )}
);
```

### 5. useErrorListener

Écouter les erreurs du store en temps réel.

```tsx
import { useErrorListener } from '@/hooks/useErrors';

function ErrorNotifier() {
    const apiErrors = useErrorListener('api');
    
    return (
        <div>
            {apiErrors.length > 0 && (
                <ErrorList errors={apiErrors} />
            )}
        </div>
    );
}
```

### 6. useTimeout

Timeout automatique pour les opérations longues.

```tsx
import { useTimeout } from '@/hooks/useErrors';

const { execute, loading, error } = useTimeout(
    () => apiClient.get('/slow-endpoint'),
    5000, // 5 secondes max
    {
        onTimeout: () => alert('Opération trop longue'),
    }
);
```

---

## Intégration API Client

Le client API (`api-client.ts`) intègre automatiquement la gestion d'erreurs :

```typescript
// Automatique pour tous les appels API
const products = await apiClient.get('/products');
// ✅ Erreurs HTTP transformées en ApiError
// ✅ Erreurs réseau transformées en NetworkError
// ✅ Ajoutées automatiquement au store d'erreurs
// ✅ Notifications affichées si nécessaire
```

### Intercepteurs configurés

- **Request** : Ajoute le token d'authentification
- **Response** : 
  - Transforme les erreurs Axios en erreurs typées
  - Log dans le store d'erreurs
  - Gère les 401 (déconnexion automatique)
  - Crée des instances ApiError/NetworkError

---

## Exemples d'Utilisation

### Exemple complet - Formulaire de produit

```tsx
import { useApiError } from '@/hooks/useErrors';
import { useValidationErrors } from '@/hooks/useErrors';
import { ErrorDisplay } from '@/components/error';

function ProductForm() {
    const { execute, loading, error } = useApiError({
        showNotification: true,
        onSuccess: () => router.push('/products'),
    });
    
    const {
        errors: validationErrors,
        setFieldError,
        hasFieldError,
        getFieldError,
    } = useValidationErrors();
    
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        // Validation locale
        if (!formData.get('name')) {
            setFieldError('name', 'Nom requis');
            return;
        }
        
        // Appel API
        await execute(() => 
            apiClient.post('/products', Object.fromEntries(formData))
        );
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {error && <ErrorDisplay error={error} />}
            
            <input
                name="name"
                className={hasFieldError('name') ? 'error' : ''}
            />
            {hasFieldError('name') && (
                <span className="error">{getFieldError('name')}</span>
            )}
            
            <button type="submit" disabled={loading}>
                {loading ? 'Envoi...' : 'Créer'}
            </button>
        </form>
    );
}
```

### Exemple - Page avec Error Boundary

```tsx
import { ErrorBoundary, ErrorPage } from '@/components/error';

function ProductsPage() {
    return (
        <ErrorBoundary
            fallback={(error, reset) => (
                <ErrorPage
                    title="Erreur lors du chargement"
                    message={error.message}
                    onRetry={reset}
                    onGoHome={() => router.push('/')}
                />
            )}
        >
            <ProductList />
        </ErrorBoundary>
    );
}
```

---

## Bonnes Pratiques

### 1. Hiérarchie des Error Boundaries

```tsx
// Root layout
<ErrorBoundary fallback={<GlobalErrorPage />}>
    {/* Page spécifique */}
    <ErrorBoundary fallback={<PageErrorFallback />}>
        {/* Composant individuel */}
        <ErrorBoundary fallback={<ComponentError />}>
            <MyComponent />
        </ErrorBoundary>
    </ErrorBoundary>
</ErrorBoundary>
```

### 2. Erreurs spécifiques vs génériques

```tsx
// ✅ Bon - Erreur spécifique
throw new ApiError('Produit #123 introuvable', 404, 'PRODUCT_NOT_FOUND');

// ❌ Mauvais - Erreur générique
throw new Error('Erreur');
```

### 3. Contexte des erreurs

```tsx
// Ajouter du contexte pour faciliter le debugging
handleError(error, {
    context: 'ProductForm.handleSubmit',
    showNotification: true,
});
```

### 4. Retry stratégique

```tsx
// Retry seulement pour les erreurs réseau/serveur
if (isRetryableError(error)) {
    await retry();
}
```

### 5. Messages utilisateur clairs

```tsx
// ✅ Message clair et actionnable
'Impossible de charger les produits. Vérifiez votre connexion.'

// ❌ Message technique
'Error: ECONNREFUSED 127.0.0.1:3000'
```

---

## Logging et Monitoring

### En développement

- Logs automatiques dans la console
- Redux DevTools activés
- Stack traces visibles
- Détails d'erreur complets

### En production

```typescript
import { logErrorToService } from '@/utils/error-handler';

// Envoyer vers Sentry, LogRocket, etc.
logErrorToService(error, {
    userId: user.id,
    page: window.location.pathname,
    timestamp: new Date().toISOString(),
});
```

---

## Tests

### Tester un Error Boundary

```tsx
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from '@/components/error';

const ThrowError = () => {
    throw new Error('Test error');
};

test('affiche le fallback en cas d\'erreur', () => {
    render(
        <ErrorBoundary>
            <ThrowError />
        </ErrorBoundary>
    );
    
    expect(screen.getByText(/Une erreur est survenue/i)).toBeInTheDocument();
});
```

### Tester useApiError

```tsx
import { renderHook, waitFor } from '@testing-library/react';
import { useApiError } from '@/hooks/useErrors';

test('gère les erreurs API', async () => {
    const { result } = renderHook(() => useApiError());
    
    await result.current.execute(() => 
        Promise.reject(new ApiError('Error', 500))
    );
    
    await waitFor(() => {
        expect(result.current.error).toBeDefined();
        expect(result.current.error?.type).toBe('api');
    });
});
```

---

## Dépannage

### Erreur non capturée

Si une erreur n'est pas capturée par l'Error Boundary :
- Vérifier qu'elle est levée dans le rendu (pas dans un event handler)
- Utiliser `useErrorHandler` pour les erreurs asynchrones

### Notifications d'erreur en double

```tsx
// Désactiver les notifications automatiques
handleError(error, { showNotification: false });
```

### Erreurs persistantes

```tsx
// Nettoyer les erreurs après résolution
useErrorStore.getState().clearAllErrors();
```

---

## Ressources

- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [Axios Interceptors](https://axios-http.com/docs/interceptors)
- [Error Handling Best Practices](https://kentcdodds.com/blog/use-react-error-boundary-to-handle-errors-in-react)

---

## Changelog

### v1.0.0 - 2024
- ✅ Store d'erreurs centralisé (Zustand)
- ✅ Classes d'erreurs typées (ApiError, NetworkError, ValidationError)
- ✅ Error Boundary React avec fallback
- ✅ Composants UI (ErrorDisplay, ErrorPage, ErrorList)
- ✅ Hooks personnalisés (8 hooks)
- ✅ Intégration API client avec intercepteurs
- ✅ Documentation complète
