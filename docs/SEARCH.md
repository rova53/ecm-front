# 🔍 Système de Recherche Intelligente

## Vue d'ensemble

Le système de recherche intelligente offre une expérience utilisateur fluide avec auto-complétion en temps réel, suggestions de produits et navigation au clavier.

## Fonctionnalités

### ✨ Auto-complétion
- **Recherche en temps réel** : Suggestions de produits pendant la frappe
- **Debounce intelligent** : Délai de 300ms pour optimiser les performances
- **Limite de requêtes** : Minimum 2 caractères avant d'effectuer une recherche
- **Mise en évidence** : Termes de recherche surlignés dans les résultats

### ⌨️ Navigation au clavier
- **Flèches haut/bas** : Naviguer dans les suggestions
- **Entrée** : Sélectionner un produit suggéré ou lancer la recherche complète
- **Échap** : Fermer les suggestions

### 🎨 Interface utilisateur
- **Indicateur de chargement** : Animation pendant la recherche
- **Aperçu des produits** : Image, nom, catégorie et prix
- **Compteur de résultats** : Nombre de suggestions affichées
- **Lien "Voir tout"** : Accès aux résultats complets

## Structure des composants

### SearchBar Component
**Fichier** : `src/components/layout/header/SearchBar.tsx`

```tsx
import { SearchBar } from '@/components/layout/header/SearchBar';

// Utilisation dans le Header
<SearchBar />
```

**Props** : Aucune prop requise (composant autonome)

**État interne** :
- `query` : Terme de recherche actuel
- `suggestions` : Liste des produits suggérés
- `isLoading` : État de chargement
- `isOpen` : Visibilité du dropdown de suggestions
- `selectedIndex` : Index de l'élément sélectionné au clavier

### Styles
**Fichier** : `src/components/layout/header/SearchBar.module.css`

Classes CSS principales :
- `.searchBar` : Conteneur principal
- `.searchForm` : Formulaire de recherche
- `.searchInput` : Conteneur de l'input
- `.suggestionsDropdown` : Menu déroulant des suggestions
- `.suggestionItem` : Élément de suggestion individuel
- `.highlight` : Mise en évidence du texte correspondant

## Hook personnalisé

### useSearch Hook
**Fichier** : `src/hooks/useSearch.ts`

Hook réutilisable pour intégrer la recherche dans d'autres composants.

```tsx
import { useSearch } from '@/hooks';

function MyComponent() {
    const { 
        query, 
        setQuery, 
        results, 
        isLoading, 
        error,
        clearQuery,
        search 
    } = useSearch({
        debounceTime: 300,    // Délai de debounce (ms)
        minQueryLength: 2,     // Longueur minimale de requête
        maxResults: 10         // Nombre max de résultats
    });

    return (
        <div>
            <input 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
            />
            {isLoading && <p>Recherche en cours...</p>}
            {results.map(product => (
                <div key={product.id}>{product.name}</div>
            ))}
        </div>
    );
}
```

**Options** :
- `debounceTime` : Délai avant d'effectuer la recherche (défaut: 300ms)
- `minQueryLength` : Nombre minimum de caractères (défaut: 2)
- `maxResults` : Nombre maximum de résultats (défaut: 10)

**Retour** :
- `query` : Terme de recherche actuel
- `setQuery` : Fonction pour modifier le terme de recherche
- `results` : Tableau des produits trouvés
- `isLoading` : État de chargement booléen
- `error` : Message d'erreur ou null
- `clearQuery` : Fonction pour effacer la recherche
- `search` : Fonction pour effectuer une recherche manuelle

## Service de recherche

### ProductService
**Fichier** : `src/services/product.service.ts`

```typescript
// Rechercher des produits
const results = await productService.search('casque');
```

**Méthode** : `search(query: string): Promise<Product[]>`

Cette méthode appelle l'API backend pour effectuer la recherche.

## Page de résultats

### Products Page
**Fichier** : `src/app/[locale]/(public)/products/page.tsx`

La page des produits gère automatiquement les paramètres de recherche de l'URL :
- URL : `/products?search=casque`
- Affichage du titre : "Résultats pour 'casque'"
- Compteur de résultats
- Filtres et tri applicables

```tsx
// Paramètres d'URL supportés
?search=terme          // Terme de recherche
?category=électronique // Filtrer par catégorie
?sort=price-asc        // Trier les résultats
```

## Flux de recherche

### 1. Auto-complétion (Recherche rapide)

```
Utilisateur tape → Debounce 300ms → Appel API → Affichage suggestions
                                                        ↓
                                     Clic sur suggestion → Page produit
                                                        ↓
                                  Clic "Voir tout" → Page résultats complets
```

### 2. Recherche complète

```
Utilisateur tape + Entrée → Navigation vers /products?search=... → Résultats filtrés
```

## Personnalisation

### Modifier le délai de debounce

```tsx
// Dans SearchBar.tsx
debounceRef.current = setTimeout(async () => {
    // ...
}, 300); // Changer cette valeur (en millisecondes)
```

### Modifier le nombre de suggestions

```tsx
// Dans SearchBar.tsx
const results = await productService.search(query);
setSuggestions(results.slice(0, 6)); // Changer 6 par le nombre souhaité
```

### Ajouter un filtre de recherche

```tsx
// Dans page.tsx
if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
        (p) =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            // Ajouter d'autres champs ici
            p.customField?.toLowerCase().includes(query)
    );
}
```

## Optimisations des performances

### Debouncing
Le debouncing évite les appels API excessifs en attendant que l'utilisateur arrête de taper.

### Limitation des résultats
Les suggestions sont limitées à 6 éléments pour ne pas surcharger l'interface.

### Mise en cache (Future amélioration)
```typescript
// Exemple d'implémentation avec cache
const cache = new Map<string, Product[]>();

const cachedSearch = async (query: string) => {
    if (cache.has(query)) {
        return cache.get(query)!;
    }
    const results = await productService.search(query);
    cache.set(query, results);
    return results;
};
```

## Accessibilité

- **ARIA labels** : Boutons et champs correctement labellisés
- **Navigation clavier** : Support complet des flèches et touches spéciales
- **Focus management** : Focus géré correctement lors de l'ouverture/fermeture
- **Contraste** : Couleurs respectant les standards WCAG

## Tests

### Test de recherche basique
```typescript
// Exemple de test avec Jest
describe('SearchBar', () => {
    it('should display suggestions after typing', async () => {
        const { getByPlaceholderText, findByText } = render(<SearchBar />);
        const input = getByPlaceholderText('Rechercher des produits...');
        
        fireEvent.change(input, { target: { value: 'casque' } });
        
        await waitFor(() => {
            expect(findByText('Casque Audio')).toBeInTheDocument();
        });
    });
});
```

## Maintenance

### Points d'attention
- Surveiller les performances de l'API de recherche
- Ajuster le délai de debounce selon les retours utilisateurs
- Maintenir la cohérence entre la recherche quick et la page complète
- Vérifier l'accessibilité régulièrement

### Évolutions futures
- [ ] Historique de recherche (localStorage)
- [ ] Suggestions de recherches populaires
- [ ] Correction automatique des fautes de frappe
- [ ] Recherche vocale
- [ ] Filtres avancés dans la barre de recherche
- [ ] Analytics des termes recherchés
- [ ] Cache des résultats côté client
- [ ] Recherche multi-langues optimisée

## Support

Pour toute question ou problème :
1. Vérifier les logs de la console
2. Vérifier que l'API `/products/search` fonctionne
3. Tester avec différents termes de recherche
4. Vérifier la compatibilité navigateur
