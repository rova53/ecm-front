# Système de Notifications - Documentation

## Vue d'ensemble

Le système de notifications global permet d'afficher des messages toast (succès, erreur, avertissement, info) de manière accessible et élégante. Les notifications apparaissent en haut à droite de l'écran (en bas sur mobile) avec des animations fluides et s'auto-dismissent après quelques secondes.

## Architecture

### Structure des composants

```
Notification System
├── notification.store.ts       (Store Zustand)
├── NotificationProvider.tsx    (Provider/Container)
├── Toast.tsx                   (Composant de notification)
└── Types (notification.types.ts)
```

### Fichiers

- `src/types/notification.types.ts` - Types TypeScript
- `src/store/notification.store.ts` - Store Zustand de gestion
- `src/components/ui/Toast.tsx` - Composant Toast individuel
- `src/components/providers/NotificationProvider.tsx` - Provider global
- `src/components/ui/Toast.module.css` - Styles des toasts
- `src/components/providers/NotificationProvider.module.css` - Styles du container

## Types de notifications

### 4 types disponibles

- **✓ Success** : Opération réussie (vert)
- **✗ Error** : Erreur ou échec (rouge)
- **⚠ Warning** : Avertissement (orange)
- **ℹ Info** : Information (bleu)

## Utilisation

### 1. Import du hook

```tsx
import { useNotificationStore } from '@/store/notification.store';
```

### 2. Utilisation basique

```tsx
function MyComponent() {
  const { success, error, warning, info } = useNotificationStore();

  const handleSuccess = () => {
    success('Produit ajouté au panier !');
  };

  const handleError = () => {
    error('Une erreur est survenue');
  };

  return (
    <button onClick={handleSuccess}>Ajouter au panier</button>
  );
}
```

### 3. Avec description

```tsx
success(
  'Commande confirmée',
  'Votre commande #12345 a été passée avec succès'
);

error(
  'Paiement refusé',
  'Votre carte bancaire a été refusée. Veuillez réessayer.'
);
```

### 4. Avec durée personnalisée

```tsx
// Notification qui reste 10 secondes
success('Message important', undefined, 10000);

// Notification persistante (ne s'auto-dismiss pas)
error('Erreur critique', 'Contactez le support', 0);
```

### 5. Avec action

```tsx
const { addNotification } = useNotificationStore();

addNotification('Modification enregistrée', {
  type: 'success',
  description: 'Vos changements ont été sauvegardés',
  action: {
    label: 'Voir',
    onClick: () => {
      router.push('/account/settings');
    }
  }
});
```

### 6. API complète

```tsx
const {
  // Méthodes de raccourci
  success,    // (message, description?, duration?)
  error,      // (message, description?, duration?)
  warning,    // (message, description?, duration?)
  info,       // (message, description?, duration?)
  
  // Méthode générique
  addNotification,  // (message, options)
  
  // Gestion
  removeNotification, // (id)
  clearAll,           // ()
  
  // State
  notifications      // Notification[]
} = useNotificationStore();
```

## Options avancées

### NotificationOptions

