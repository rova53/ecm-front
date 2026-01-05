# Footer Component - Documentation

## Vue d'ensemble

Le composant Footer constitue le pied de page complet du site e-commerce. Il inclut des sections pour les informations légales, l'aide client, les réseaux sociaux, l'inscription à la newsletter, les moyens de paiement acceptés et le copyright.

## Architecture

### Structure du Footer

```
Footer
├── Main Footer (4 colonnes)
│   ├── À propos + Réseaux sociaux
│   ├── Aide
│   ├── Informations légales
│   └── Newsletter + Moyens de paiement
└── Bottom Footer (Copyright + Liens)
```

### Fichiers

- `src/components/layout/Footer.tsx` - Composant principal
- `src/components/layout/Footer.module.css` - Styles du footer

## Fonctionnalités

### 1. **Section À propos**

- Logo dynamique (composant Logo réutilisé)
- Description de la boutique
- Réseaux sociaux avec icônes interactives :
  - Facebook
  - Twitter
  - Instagram
  - LinkedIn

Les liens sociaux ont des effets hover avec transformation et changement de couleur.

### 2. **Section Aide**

Navigation vers les pages d'assistance :
- Centre d'aide
- Nous contacter
- Livraison
- Retours & Échanges
- Suivi de commande
- FAQ

### 3. **Section Informations légales**

Liens vers les pages légales obligatoires :
- **Conditions générales de vente (CGV)**
- **Politique de confidentialité**
- Politique des cookies
- Mentions légales
- CGV (raccourci)

### 4. **Section Newsletter**

- Champ email avec validation
- Bouton d'envoi avec icône
- Message de confirmation après soumission
- **Trust badges** : Moyens de paiement acceptés
  - Visa 💳
  - Mastercard 💳
  - PayPal 🅿️
  - Apple Pay 🍎
  - Google Pay 🔷

### 5. **Bottom Footer**

- Copyright avec année dynamique
- Liens secondaires :
  - Plan du site
  - Accessibilité

## Responsive Design

### Desktop (> 1024px)
```
Grid: 4 colonnes (2fr | 1fr | 1fr | 1.5fr)
├── À propos (large)
├── Aide
├── Légal
└── Newsletter (large)
```

### Tablet (768px - 1024px)
```
Grid: 2 colonnes
├── À propos | Aide
└── Légal | Newsletter
```

### Mobile (< 768px)
```
Grid: 1 colonne
├── À propos
├── Aide
├── Légal
└── Newsletter
```

## Personnalisation

### Modifier les liens d'aide

```tsx
// Footer.tsx - Section Aide
<ul className={styles.linkList}>
    <li>
        <Link href="/custom-help">Votre lien personnalisé</Link>
    </li>
    {/* ... */}
</ul>
```

### Modifier les liens légaux

```tsx
// Footer.tsx - Section Informations légales
<ul className={styles.linkList}>
    <li>
        <Link href="/legal/custom">Votre page légale</Link>
    </li>
    {/* ... */}
</ul>
```

### Modifier les réseaux sociaux

```tsx
// Footer.tsx - Social Links
<a
    href="https://votre-reseau.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Nom du réseau"
>
    <svg>{/* Votre icône SVG */}</svg>
</a>
```

### Personnaliser les moyens de paiement

```tsx
// Footer.tsx - Payment Methods
<div className={styles.paymentIcon} title="Nom du moyen">
    {/* Emoji ou image */}
    💳
</div>
```

### Modifier la description

```tsx
// Footer.tsx - Description
<p className={styles.description}>
    Votre description personnalisée de la boutique.
</p>
```

## Variables CSS utilisées

Le footer utilise des variables CSS spécifiques au mode sombre :

```css
--color-background-dark   /* Fond sombre du footer (#1f2937) */
--color-text-light        /* Texte clair (#e5e7eb) */
--color-text-on-dark      /* Texte blanc sur fond sombre */
--color-primary           /* Couleur principale (hover, boutons) */
--color-primary-dark      /* Primary plus foncé (hover) */
--color-success           /* Couleur succès (message confirmation) */
--border-radius-sm        /* Petit arrondi */
--border-radius-md        /* Arrondi moyen */
```

## État et Gestion

### État local

```tsx
const [email, setEmail] = useState('');           // Email newsletter
const [isSubscribed, setIsSubscribed] = useState(false); // Message succès
```

### Soumission de la newsletter

