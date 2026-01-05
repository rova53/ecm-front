# Système de Theming Marque Blanche

## 📋 Vue d'ensemble

Le système de theming permet de personnaliser complètement l'apparence de l'application e-commerce pour créer une **expérience marque blanche**. Le thème est récupéré dynamiquement depuis une API et appliqué globalement via CSS variables.

## 🎨 Fonctionnalités

### Éléments personnalisables

1. **Logo**
   - Logo principal (fond clair)
   - Logo alternatif (fond sombre)
   - Dimensions personnalisables

2. **Favicon**
   - URL dynamique
   - Changement automatique au chargement

3. **Couleurs**
   - Couleurs principales (primary, secondary)
   - Couleurs de texte
   - Couleurs de fond
   - Couleurs de bordure
   - Couleurs d'état (success, warning, error, info)
   - Couleurs e-commerce (prix, remise, rupture de stock)

4. **Typographie**
   - Polices de caractères (texte, titres, monospace)
   - Tailles de police (xs à 4xl)
   - Poids de police (light à bold)
   - Hauteurs de ligne

5. **Espacements**
   - Border radius (arrondis)
   - Box shadows (ombres)

## 🏗️ Architecture

```
src/
├── types/
│   └── theme.types.ts          # Types TypeScript du thème
├── config/
│   └── theme.config.ts         # Thème par défaut
├── services/
│   └── theme.service.ts        # API service pour le thème
├── contexts/
│   └── ThemeContext.tsx        # Context React + hook useTheme
├── components/
│   ├── providers/
│   │   └── ThemeProvider.tsx   # Provider qui applique le thème
│   └── ui/
│       ├── Logo.tsx            # Composant Logo dynamique
│       ├── Button.tsx          # Exemple de composant thématisé
│       └── Button.module.css   # Styles utilisant les CSS variables
├── utils/
│   └── theme.utils.ts          # Utilitaires pour le thème
└── app/
    ├── layout.tsx              # Layout avec ThemeProvider
    └── theme-example/
        └── page.tsx            # Page d'exemple du theming
```

## 🚀 Utilisation

### 1. Configuration API

Le thème est récupéré depuis l'API :

```typescript
// GET /theme/active
{
  "id": "my-brand",
  "name": "Ma Marque",
  "logo": {
    "main": "https://cdn.example.com/logo.svg",
    "alt": "https://cdn.example.com/logo-white.svg",
    "width": 180,
    "height": 40
  },
  "favicon": {
    "url": "https://cdn.example.com/favicon.ico"
  },
  "colors": {
    "primary": "#ff6b6b",
    "primaryHover": "#ee5a52",
    // ... autres couleurs
  },
  "typography": {
    "fontFamily": "'Inter', sans-serif",
    // ... autres propriétés
  },
  "spacing": {
    "borderRadius": {
      "md": "12px"
    }
    // ... autres propriétés
  }
}
```

### 2. Utilisation dans les composants

#### Avec le hook useTheme

```typescript
import { useTheme } from '@/hooks/useTheme';

export function MyComponent() {
  const { theme, isLoading, error } = useTheme();

  if (isLoading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    <div>
      <h1>{theme.name}</h1>
      <p>Couleur primaire: {theme.colors.primary}</p>
    </div>
  );
}
```

#### Avec les CSS Variables

```css
/* Dans un fichier CSS/SCSS */
.my-button {
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  border-radius: var(--border-radius-md);
  box-shadow: var(--box-shadow-md);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
}

.my-button:hover {
  background-color: var(--color-primary-hover);
}
```

#### Avec les styles inline

```typescript
export function MyComponent() {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-background)',
        color: 'var(--color-text-primary)',
        padding: '2rem',
        borderRadius: 'var(--border-radius-lg)',
      }}
    >
      Contenu thématisé
    </div>
  );
}
```

### 3. Logo dynamique

```typescript
import { Logo } from '@/components/ui/Logo';

export function Header() {
  return (
    <header>
      {/* Logo principal */}
      <Logo />
      
      {/* Logo alternatif avec taille personnalisée */}
      <Logo variant="alt" width={200} height={50} />
    </header>
  );
}
```

