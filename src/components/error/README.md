# Error Handling System

Système centralisé et robuste de gestion des erreurs pour l'application.

## 📁 Structure

```
src/
├── store/
│   └── error.store.ts              # Store Zustand centralisé
├── utils/
│   └── error-handler.ts            # Utilitaires et classes d'erreurs
├── components/error/
│   ├── ErrorBoundary.tsx           # React Error Boundary
│   ├── ErrorDisplay.tsx            # Composants d'affichage
│   ├── ErrorDisplay.module.css     # Styles
│   └── index.ts                    # Exports
├── hooks/
│   └── useErrors.ts                # 8 hooks personnalisés
└── lib/
    └── api-client.ts               # Intercepteurs API intégrés
```

## 🚀 Quick Start

### 1. Gestion basique d'erreur

```tsx
import { useErrorHandler } from '@/hooks/useErrors';
import { ErrorDisplay } from '@/components/error';

function MyComponent() {
    const { error, setError, clearError } = useErrorHandler();
    
    const handleAction = async () => {
        try {
            await someApiCall();
        } catch (err) {
            setError(err);
        }
    };
    
    return (
        <>
            {error && <ErrorDisplay error={error} onDismiss={clearError} />}
            <button onClick={handleAction}>Action</button>
        </>
    );
}
```

### 2. Appel API simplifié

```tsx
import { useApiError } from '@/hooks/useErrors';

function ProductList() {
    const { execute, loading, error, data } = useApiError();
    
    useEffect(() => {
        execute(() => apiClient.get('/products'));
    }, []);
    
    if (loading) return <Spinner />;
    if (error) return <ErrorDisplay error={error} />;
    return <ProductGrid products={data} />;
}
```

### 3. Error Boundary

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

## 🔧 Fonctionnalités

### Store d'Erreurs

- ✅ Centralisation de toutes les erreurs
- ✅ Historique et statistiques
- ✅ Types d'erreurs: `api`, `validation`, `network`, `auth`, `unknown`
- ✅ Niveaux de sévérité: `low`, `medium`, `high`, `critical`
- ✅ Auto-nettoyage après 5 minutes
- ✅ Redux DevTools integration

### Classes d'Erreurs

```typescript
import { ApiError, NetworkError, ValidationError } from '@/utils/error-handler';

throw new ApiError('Not found', 404);
throw new NetworkError();
throw new ValidationError('Invalid email', 'email');
```

### Hooks Disponibles

| Hook | Usage |
|------|-------|
| `useErrorHandler` | Gestion basique d'erreurs |
| `useApiError` | Appels API avec loading/error/data |
| `useRetry` | Retry automatique (max 3 tentatives) |
| `useValidationErrors` | Validation de formulaire |
| `useErrorListener` | Écoute des erreurs du store |
| `useErrorStats` | Statistiques d'erreurs |
| `useTimeout` | Timeout automatique |

### Composants UI

- **ErrorDisplay** - Affichage inline/block/toast
- **ErrorPage** - Page d'erreur complète
- **ErrorList** - Liste d'erreurs
- **ErrorBoundary** - Capturer les erreurs React

## 📖 Documentation

Consultez [docs/ERROR_HANDLING.md](../../../docs/ERROR_HANDLING.md) pour :

- Guides d'utilisation complets
- Exemples détaillés
- Bonnes pratiques
- Tests
- Dépannage

## 🎯 Démo

Voir la page de démonstration : `/demo/error-handling`

```bash
# Lancer le serveur de développement
yarn dev

# Visiter http://localhost:3000/demo/error-handling
```

## 🔗 Intégrations

Le système est automatiquement intégré avec :

- **API Client** - Tous les appels API gèrent automatiquement les erreurs
- **Notification Store** - Affichage automatique de notifications
- **Auth Store** - Gestion des erreurs d'authentification (401/403)

## ⚠️ Important

- Les erreurs sont automatiquement loggées en développement
- En production, utiliser `logErrorToService()` pour envoyer vers un service externe (Sentry, etc.)
- Les Error Boundaries capturent uniquement les erreurs de rendu React
- Pour les erreurs async/event handlers, utiliser les hooks

## 🧪 Exemples d'Usage

### Retry automatique

```tsx
const { execute, retryCount } = useRetry(
    () => apiClient.get('/products'),
    { maxRetries: 3, delay: 1000 }
);
```

### Validation formulaire

```tsx
const { setFieldError, getFieldError, hasFieldError } = useValidationErrors();

if (!email.includes('@')) {
    setFieldError('email', 'Email invalide');
}
```

### Error Boundary avec fallback

```tsx
<ErrorBoundary
    fallback={(error, reset) => (
        <div>
            <h1>Erreur: {error.message}</h1>
            <button onClick={reset}>Réessayer</button>
        </div>
    )}
>
    <MyComponent />
</ErrorBoundary>
```

---

**Voir aussi** :
- [STATE_MANAGEMENT.md](../../../docs/STATE_MANAGEMENT.md) - Gestion d'état
- [API Documentation](../../../docs/API.md) - API client
