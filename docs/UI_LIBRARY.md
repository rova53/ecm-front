# Bibliothèque UI - Documentation

## Vue d'ensemble

Bibliothèque complète de composants UI réutilisables qui suivent le système de thème dynamique. Tous les composants utilisent les variables CSS du thème pour assurer une cohérence visuelle parfaite.

## Composants disponibles

### 1. Button

Bouton avec variants, tailles, états de chargement et icônes.

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `loading`: boolean
- `fullWidth`: boolean
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- + toutes les props HTML button

**Exemples:**
```tsx
import { Button } from '@/components/ui';

// Basic
<Button>Cliquez-moi</Button>

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Loading state
<Button loading>Chargement...</Button>

// With icons
<Button leftIcon={<Icon />}>Avec icône</Button>
<Button rightIcon={<Icon />}>Suivant</Button>

// Full width
<Button fullWidth>Pleine largeur</Button>
```

### 2. Input

Champ de saisie texte avec label, erreurs, helper text et icônes.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode
- `fullWidth`: boolean
- `inputSize`: 'sm' | 'md' | 'lg'
- + toutes les props HTML input

**Exemples:**
```tsx
import { Input } from '@/components/ui';

// Basic
<Input placeholder="Entrez votre nom" />

// With label
<Input label="Email" type="email" required />

// With error
<Input 
  label="Mot de passe" 
  type="password"
  error="Mot de passe trop court"
/>

// With helper text
<Input 
  label="Username"
  helperText="Minimum 3 caractères"
/>

// With icons
<Input 
  leftIcon={<SearchIcon />}
  placeholder="Rechercher..."
/>

<Input 
  type="password"
  rightIcon={<EyeIcon />}
/>

// Full width
<Input fullWidth label="Nom complet" />

// Sizes
<Input inputSize="sm" />
<Input inputSize="md" />
<Input inputSize="lg" />
```

### 3. Textarea

Zone de texte multiligne.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `fullWidth`: boolean
- `resize`: 'none' | 'vertical' | 'horizontal' | 'both'
- + toutes les props HTML textarea

**Exemples:**
```tsx
import { Textarea } from '@/components/ui';

<Textarea 
  label="Message"
  placeholder="Votre message..."
  rows={5}
/>

<Textarea 
  label="Description"
  error="Trop court"
  resize="vertical"
/>
```

### 4. Select

Menu déroulant.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `options`: SelectOption[]
- `placeholder`: string
- `fullWidth`: boolean
- + toutes les props HTML select

**Exemples:**
```tsx
import { Select } from '@/components/ui';

const options = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español', disabled: true }
];

<Select 
  label="Langue"
  options={options}
  placeholder="Choisissez une langue"
/>

<Select
  options={options}
  error="Sélection requise"
  fullWidth
/>
```

### 5. Checkbox

Case à cocher.

**Props:**
- `label`: string
- `error`: string
- + toutes les props HTML input[type="checkbox"]

**Exemples:**
```tsx
import { Checkbox } from '@/components/ui';

<Checkbox label="J'accepte les conditions" />

<Checkbox 
  label="Newsletter"
  defaultChecked
/>

<Checkbox 
  label="Obligatoire"
  error="Ce champ est requis"
/>
```

### 6. Radio & RadioGroup

Boutons radio groupés.

**Props Radio:**
- `label`: string (requis)
- + toutes les props HTML input[type="radio"]

**Props RadioGroup:**
- `error`: string

**Exemples:**
```tsx
import { Radio, RadioGroup } from '@/components/ui';

<RadioGroup error="Sélection requise">
  <Radio name="size" value="s" label="Small" />
  <Radio name="size" value="m" label="Medium" />
  <Radio name="size" value="l" label="Large" />
</RadioGroup>
```

### 7. Switch

Interrupteur on/off.

**Props:**
- `label`: string
- `size`: 'sm' | 'md' | 'lg'
- + toutes les props HTML input[type="checkbox"]

**Exemples:**
```tsx
import { Switch } from '@/components/ui';

<Switch label="Notifications" />

<Switch 
  label="Mode sombre"
  defaultChecked
/>

<Switch size="sm" label="Petit" />
<Switch size="md" label="Moyen" />
<Switch size="lg" label="Grand" />
```

### 8. Card

Carte conteneur avec header, content, footer.

**Card Props:**
- `variant`: 'default' | 'bordered' | 'elevated'
- `padding`: 'none' | 'sm' | 'md' | 'lg'

**CardHeader Props:**
- `title`: string
- `subtitle`: string
- `actions`: ReactNode

**Exemples:**
```tsx
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui';

// Basic
<Card>
  <CardContent>
    Contenu de la carte
  </CardContent>
</Card>

// Complete
<Card variant="elevated">
  <CardHeader 
    title="Titre"
    subtitle="Sous-titre"
    actions={<Button size="sm">Action</Button>}
  />
  <CardContent>
    Lorem ipsum dolor sit amet...
  </CardContent>
  <CardFooter>
    <Button variant="outline">Annuler</Button>
    <Button>Valider</Button>
  </CardFooter>
</Card>

// Variants
<Card variant="default">...</Card>
<Card variant="bordered">...</Card>
<Card variant="elevated">...</Card>

// Padding
<Card padding="none">...</Card>
<Card padding="sm">...</Card>
<Card padding="md">...</Card>
<Card padding="lg">...</Card>
```

