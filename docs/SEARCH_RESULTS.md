# 📄 Page Résultats de Recherche

## Vue d'ensemble

La page de résultats de recherche offre une expérience utilisateur complète avec filtrage avancé, gestion intelligente du cas zéro résultat, et suggestions alternatives.

## Fonctionnalités

### ✅ Filtres actifs visibles
- **Badges interactifs** : Chaque filtre actif est affiché comme un badge supprimable
- **Bouton "Tout effacer"** : Supprime tous les filtres d'un coup
- **Icônes descriptives** : Chaque type de filtre a son icône unique
- **Suppression individuelle** : Clic sur ✕ pour supprimer un filtre spécifique

### 🔍 Gestion du cas zéro résultat

#### Informations affichées
- Message clair expliquant l'absence de résultats
- Suggestions d'amélioration de la recherche
- Terme de recherche mis en évidence

#### Actions proposées
1. **Supprimer les filtres** : Si des filtres sont actifs
2. **Nouvelle recherche** : Focus automatique sur la barre de recherche
3. **Retour à l'accueil** : Navigation rapide

#### Suggestions alternatives
1. **Produits populaires** : Top 4 des produits les mieux notés
2. **Navigation par catégories** : Liens directs vers les catégories principales
3. **Conseils de recherche** : Astuces pour améliorer les résultats

### 📊 Statistiques de recherche
- Nombre de résultats trouvés
- Affichage dynamique du terme recherché
- Mise à jour en temps réel selon les filtres

## Structure des composants

### 1. NoResults Component

**Fichier** : `src/components/products/NoResults.tsx`

```tsx
import { NoResults } from '@/components/products';

<NoResults
    searchQuery="casque"
    hasActiveFilters={true}
    onClearFilters={() => clearAllFilters()}
    suggestedProducts={topProducts}
    onAddToCart={handleAddToCart}
/>
```

**Props** :
- `searchQuery?` : Terme de recherche actuel
- `hasActiveFilters?` : Indique si des filtres sont actifs
- `onClearFilters?` : Callback pour supprimer tous les filtres
- `suggestedProducts?` : Produits à suggérer
- `onAddToCart?` : Callback pour ajouter un produit au panier

**Contenu affiché** :
1. Icône de recherche avec ligne vide
2. Titre avec terme de recherche
3. Suggestions d'amélioration
4. Boutons d'action (supprimer filtres, nouvelle recherche, accueil)
5. Grille de produits suggérés
6. Navigation par catégories

### 2. ActiveFilters Component

**Fichier** : `src/components/products/ActiveFilters.tsx`

```tsx
import { ActiveFilters } from '@/components/products';

<ActiveFilters
    searchQuery="gaming"
    selectedCategories={['Électronique', 'Sport']}
    selectedBrands={['Sony', 'Nike']}
    selectedPriceRange={{ min: 50, max: 200 }}
    inStockOnly={true}
    onClearAll={() => clearAll()}
    onClearSearch={() => clearSearch()}
    onRemoveCategory={(cat) => removeCategory(cat)}
    onRemoveBrand={(brand) => removeBrand(brand)}
    onClearPriceRange={() => clearPriceRange()}
    onToggleInStock={() => toggleInStock()}
/>
```

**Props** :
- `searchQuery?` : Terme de recherche à afficher
- `selectedCategories` : Liste des catégories sélectionnées
- `selectedBrands` : Liste des marques sélectionnées
- `selectedPriceRange` : Fourchette de prix { min, max }
- `inStockOnly` : Filtre "en stock uniquement"
- `onClearAll` : Callback pour tout effacer
- `onClearSearch?` : Callback pour effacer la recherche
- `onRemoveCategory` : Callback pour supprimer une catégorie
- `onRemoveBrand` : Callback pour supprimer une marque
- `onClearPriceRange` : Callback pour supprimer le filtre prix
- `onToggleInStock` : Callback pour désactiver le filtre stock

**Types de filtres affichés** :
1. 🔍 Recherche
2. 🏷️ Catégorie
3. ⭐ Marque
4. 💰 Prix
5. ✓ En stock uniquement