### 4. Rafraîchir le thème

```typescript
import { useTheme } from '@/hooks/useTheme';

export function AdminPanel() {
  const { refreshTheme } = useTheme();

  const handleThemeUpdate = async () => {
    // Après avoir mis à jour le thème via l'API
    await updateThemeViaAPI(newThemeData);
    
    // Rafraîchir le thème dans l'application
    await refreshTheme();
  };

  return <button onClick={handleThemeUpdate}>Mettre à jour le thème</button>;
}
```

## 🎯 CSS Variables disponibles

### Couleurs

```css
--color-primary
--color-primary-hover
--color-primary-active
--color-secondary
--color-secondary-hover
--color-secondary-active

--color-text-primary
--color-text-secondary
--color-text-muted
--color-text-on-primary
--color-text-on-secondary

--color-background
--color-background-secondary
--color-background-tertiary

--color-border
--color-border-light
--color-border-dark

--color-success
--color-warning
--color-error
--color-info

--color-price
--color-discount
--color-out-of-stock
```

### Typographie

```css
--font-family
--font-family-heading
--font-family-mono

--font-size-xs
--font-size-sm
--font-size-base
--font-size-lg
--font-size-xl
--font-size-2xl
--font-size-3xl
--font-size-4xl

--font-weight-light
--font-weight-normal
--font-weight-medium
--font-weight-semibold
--font-weight-bold

--line-height-tight
--line-height-normal
--line-height-relaxed
```

### Espacements

```css
--border-radius-none
--border-radius-sm
--border-radius-md
--border-radius-lg
--border-radius-xl
--border-radius-full

--box-shadow-none
--box-shadow-sm
--box-shadow-md
--box-shadow-lg
--box-shadow-xl
```

## 📚 Exemples d'utilisation

### Exemple 1 : Card produit thématisée

```typescript
import styles from './ProductCard.module.css';

export function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />
      <h3 className={styles.title}>{product.name}</h3>
      <p className={styles.price}>{product.price}€</p>
      <button className={styles.addButton}>Ajouter au panier</button>
    </div>
  );
}
```

```css
/* ProductCard.module.css */
.card {
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow-md);
  padding: 1rem;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: var(--box-shadow-lg);
}

.title {
  color: var(--color-text-primary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  font-family: var(--font-family-heading);
}

.price {
  color: var(--color-price);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
}

.addButton {
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  border: none;
  border-radius: var(--border-radius-md);
  padding: 0.75rem 1.5rem;
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.addButton:hover {
  background-color: var(--color-primary-hover);
}
```

### Exemple 2 : Gestion d'erreur de chargement

```typescript
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/Button';

export function MyPage() {
  const { theme, isLoading, error, refreshTheme } = useTheme();

  if (isLoading) {
    return (
      <div className="loading-container">
        <p>Chargement du thème...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p style={{ color: 'var(--color-error)' }}>
          Erreur de chargement du thème: {error}
        </p>
        <Button onClick={refreshTheme}>Réessayer</Button>
      </div>
    );
  }

  return (
    <div>
      {/* Votre contenu */}
    </div>
  );
}
```

## 🔧 Configuration avancée

### Thème par défaut (fallback)

Le thème par défaut est défini dans [theme.config.ts](../src/config/theme.config.ts) et est utilisé si :
- L'API ne répond pas
- Aucun thème n'est configuré
- Une erreur survient lors du chargement

### Personnalisation du ThemeProvider

Vous pouvez passer un thème initial au provider :

```typescript
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { customTheme } from './custom-theme';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider initialTheme={customTheme}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## 🎨 Page de démonstration

Visitez `/theme-example` pour voir tous les éléments thématisés en action.

## 🔐 Administration (TODO)

Pour l'administration du thème, créer une interface permettant de :
- Modifier les couleurs via un color picker
- Uploader les logos et favicon
- Prévisualiser les changements en temps réel
- Sauvegarder les modifications via l'API

---

**Le système de theming est maintenant opérationnel et prêt pour votre marque blanche ! 🎨**
