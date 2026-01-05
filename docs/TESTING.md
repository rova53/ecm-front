# Tests et Qualité

Guide complet pour l'exécution et la maintenance des tests du projet ecom2.

## Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Tests unitaires](#tests-unitaires)
- [Tests E2E](#tests-e2e)
- [Tests d'accessibilité](#tests-daccessibilité)
- [Audit Lighthouse](#audit-lighthouse)
- [CI/CD](#cicd)
- [Couverture de code](#couverture-de-code)
- [Bonnes pratiques](#bonnes-pratiques)
- [Troubleshooting](#troubleshooting)

## Vue d'ensemble

Le projet utilise plusieurs outils de test pour assurer la qualité du code :

- **Jest** : Tests unitaires et d'intégration
- **React Testing Library** : Tests de composants React
- **Playwright** : Tests end-to-end
- **Axe-Playwright** : Tests d'accessibilité
- **Lighthouse CI** : Audits de performance, SEO et accessibilité

## Tests unitaires

### Configuration

Les tests unitaires utilisent Jest avec Next.js et React Testing Library.

```bash
# Configuration dans jest.config.ts
```

### Exécution

```bash
# Tous les tests
npm test

# Mode watch
npm run test:watch

# Avec couverture
npm run test:coverage
```

### Structure des tests

```
src/
├── services/__tests__/
│   ├── api.service.test.ts
│   ├── auth.service.test.ts
│   ├── catalog.service.test.ts
│   ├── cart.service.test.ts
│   ├── order.service.test.ts
│   └── config.service.test.ts
├── store/__tests__/
│   ├── cart.store.test.ts
│   ├── auth.store.test.ts
│   └── notification.store.test.ts
├── hooks/__tests__/
│   ├── useTheme.test.ts
│   └── useHasMounted.test.ts
└── components/
    └── [component]/__tests__/
        └── [Component].test.tsx
```

### Écrire des tests unitaires

#### Tests de services API

```typescript
import { BaseApiService } from '../api.service';
import { apiClient } from '@/lib/api-client';

jest.mock('@/lib/api-client');

describe('BaseApiService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should fetch data successfully', async () => {
    const mockData = { id: 1, name: 'Test' };
    (apiClient.get as jest.Mock).mockResolvedValue({ data: mockData });

    const service = new BaseApiService('test');
    const result = await service.get('1');

    expect(result).toEqual(mockData);
    expect(apiClient.get).toHaveBeenCalledWith('test/1');
  });
});
```

#### Tests de stores Zustand

```typescript
import { renderHook, act } from '@testing-library/react';
import { useCartStore } from '../cart.store';

describe('CartStore', () => {
  beforeEach(() => {
    const { clearCart } = useCartStore.getState();
    clearCart();
  });

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCartStore());
    
    act(() => {
      result.current.addItem(mockProduct, 1);
    });

    expect(result.current.items).toHaveLength(1);
  });
});
```

#### Tests de composants

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button';

describe('Button', () => {
  it('should render with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick when clicked', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    await userEvent.click(screen.getByText('Click me'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Couverture de code

Objectifs de couverture :

- **Statements** : 80%
- **Branches** : 75%
- **Functions** : 80%
- **Lines** : 80%

```bash
# Générer le rapport de couverture
npm run test:coverage

# Ouvrir le rapport HTML
open coverage/lcov-report/index.html
```

## Tests E2E

### Configuration

Les tests E2E utilisent Playwright avec support de multiples navigateurs.

```bash
# Configuration dans playwright.config.ts
```

### Exécution

```bash
# Tous les tests E2E
npm run test:e2e

# Mode UI (interface graphique)
npm run test:e2e:ui

# Mode headed (voir le navigateur)
npm run test:e2e:headed

# Navigateur spécifique
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Test spécifique
npx playwright test auth.spec.ts
```

### Structure des tests E2E

```
e2e/
├── auth.spec.ts          # Tests d'authentification
├── shopping.spec.ts       # Tests du parcours d'achat
└── accessibility.spec.ts  # Tests d'accessibilité
```

### Écrire des tests E2E

```typescript
import { test, expect } from '@playwright/test';

test.describe('Shopping Flow', () => {
  test('should complete purchase', async ({ page }) => {
    // Navigate to product
    await page.goto('/fr/products/laptop-test');
    
    // Add to cart
    await page.getByRole('button', { name: /add to cart/i }).click();
    
    // Go to cart
    await page.goto('/fr/cart');
    
    // Proceed to checkout
    await page.getByRole('button', { name: /checkout/i }).click();
    
    // Verify checkout page
    await expect(page).toHaveURL(/\/checkout/);
  });
});
```

### Debugging tests E2E

```bash
# Mode debug
npx playwright test --debug

# Mode trace
npx playwright test --trace on

# Voir le rapport
npx playwright show-report
```

## Tests d'accessibilité

### Configuration

Les tests d'accessibilité utilisent `axe-playwright` pour détecter les violations WCAG.

### Exécution

```bash
# Tests d'accessibilité uniquement
npm run test:a11y

# Tous les tests incluant accessibilité
npm run test:e2e
```

### Écrire des tests d'accessibilité

```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test('homepage should not have accessibility violations', async ({ page }) => {
  await page.goto('/fr');
  await injectAxe(page);
  await checkA11y(page, undefined, {
    detailedReport: true,
  });
});

test('should meet WCAG 2.1 Level AA', async ({ page }) => {
  await page.goto('/fr');
  await injectAxe(page);
  await checkA11y(page, undefined, {
    axeOptions: {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
      },
    },
  });
});
```

### Règles d'accessibilité testées

- **color-contrast** : Contraste des couleurs
- **label** : Étiquettes des formulaires
- **image-alt** : Texte alternatif des images
- **heading-order** : Hiérarchie des titres
- **link-name** : Texte des liens
- **aria-*** : Attributs ARIA
- **button-name** : Nom accessible des boutons
- **keyboard-access** : Accessibilité au clavier

## Audit Lighthouse

### Configuration

Lighthouse CI est configuré pour auditer automatiquement les performances, l'accessibilité, les bonnes pratiques et le SEO.

```bash
# Configuration dans lighthouserc.json
```

### Exécution

```bash
# Audit complet
npm run lighthouse

# Collecte uniquement
npm run lighthouse:collect

# Assertions uniquement
npm run lighthouse:assert
```

### Pages auditées

- Homepage (`/fr`)
- Produits (`/fr/products`)
- Détail produit (`/fr/products/laptop-test`)
- Panier (`/fr/cart`)
- Checkout (`/fr/checkout`)
- Connexion (`/fr/auth/login`)
- Inscription (`/fr/auth/register`)
- Compte (`/fr/account`)

### Seuils de performance

| Métrique | Seuil minimum | Type |
|----------|--------------|------|
| Performance | 80% | Error |
| Accessibilité | 90% | Error |
| Bonnes pratiques | 85% | Error |
| SEO | 90% | Error |
| FCP | < 2s | Warning |
| LCP | < 2.5s | Warning |
| TTI | < 3.5s | Warning |
| CLS | < 0.1 | Warning |
| TBT | < 300ms | Warning |

### Interpréter les résultats

```bash
# Les résultats sont sauvegardés dans .lighthouseci/
ls -la .lighthouseci/

# Voir le rapport HTML
open .lighthouseci/lhr-*.html
```

## CI/CD

### GitHub Actions

Exemple de workflow pour exécuter tous les tests :

```yaml
name: Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/

  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lighthouse
```

## Bonnes pratiques

### Tests unitaires

1. **Isolation** : Chaque test doit être indépendant
2. **Nommage** : Utiliser des descriptions claires (`should do something when condition`)
3. **Arrange-Act-Assert** : Organiser les tests en 3 sections
4. **Mocks** : Mocker les dépendances externes
5. **Cleanup** : Nettoyer après chaque test (`beforeEach`, `afterEach`)

### Tests E2E

1. **User-centric** : Utiliser les sélecteurs orientés utilisateur (`getByRole`, `getByLabel`)
2. **Attentes explicites** : Attendre que les éléments soient visibles
3. **Test data** : Utiliser des données de test dédiées
4. **Cleanup** : Nettoyer les données après les tests
5. **Parallelisation** : Éviter les dépendances entre tests

### Tests d'accessibilité

1. **Tous les parcours** : Tester les flux critiques
2. **Composants réutilisables** : Tester tous les états
3. **Navigation clavier** : Vérifier l'accessibilité au clavier
4. **Screen readers** : Tester avec lecteurs d'écran
5. **Contraste** : Vérifier le contraste des couleurs

### Audit Lighthouse

1. **Production build** : Toujours auditer une build de production
2. **Plusieurs runs** : Faire au moins 3 runs pour la moyenne
3. **Réseau** : Simuler des conditions réseau réelles
4. **Mobile & Desktop** : Auditer les deux configurations
5. **Budgets** : Définir des budgets de performance

## Troubleshooting

### Jest

#### Tests ne se lancent pas

```bash
# Vérifier la configuration
npm run test -- --showConfig

# Nettoyer le cache
npm run test -- --clearCache
```

#### Mocks ne fonctionnent pas

```typescript
// S'assurer de mocker avant l'import
jest.mock('@/lib/api-client');
import { apiClient } from '@/lib/api-client';

// Nettoyer entre les tests
beforeEach(() => {
  jest.clearAllMocks();
});
```

### Playwright

#### Tests flaky

```typescript
// Augmenter les timeouts
test.setTimeout(30000);

// Attendre explicitement
await page.waitForLoadState('networkidle');
await expect(element).toBeVisible({ timeout: 5000 });

// Utiliser retry
await expect(async () => {
  const element = page.locator('...');
  await expect(element).toBeVisible();
}).toPass({ timeout: 10000 });
```

#### Screenshots/Videos ne sont pas générés

```typescript
// playwright.config.ts
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  trace: 'on-first-retry',
}
```

### Lighthouse

#### Scores inconsistants

```json
// lighthouserc.json
{
  "collect": {
    "numberOfRuns": 5,  // Augmenter le nombre de runs
    "settings": {
      "throttling": {
        "rttMs": 40,
        "throughputKbps": 10240
      }
    }
  }
}
```

#### Server ne démarre pas

```bash
# Vérifier que le port est libre
lsof -i :3000

# Ajuster le timeout
"startServerReadyTimeout": 60000
```

## Scripts utiles

```bash
# Tout tester
npm run test:all

# Tests unitaires uniquement
npm test

# Tests E2E uniquement
npm run test:e2e

# Tests accessibilité uniquement
npm run test:a11y

# Lighthouse uniquement
npm run lighthouse

# Couverture de code
npm run test:coverage

# Mode watch
npm run test:watch

# Débug Playwright
npx playwright test --debug

# UI mode Playwright
npm run test:e2e:ui
```

## Ressources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [Axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