### 3. Page de résultats

**Fichier** : `src/app/[locale]/(public)/products/page.tsx`

La page intègre tous les composants et gère :
- Paramètres d'URL (`?search=...`)
- État des filtres
- Tri des résultats
- Pagination
- Affichage conditionnel (résultats vs zéro résultat)

## Flux utilisateur

### Scénario 1 : Résultats trouvés

```
Recherche → Résultats affichés
                ↓
    Filtres actifs visibles en haut
                ↓
    Grille de produits + pagination
```

### Scénario 2 : Aucun résultat

```
Recherche → Aucun résultat
                ↓
    État NoResults affiché
                ↓
    ┌─────────────┬──────────────┬────────────┐
    │   Supprimer  │   Nouvelle   │   Retour   │
    │   filtres    │   recherche  │   accueil  │
    └─────────────┴──────────────┴────────────┘
                ↓
    Produits populaires suggérés
                ↓
    Navigation par catégories
```

### Scénario 3 : Raffinement de recherche

```
Résultats → Ajout de filtres → Moins de résultats
                                        ↓
                            Badges de filtres actifs
                                        ↓
                        Clic sur ✕ pour supprimer
                                        ↓
                            Résultats mis à jour
```

## Styles

### NoResults.module.css

Classes principales :
- `.noResults` : Conteneur principal centré
- `.iconContainer` : Conteneur de l'icône
- `.title` : Titre avec mise en évidence du terme
- `.suggestions` : Bloc de suggestions
- `.actions` : Boutons d'action
- `.suggested` : Section produits suggérés
- `.categories` : Grille de catégories

### ActiveFilters.module.css

Classes principales :
- `.activeFilters` : Conteneur des filtres actifs
- `.header` : En-tête avec titre et bouton tout effacer
- `.filters` : Flex container des badges
- `.filter` : Badge individuel
- `.removeButton` : Bouton ✕ de suppression

## Personnalisation

### Modifier les produits suggérés

```tsx
// Dans page.tsx
const suggestedProducts = useMemo(() => {
    return mockProducts
        .filter((p) => p.rating && p.rating >= 4.5 || p.isNew)
        .slice(0, 4); // Changer 4 par le nombre souhaité
}, []);
```

### Ajouter une catégorie

```tsx
// Dans NoResults.tsx
<Link href="/products?category=nouvelle" className={styles.categoryCard}>
    <span className={styles.categoryIcon}>🎮</span>
    <span className={styles.categoryName}>Nouvelle Catégorie</span>
</Link>
```

### Modifier les suggestions de recherche

```tsx
// Dans NoResults.tsx - liste des suggestions
<ul className={styles.suggestionsList}>
    <li>Votre suggestion personnalisée</li>
    <li>Autre conseil utile</li>
    {/* ... */}
</ul>
```

### Personnaliser le message zéro résultat

```tsx
// Dans NoResults.tsx
<h2 className={styles.title}>
    {searchQuery ? (
        <>
            Votre message personnalisé pour <span>{searchQuery}</span>
        </>
    ) : (
        'Message par défaut'
    )}
</h2>
```

## Comportements avancés

### Auto-focus sur la recherche

```tsx
const handleNewSearch = () => {
    const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (searchInput) {
        searchInput.focus();
        searchInput.select(); // Sélectionne tout le texte
    }
};
```

### Suppression intelligente des filtres

```tsx
// Supprimer un filtre et revenir à la page 1
const handleFilterChange = (callback: () => void) => {
    callback();
    setCurrentPage(1);
};
```

### Formatage du prix

```tsx
const formatPriceRange = (range: { min: number; max: number }) => {
    if (range.max === Infinity) {
        return `Plus de ${range.min}€`;
    }
    return `${range.min}€ - ${range.max}€`;
};
```

## Analytics (Recommandé)

### Événements à tracker