```tsx
const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
        // TODO: Implémenter l'abonnement à la newsletter via API
        console.log('Newsletter subscription:', email);
        setIsSubscribed(true);
        setEmail('');
        setTimeout(() => setIsSubscribed(false), 3000); // Message 3s
    }
};
```

## Accessibilité

- Labels ARIA sur les liens de réseaux sociaux (`aria-label`)
- Attributs `rel="noopener noreferrer"` sur les liens externes
- Input email requis avec `required`
- Attribut `title` sur les icônes de paiement
- Contrastes de couleurs respectés (texte clair sur fond sombre)
- Navigation au clavier possible sur tous les liens

## Animations et Interactions

### Hover States

**Réseaux sociaux** :
```css
transform: translateY(-2px);    /* Élévation au survol */
background: var(--color-primary); /* Changement de couleur */
```

**Liens de navigation** :
```css
padding-left: 0.25rem;  /* Décalage vers la droite au survol */
color: #ffffff;         /* Texte blanc */
```

**Bouton newsletter** :
```css
transform: translateY(-50%) scale(1.05); /* Agrandissement */
```

### Transitions

Toutes les transitions sont fluides avec `0.2s ease`.

## Intégration

### Dans le layout racine

```tsx
// src/app/layout.tsx
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <main style={{ flex: 1 }}>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

> **Note** : Pour que le footer reste en bas de page, utilisez Flexbox avec `min-height: 100vh` et `flex: 1` sur le main.

### Avec style global

```css
/* global.css */
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}
```

## Pages légales à créer

Pour compléter le footer, créez ces pages :

```
src/app/
├── legal/
│   ├── terms/page.tsx          # Conditions générales
│   ├── privacy/page.tsx        # Politique de confidentialité
│   ├── cookies/page.tsx        # Politique des cookies
│   ├── mentions/page.tsx       # Mentions légales
│   └── cgv/page.tsx            # CGV
├── help/page.tsx               # Centre d'aide
├── contact/page.tsx            # Contact
├── shipping/page.tsx           # Livraison
├── returns/page.tsx            # Retours & Échanges
├── tracking/page.tsx           # Suivi de commande
├── faq/page.tsx                # FAQ
├── sitemap/page.tsx            # Plan du site
└── accessibility/page.tsx      # Accessibilité
```

## Exemples d'utilisation

### Footer standard

```tsx
import { Footer } from '@/components/layout/Footer';

export default function Page() {
  return (
    <>
      {/* Votre contenu */}
      <Footer />
    </>
  );
}
```

### Footer avec couleur personnalisée

```tsx
// Modifier les variables CSS dans le thème
const customTheme = {
  colorBackgroundDark: '#1a1a2e',
  colorPrimary: '#16213e',
  // ...
};
```

## TODO / Améliorations futures

- [ ] Implémenter l'API d'inscription à la newsletter
- [ ] Ajouter validation email côté serveur
- [ ] Implémenter un gestionnaire de cookies (RGPD)
- [ ] Ajouter plus de moyens de paiement (icônes SVG)
- [ ] Internationaliser les textes (i18n)
- [ ] Ajouter un sélecteur de langue dans le footer
- [ ] Implémenter un système de feedback utilisateur
- [ ] Ajouter un lien vers le chatbot/support en direct

## Structure des données

### Newsletter Subscription

```typescript
interface NewsletterSubscription {
  email: string;
  timestamp: Date;
  source: 'footer' | 'popup' | 'checkout';
}
```

### Social Links

```typescript
interface SocialLink {
  name: string;
  url: string;
  icon: JSX.Element;
  ariaLabel: string;
}
```

### Payment Method

```typescript
interface PaymentMethod {
  name: string;
  icon: string | JSX.Element;
  enabled: boolean;
}
```

## Performance

- Composant Client (`'use client'`) car utilise `useState` et `useEffect`
- Logo réutilisé depuis le composant Logo (optimisation)
- SVG inline pour les icônes (pas de requêtes HTTP)
- Emojis pour les moyens de paiement (léger, pas d'images)
- CSS Modules pour l'isolation des styles

## SEO

### Liens importants

Le footer contient des liens SEO importants :
- Pages légales (obligatoires)
- Plan du site
- Liens d'aide (améliore UX)
- Réseaux sociaux (augmente la présence en ligne)

### Structured Data (à ajouter)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "E-commerce",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": [
    "https://facebook.com/...",
    "https://twitter.com/...",
    "https://instagram.com/..."
  ]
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
