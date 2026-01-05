# 🚀 Guide de Démarrage Rapide - Recherche & Résultats

## Utilisation de base

### 1. Rechercher des produits

```tsx
// La barre de recherche est automatiquement intégrée dans le Header
import { Header } from '@/components/layout';

<Header />
```

L'utilisateur peut :
- Taper dans la recherche → voir suggestions en temps réel
- Cliquer sur une suggestion → aller directement au produit
- Appuyer sur Entrée → voir tous les résultats

### 2. Afficher les résultats

La page `/products` gère automatiquement :
- `?search=terme` → affichage des résultats filtrés
- Filtres latéraux (catégories, marques, prix)
- Tri des résultats
- Pagination

### 3. Cas zéro résultat

Automatiquement géré avec :
- Message explicite
- Suggestions d'amélioration
- Produits populaires
- Navigation par catégories

---

## Composants disponibles

### NoResults

```tsx
import { NoResults } from '@/components/products';

<NoResults
    searchQuery="casque gaming"
    hasActiveFilters={true}
    onClearFilters={() => clearFilters()}
    suggestedProducts={popularProducts}
    onAddToCart={addToCart}
/>
```

### ActiveFilters

```tsx
import { ActiveFilters } from '@/components/products';

<ActiveFilters
    searchQuery="gaming"
    selectedCategories={['Électronique']}
    selectedBrands={['Sony']}
    selectedPriceRange={{ min: 50, max: 200 }}
    inStockOnly={true}
    onClearAll={clearAll}
    onRemoveCategory={removeCategory}
    onRemoveBrand={removeBrand}
    onClearPriceRange={clearPrice}
    onToggleInStock={toggleStock}
/>
```

### SearchResultsHeader

```tsx
import { SearchResultsHeader } from '@/components/products';

<SearchResultsHeader
    searchQuery="laptop"
    totalResults={42}
    currentPage={1}
    totalPages={5}
    itemsPerPage={9}
/>
```

---

## Personnalisation rapide

### Modifier le nombre de produits suggérés

```tsx
// Dans page.tsx
const suggestedProducts = useMemo(() => {
    return mockProducts
        .filter((p) => p.rating && p.rating >= 4.5)
        .slice(0, 6); // Changer ici
}, []);
```

### Ajouter une catégorie dans NoResults

```tsx
// Dans NoResults.tsx
<Link href="/products?category=gaming" className={styles.categoryCard}>
    <span className={styles.categoryIcon}>🎮</span>
    <span className={styles.categoryName}>Gaming</span>
</Link>
```

### Modifier le délai de debounce

```tsx
// Dans SearchBar.tsx
debounceRef.current = setTimeout(async () => {
    // recherche...
}, 500); // Modifier ici (en ms)
```

---

## Exemples d'utilisation

### Exemple 1 : Page de recherche simple

```tsx
'use client';

import { useState } from 'react';
import { NoResults, ActiveFilters } from '@/components/products';

export default function SearchPage() {
    const [results, setResults] = useState([]);
    const [filters, setFilters] = useState({
        categories: [],
        brands: []
    });

    return (
        <div>
            <ActiveFilters
                selectedCategories={filters.categories}
                selectedBrands={filters.brands}
                onClearAll={() => setFilters({ categories: [], brands: [] })}
                onRemoveCategory={(cat) => removeCategory(cat)}
                onRemoveBrand={(brand) => removeBrand(brand)}
            />

            {results.length === 0 ? (
                <NoResults 
                    hasActiveFilters={filters.categories.length > 0}
                    onClearFilters={() => setFilters({ categories: [], brands: [] })}
                />
            ) : (
                <ProductGrid products={results} />
            )}
        </div>
    );
}
```

### Exemple 2 : Hook de recherche personnalisé

```tsx
import { useSearch } from '@/hooks';

function MySearchComponent() {
    const { query, setQuery, results, isLoading } = useSearch({
        debounceTime: 400,
        maxResults: 8
    });

    return (
        <div>
            <input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher..."
            />
            
            {isLoading && <Spinner />}
            
            {results.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
```

---

## URLs de recherche

### Format

```
/products?search=terme&category=cat&sort=price-asc
```

### Paramètres supportés

| Param | Valeur | Exemple |
|-------|--------|---------|
| `search` | Terme de recherche | `?search=casque` |
| `category` | Nom de catégorie | `?category=sport` |
| `sort` | Option de tri | `?sort=price-asc` |

### Exemples

```bash
# Recherche simple
/products?search=laptop

# Recherche + catégorie
/products?search=gaming&category=électronique

# Recherche + tri
/products?search=casque&sort=price-desc

# Multiple filtres
/products?search=smartphone&category=électronique&sort=rating
```

---

## FAQ Rapide

**Q: Comment désactiver l'auto-complétion ?**
```tsx
// Dans SearchBar.tsx, commenter ou retirer le useEffect qui fait la recherche
```

**Q: Comment changer le nombre de résultats par page ?**
```tsx
// Dans page.tsx
const ITEMS_PER_PAGE = 12; // Changer cette valeur
```

**Q: Comment ajouter un nouveau type de filtre ?**
1. Ajouter l'état dans `page.tsx`
2. Ajouter le badge dans `ActiveFilters.tsx`
3. Ajouter le callback de suppression

**Q: Comment personnaliser le message "aucun résultat" ?**
```tsx
// Dans NoResults.tsx, modifier la section title
<h2 className={styles.title}>
    Votre message personnalisé
</h2>
```

---

## Commandes utiles

```bash
# Développement
yarn dev

# Build de production
yarn build

# Vérifier les erreurs
yarn lint

# Tests (si configurés)
yarn test
```

---

## Checklist d'intégration

- [x] SearchBar dans le Header
- [x] Page products avec paramètre ?search
- [x] Composant NoResults
- [x] Composant ActiveFilters  
- [x] Composant SearchResultsHeader
- [x] Hook useSearch exporté
- [x] Documentation complète
- [ ] Tests unitaires (optionnel)
- [ ] Tests E2E (optionnel)
- [ ] Analytics tracking (optionnel)

---

## Support

- 📖 [Documentation complète](./SEARCH_RESULTS.md)
- 🔍 [Guide de recherche](./SEARCH.md)
- 📊 [Récapitulatif](./SEARCH_IMPLEMENTATION_SUMMARY.md)

**Besoin d'aide ?** Consultez les fichiers dans `/docs/`
