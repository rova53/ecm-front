# Système de Theming Marque Blanche - Guide de démarrage rapide

## ✅ Ce qui a été mis en place

### 1. Architecture complète du theming

- **Types TypeScript** : Interfaces détaillées pour le thème ([theme.types.ts](../src/types/theme.types.ts))
- **Configuration par défaut** : Thème de fallback ([theme.config.ts](../src/config/theme.config.ts))
- **Service API** : Communication avec le backend ([theme.service.ts](../src/services/theme.service.ts))
- **Context React** : Gestion d'état global du thème ([ThemeContext.tsx](../src/contexts/ThemeContext.tsx))
- **Provider** : Application automatique du thème ([ThemeProvider.tsx](../src/components/providers/ThemeProvider.tsx))
- **Hook useTheme** : Accès facile au thème dans les composants
- **CSS Variables** : Système complet de variables CSS pour la personnalisation
- **Composant Logo** : Logo dynamique basé sur le thème
- **Composant Button** : Exemple de composant thématisé
- **Page de démonstration** : Visualisation de tous les éléments thématisés

### 2. Personnalisation disponible

✅ **Logo** (principal et alternatif)
✅ **Favicon** (changement dynamique)
✅ **Couleurs** (16+ couleurs personnalisables)
✅ **Typographies** (polices, tailles, poids)
✅ **Arrondis** (border-radius)
✅ **Ombres** (box-shadow)

## 🚀 Comment utiliser

### Dans les composants React

```typescript
import { useTheme } from '@/hooks/useTheme';

export function MyComponent() {
  const { theme } = useTheme();
  return <div>{theme.name}</div>;
}
```

### Dans les CSS/SCSS

```css
.my-element {
  color: var(--color-primary);
  background: var(--color-background);
  border-radius: var(--border-radius-md);
  box-shadow: var(--box-shadow-lg);
}
```

### Logo dynamique

```typescript
import { Logo } from '@/components/ui/Logo';

<Logo />
<Logo variant="alt" width={200} />
```

## 🎨 Voir la démo

Lancez le projet et visitez : `/theme-example`

## 📖 Documentation complète

Consultez [THEMING.md](./THEMING.md) pour la documentation complète.

## 🔧 Configuration de l'API

Le système s'attend à recevoir un thème depuis :

```
GET /theme/active
```

Réponse attendue : voir [theme.types.ts](../src/types/theme.types.ts)

Si l'API n'est pas disponible, le thème par défaut est utilisé automatiquement.

## 📝 Prochaines étapes recommandées

1. Créer l'endpoint API backend `/theme/active`
2. Créer une interface d'administration pour modifier le thème
3. Ajouter plus de composants thématisés (Cards, Inputs, etc.)
4. Implémenter la prévisualisation en temps réel des changements

---

**Le système est opérationnel et prêt à l'emploi ! 🎉**