### 9. Modal

Fenêtre modale avec overlay.

**Props:**
- `isOpen`: boolean (requis)
- `onClose`: () => void (requis)
- `title`: string
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full'
- `closeOnOverlayClick`: boolean (défaut: true)
- `closeOnEscape`: boolean (défaut: true)
- `showCloseButton`: boolean (défaut: true)

**Exemples:**
```tsx
import { Modal, ModalFooter, Button } from '@/components/ui';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Ouvrir la modale
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Titre de la modale"
        size="md"
      >
        <p>Contenu de la modale</p>
        
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Annuler
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Confirmer
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

// Sizes
<Modal size="sm">...</Modal>
<Modal size="md">...</Modal>
<Modal size="lg">...</Modal>
<Modal size="xl">...</Modal>
<Modal size="full">...</Modal>

// Options
<Modal 
  closeOnOverlayClick={false}
  closeOnEscape={false}
  showCloseButton={false}
>
  ...
</Modal>
```

### 10. Loader

Indicateur de chargement (spinner).

**Props:**
- `size`: 'sm' | 'md' | 'lg'
- `color`: string

**Exemples:**
```tsx
import { Loader } from '@/components/ui';

<Loader />

<Loader size="sm" />
<Loader size="md" />
<Loader size="lg" />

<Loader color="#ff0000" />
```

### 11. Breadcrumb

Fil d'Ariane de navigation.

**Props:**
- `items`: BreadcrumbItem[] (requis)
- `separator`: ReactNode

**BreadcrumbItem:**
- `label`: string
- `href`: string (optionnel pour le dernier item)

**Exemples:**
```tsx
import { Breadcrumb } from '@/components/ui';

const items = [
  { label: 'Accueil', href: '/' },
  { label: 'Produits', href: '/products' },
  { label: 'Électronique', href: '/products/electronics' },
  { label: 'Smartphone XYZ' }
];

<Breadcrumb items={items} />

// Custom separator
<Breadcrumb 
  items={items}
  separator={<span>→</span>}
/>
```

### 12. Badge

Badge/étiquette.

**Props:**
- `variant`: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'
- `size`: 'sm' | 'md' | 'lg'
- `dot`: boolean

**Exemples:**
```tsx
import { Badge } from '@/components/ui';

<Badge>Nouveau</Badge>

// Variants
<Badge variant="primary">Primary</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Succès</Badge>
<Badge variant="warning">Attention</Badge>
<Badge variant="danger">Erreur</Badge>
<Badge variant="info">Info</Badge>

// Sizes
<Badge size="sm">Petit</Badge>
<Badge size="md">Moyen</Badge>
<Badge size="lg">Grand</Badge>

// Dot variant (point coloré)
<Badge dot variant="success" />
```

## Variables CSS du thème

Tous les composants utilisent ces variables CSS :

```css
/* Couleurs */
--color-primary
--color-secondary
--color-text
--color-text-secondary
--color-text-on-primary
--color-background
--color-background-alt
--color-border
--color-success
--color-warning
--color-danger
--color-info
--color-primary-light  /* Pour les focus states */

/* Bordures */
--border-radius-sm
--border-radius-md
--border-radius-lg

/* Typographie */
--font-family
--font-weight-medium
```

## Import centralisé

Tous les composants peuvent être importés depuis un seul endroit :

```tsx
import { 
  Button, 
  Input, 
  Textarea,
  Select,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Modal,
  ModalFooter,
  Loader,
  Breadcrumb,
  Badge
} from '@/components/ui';
```

## Formulaire complet - Exemple

```tsx
import { 
  Input, 
  Textarea, 
  Select, 
  Checkbox, 
  Radio, 
  RadioGroup,
  Switch,
  Button 
} from '@/components/ui';

function ContactForm() {
  return (
    <form>
      <Input 
        label="Nom"
        placeholder="Votre nom"
        required
        fullWidth
      />

      <Input 
        label="Email"
        type="email"
        required
        fullWidth
      />

      <Select
        label="Sujet"
        options={[
          { value: 'support', label: 'Support' },
          { value: 'sales', label: 'Ventes' },
          { value: 'other', label: 'Autre' }
        ]}
        placeholder="Choisissez un sujet"
        fullWidth
      />

      <Textarea
        label="Message"
        placeholder="Votre message..."
        rows={5}
        required
        fullWidth
      />

      <RadioGroup>
        <Radio name="priority" value="low" label="Basse priorité" />
        <Radio name="priority" value="normal" label="Normale" />
        <Radio name="priority" value="high" label="Haute priorité" />
      </RadioGroup>

      <Checkbox label="Recevoir une copie par email" />
      
      <Switch label="M'abonner à la newsletter" />

      <Button type="submit" fullWidth>
        Envoyer le message
      </Button>
    </form>
  );
}
```

## Accessibilité

Tous les composants respectent les standards d'accessibilité :

- Labels associés aux champs (`htmlFor`, `id`)
- Attributs ARIA appropriés (`aria-label`, `aria-required`, etc.)
- Navigation au clavier
- Focus visible (`focus-visible`)
- Lecteurs d'écran supportés
- Contrastes de couleurs respectés

## Support navigateurs

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024