```typescript
interface NotificationOptions {
  type?: 'success' | 'error' | 'warning' | 'info';
  description?: string;
  duration?: number;        // 0 = pas d'auto-dismiss
  dismissible?: boolean;    // true par défaut
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

### Exemple complet

```tsx
addNotification('Opération réussie', {
  type: 'success',
  description: 'Les données ont été synchronisées',
  duration: 5000,
  dismissible: true,
  action: {
    label: 'Voir les détails',
    onClick: () => console.log('Action clicked')
  }
});
```

## Exemples concrets

### E-commerce : Ajout au panier

```tsx
function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  const { success } = useNotificationStore();

  const handleAddToCart = () => {
    addItem(product);
    success(
      'Produit ajouté au panier',
      `${product.name} a été ajouté à votre panier`
    );
  };

  return (
    <button onClick={handleAddToCart}>
      Ajouter au panier
    </button>
  );
}
```

### Formulaire : Validation

```tsx
function ContactForm() {
  const { success, error } = useNotificationStore();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await sendContactForm(data);
      success(
        'Message envoyé',
        'Nous vous répondrons dans les plus brefs délais'
      );
    } catch (err) {
      error(
        'Erreur d\'envoi',
        'Impossible d\'envoyer votre message. Réessayez plus tard.',
        7000 // Erreur reste 7s
      );
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Auth : Connexion

```tsx
function LoginForm() {
  const { success, error, warning } = useNotificationStore();
  const router = useRouter();

  const handleLogin = async (credentials: Credentials) => {
    try {
      const response = await login(credentials);
      
      if (response.requiresEmailVerification) {
        warning(
          'Email non vérifié',
          'Vérifiez votre boîte email pour activer votre compte'
        );
        return;
      }

      success('Connexion réussie', 'Bienvenue !');
      router.push('/account');
    } catch (err) {
      error(
        'Identifiants incorrects',
        'Vérifiez votre email et mot de passe'
      );
    }
  };

  return <form>...</form>;
}
```

### API Call : Loading state

```tsx
function DataFetcher() {
  const { info, success, error } = useNotificationStore();

  const fetchData = async () => {
    const notifId = info('Chargement en cours...', undefined, 0);

    try {
      await fetchDataFromAPI();
      removeNotification(notifId);
      success('Données chargées');
    } catch (err) {
      removeNotification(notifId);
      error('Erreur de chargement');
    }
  };

  return <button onClick={fetchData}>Charger</button>;
}
```

## Accessibilité

### Attributs ARIA

Les toasts utilisent des rôles ARIA appropriés :

```tsx
<div
  role="alert"
  aria-live="polite"      // Pour success, info, warning
  aria-live="assertive"   // Pour error (priorité haute)
  aria-atomic="true"
>
```

### Keyboard Navigation

- Les boutons sont focusables
- Bouton de fermeture avec `aria-label`
- Navigation au clavier supportée

### Screen Readers

Les notifications sont annoncées aux lecteurs d'écran :
- **Error** : `aria-live="assertive"` (interruption)
- **Autres** : `aria-live="polite"` (attente)

## Durées par défaut

```typescript
success : 5000ms (5s)
error   : 7000ms (7s) // Plus long pour les erreurs
warning : 5000ms (5s)
info    : 5000ms (5s)
```

## Animations

### Entrée (slideIn)
- Slide de la droite avec fade-in
- Durée : 300ms
- Easing : `cubic-bezier(0.4, 0, 0.2, 1)`

### Sortie (slideOut)
- Slide vers la droite avec fade-out
- Durée : 300ms

### Auto-dismiss
Les notifications se retirent automatiquement après leur durée configurée.

## Positionnement

### Desktop
- Position : `fixed` en haut à droite
- Top : `1rem`, Right : `1rem`
- Stack vertical avec gap `0.75rem`

### Mobile (< 768px)
- Position : `fixed` en bas
- Bottom : `1rem`, Left/Right : `1rem`
- Stack vertical avec gap `0.75rem`

## Personnalisation

### Couleurs par type

Les couleurs sont définies via les variables CSS :

```css
--color-success : #10b981 (vert)
--color-danger  : #ef4444 (rouge)
--color-warning : #f59e0b (orange)
--color-info    : #3b82f6 (bleu)
```

### Modifier les durées par défaut

```typescript
// notification.store.ts
success: (message, description, duration) => {
  return get().addNotification(message, {
    type: 'success',
    duration: duration !== undefined ? duration : 3000, // 3s au lieu de 5s
  });
},
```

### Changer la position

```css
/* NotificationProvider.module.css */
.container {
  top: 1rem;
  left: 1rem;  /* Position à gauche */
  right: auto;
}
```

### Ajouter un son

```tsx
// Toast.tsx
useEffect(() => {
  if (notification.type === 'success') {
    const audio = new Audio('/sounds/success.mp3');
    audio.play();
  }
}, [notification.type]);
```

## Intégration dans le layout

Le `NotificationProvider` est déjà intégré dans le layout racine :

```tsx
// src/app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          {children}
          <NotificationProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## Performance

- Store Zustand : léger et performant
- Pas de re-render global
- Animations CSS (GPU accelerated)
- Auto-cleanup des notifications

## Limitations et bonnes pratiques

### ✓ Bonnes pratiques

- Messages courts et clairs
- Une notification à la fois pour les actions similaires
- Utiliser les types appropriés
- Prévoir des actions si pertinent

### ✗ À éviter

- Trop de notifications simultanées (max 3-4)
- Messages trop longs (utiliser `description`)
- Notifications persistantes sans raison (`duration: 0`)
- Notifications pour chaque action triviale

## Dépannage

### Les notifications n'apparaissent pas

1. Vérifier que `NotificationProvider` est dans le layout
2. Vérifier l'import du store
3. Vérifier le z-index (doit être > autres éléments)

### Les animations ne fonctionnent pas

1. Vérifier que les CSS Modules sont importés
2. Vérifier les transitions CSS
3. Vérifier la compatibilité navigateur

### Les notifications se chevauchent

1. Vérifier le `gap` dans le container CSS
2. Vérifier le `max-width` des toasts

## API Reference

### useNotificationStore

```typescript
interface NotificationStore {
  notifications: Notification[];
  
  // Méthodes de raccourci
  success(message: string, description?: string, duration?: number): string;
  error(message: string, description?: string, duration?: number): string;
  warning(message: string, description?: string, duration?: number): string;
  info(message: string, description?: string, duration?: number): string;
  
  // Méthode générique
  addNotification(message: string, options?: NotificationOptions): string;
  
  // Gestion
  removeNotification(id: string): void;
  clearAll(): void;
}
```

### Notification Type

```typescript
interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  description?: string;
  duration?: number;
  dismissible?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

## Support navigateurs

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024