```tsx
// Aucun résultat trouvé
analytics.track('search_no_results', {
    query: searchQuery,
    filters: { categories, brands, priceRange },
    timestamp: Date.now()
});

// Filtre supprimé
analytics.track('filter_removed', {
    filterType: 'category',
    filterValue: categoryName
});

// Nouvelle recherche depuis zéro résultat
analytics.track('new_search_from_no_results', {
    previousQuery: searchQuery
});
```

## Accessibilité

### Labels ARIA

```tsx
<button 
    onClick={onRemoveCategory}
    aria-label={`Supprimer le filtre ${category}`}
>
    <svg>...</svg>
</button>
```

### Navigation clavier

- **Tab** : Naviguer entre les filtres
- **Entrée/Espace** : Supprimer un filtre
- **Focus visible** : Bordure au focus

### Contraste

Tous les éléments respectent le ratio WCAG AA :
- Texte principal : 7:1
- Texte secondaire : 4.5:1
- Bordures : 3:1

## Performance

### Optimisations

1. **useMemo** pour les calculs coûteux
```tsx
const suggestedProducts = useMemo(() => {
    // Calcul des suggestions
}, []);
```

2. **Lazy loading** des images produits
```tsx
<img loading="lazy" src={product.imageUrl} />
```

3. **Debounce** des changements de filtres
```tsx
const debouncedFilter = useDebouncedCallback(applyFilters, 300);
```

## Tests

### Test du composant NoResults

```typescript
describe('NoResults', () => {
    it('should display search query in title', () => {
        const { getByText } = render(
            <NoResults searchQuery="gaming" />
        );
        expect(getByText(/gaming/i)).toBeInTheDocument();
    });

    it('should show clear filters button when filters are active', () => {
        const { getByText } = render(
            <NoResults hasActiveFilters={true} />
        );
        expect(getByText(/supprimer tous les filtres/i)).toBeInTheDocument();
    });

    it('should display suggested products', () => {
        const products = [mockProduct1, mockProduct2];
        const { getAllByRole } = render(
            <NoResults suggestedProducts={products} />
        );
        expect(getAllByRole('article')).toHaveLength(2);
    });
});
```

### Test du composant ActiveFilters

```typescript
describe('ActiveFilters', () => {
    it('should not render if no active filters', () => {
        const { container } = render(
            <ActiveFilters
                selectedCategories={[]}
                selectedBrands={[]}
                selectedPriceRange={null}
                inStockOnly={false}
                onClearAll={jest.fn()}
                // ...
            />
        );
        expect(container).toBeEmptyDOMElement();
    });

    it('should call onRemoveCategory when clicking remove', () => {
        const onRemove = jest.fn();
        const { getByLabelText } = render(
            <ActiveFilters
                selectedCategories={['Sport']}
                onRemoveCategory={onRemove}
                // ...
            />
        );
        fireEvent.click(getByLabelText(/supprimer sport/i));
        expect(onRemove).toHaveBeenCalledWith('Sport');
    });
});
```

## Évolutions futures

- [ ] Historique des recherches récentes
- [ ] Suggestions de recherches similaires
- [ ] Filtres sauvegardés (profil utilisateur)
- [ ] Export des résultats (PDF, CSV)
- [ ] Comparaison de produits depuis les résultats
- [ ] Alertes de prix pour les produits introuvables
- [ ] Recherche vocale depuis la page zéro résultat
- [ ] Suggestions intelligentes basées sur l'IA
- [ ] Partage de recherche (URL avec tous les filtres)

## Support

### Problèmes courants

**Q: Les filtres ne se suppriment pas**
- Vérifier que les callbacks sont bien passés
- Vérifier la mise à jour de l'état React

**Q: Les produits suggérés ne s'affichent pas**
- Vérifier que `suggestedProducts` contient des données
- Vérifier que `onAddToCart` est défini si nécessaire

**Q: Le message "aucun résultat" ne s'affiche pas**
- Vérifier que `paginatedProducts.length === 0`
- Vérifier la condition d'affichage dans la page

**Q: Les catégories ne redirigent pas correctement**
- Vérifier les URLs dans les liens
- Ajouter la locale dans les chemins
