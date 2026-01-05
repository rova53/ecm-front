# Header Component - Documentation

## Vue d'ensemble

Le composant Header constitue la navigation principale du site e-commerce. Il offre une expérience responsive complète avec un menu de catégories, une barre de recherche, un accès au compte utilisateur et un panier avec badge de comptage.

## Architecture

### Structure des composants

```
Header (principal)
├── SearchBar       (Barre de recherche)
├── CartButton      (Bouton panier avec badge)
├── UserMenu        (Menu utilisateur / Connexion)
├── CategoryMenu    (Menu des catégories - desktop)
└── MobileMenu      (Menu mobile - sidebar)
```

### Fichiers

- `src/components/layout/Header.tsx` - Composant principal
- `src/components/layout/Header.module.css` - Styles du header
- `src/components/layout/header/SearchBar.tsx` - Composant de recherche
- `src/components/layout/header/CartButton.tsx` - Bouton panier
- `src/components/layout/header/UserMenu.tsx` - Menu utilisateur
- `src/components/layout/header/CategoryMenu.tsx` - Navigation catégories
- `src/components/layout/header/MobileMenu.tsx` - Menu mobile

## Fonctionnalités

### 1. **Mode Sticky (optionnel)**

Le header peut être collé en haut de la page lors du scroll :

```tsx
<Header sticky={true} /> // Mode sticky activé (défaut)
<Header sticky={false} /> // Mode sticky désactivé
```

En mode sticky, une ombre apparaît après 20px de scroll pour améliorer la visibilité.

### 2. **Barre supérieure (Top Bar)**

- Affiche un message promotionnel
- Liens rapides (Contact, Aide)
- Masquée sur mobile pour économiser l'espace

### 3. **Logo dynamique**

Utilise le composant `Logo` qui s'adapte automatiquement au thème configuré.

### 4. **Navigation par catégories**

Le `CategoryMenu` affiche 7 catégories avec icônes :
- ✨ Nouveautés
- 🏷️ Promotions
- 💻 Électronique
- 👕 Mode
- 🏠 Maison
- ⚽ Sports
- 💄 Beauté

**Personnalisation** : Modifier le tableau `categories` dans `CategoryMenu.tsx`

### 5. **Barre de recherche**

La `SearchBar` offre :
- Champ de recherche avec icône
- Bouton de validation
- Bouton d'effacement (si texte saisi)
- Redirection vers `/products?search={query}`
- Masquée sur mobile (accessible via le menu mobile)

### 6. **Bouton panier**

Le `CartButton` :
- Affiche un badge avec le nombre d'articles
- Se connecte au store Zustand (`useCartStore`)
- Badge rouge avec comptage (max 99+)
- Version compacte sur mobile (icône seule)

### 7. **Menu utilisateur**

Le `UserMenu` propose deux modes :

**Non connecté** :
```tsx
<Link href="/login">
  <Icon /> Connexion
</Link>
```

**Connecté** :
- Avatar avec initiale
- Dropdown avec :
  - Mon profil
  - Mes commandes
  - Mes favoris
  - Paramètres
  - Déconnexion

> ⚠️ **Note** : L'authentification est à implémenter. Actuellement, `isAuthenticated = false` en dur.

### 8. **Menu mobile**

Le `MobileMenu` offre :
- Overlay semi-transparent
- Sidebar gauche (85% largeur, max 400px)
- Animation de slide-in
- Navigation complète :
  - Catégories
  - Mon compte
  - Aide
- Fermeture automatique au clic d'un lien
- Blocage du scroll du body quand ouvert

## Responsive Design

### Desktop (> 1024px)
- Menu catégories visible
- Barre de recherche complète
- Actions complètes (labels visibles)

### Tablet (768px - 1024px)
- Menu catégories masqué (accessible via mobile menu)
- Barre de recherche réduite (max 400px)

### Mobile (< 768px)
- Top bar masquée
- Bouton hamburger visible
- Barre de recherche masquée (accessible dans mobile menu)
- Actions en mode icône seul
- Menu mobile sidebar

## Breakpoints CSS

```css
@media (max-width: 1024px) { /* Tablet */ }
@media (max-width: 768px)  { /* Mobile */ }
```

## Intégration

### Dans le layout racine

```tsx
// src/app/layout.tsx
import { Header } from '@/components/layout/Header';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          <Header sticky={true} />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Avec gestion du sticky

```tsx
// Désactiver le sticky sur certaines pages
export default function SpecialPage() {
  return (
    <>
      <Header sticky={false} />
      {/* Contenu */}
    </>
  );
}
```

## Variables CSS utilisées

Le header utilise les variables CSS du système de theming :

```css
--color-background      /* Fond principal */
--color-primary         /* Couleur principale */
--color-text            /* Texte principal */
--color-text-on-primary /* Texte sur fond primaire */
--color-text-secondary  /* Texte secondaire */
--color-border          /* Bordures */
--color-background-alt  /* Fond alternatif (hover) */
--color-accent          /* Couleur d'accent (badge) */
--color-danger          /* Couleur de danger (déconnexion) */
--color-primary-light   /* Primary transparent (focus) */
--border-radius-md      /* Arrondi moyen */
--border-radius-lg      /* Arrondi large */
```

## État et Gestion

### État local

```tsx
const [isScrolled, setIsScrolled] = useState(false);      // Sticky scroll
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Menu mobile
```

### Store Zustand

```tsx
// CartButton utilise le store pour le comptage
const { getTotalItems } = useCartStore();
const itemCount = getTotalItems();
```

## Accessibilité

- Labels ARIA sur les boutons (`aria-label`, `aria-expanded`)
- Navigation au clavier
- Focus visible sur les éléments interactifs
- Contrastes de couleurs respectés

## Animations

- **Sticky scroll** : Transition douce de l'ombre (0.3s)
- **Dropdown** : Animation `slideDown` (0.2s)
- **Mobile menu** : `slideInLeft` (0.3s) + `fadeIn` overlay (0.3s)
- **Hover states** : Transitions 0.2s sur tous les éléments interactifs

## Personnalisation

### Modifier les catégories

```tsx
// src/components/layout/header/CategoryMenu.tsx
const categories = [
  { name: 'Ma catégorie', href: '/products?category=custom', icon: '🎨' },
  // ...
];
```

### Ajouter des liens dans le top bar

```tsx
// Header.tsx
<div className={styles.topBarLinks}>
  <Link href="/promo">Promotions</Link>
  <Link href="/blog">Blog</Link>
</div>
```

### Changer le message promotionnel

```tsx
<p className={styles.topBarText}>
  🎉 Votre message personnalisé ici
</p>
```

## TODO / Améliorations futures

- [ ] Implémenter la vraie logique d'authentification
- [ ] Ajouter un sous-menu déroulant pour les catégories
- [ ] Implémenter l'autocomplétion de recherche
- [ ] Ajouter une recherche vocale
- [ ] Internationaliser les textes (i18n)
- [ ] Ajouter un mode sombre
- [ ] Implémenter un mega-menu pour les catégories complexes

## Exemple d'utilisation complète

```tsx
import { Header } from '@/components/layout/Header';

export default function HomePage() {
  return (
    <>
      <Header sticky={true} />
      <main>
        {/* Votre contenu */}
      </main>
    </>
  );
}
```

## Notes de performance

- Le header utilise `'use client'` car il nécessite des hooks React (`useState`, `useEffect`)
- Les composants enfants sont également Client Components
- Le store Zustand est persist avec localStorage
- Les animations sont optimisées avec CSS plutôt que JavaScript

## Support navigateurs

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024
