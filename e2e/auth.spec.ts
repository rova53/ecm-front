import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
    test.beforeEach(async ({ page }) => {
        // Effacer le localStorage avant chaque test
        await page.goto('/');
        await page.evaluate(() => localStorage.clear());
    });

    test('should login successfully and redirect to account page', async ({ page }) => {
        // Écouter les logs de la console
        const consoleLogs: string[] = [];
        page.on('console', msg => {
            consoleLogs.push(`[${msg.type()}] ${msg.text()}`);
        });

        // Écouter les erreurs
        page.on('pageerror', error => {
            console.log('Page error:', error.message);
        });

        // Aller à la page de login
        await page.goto('/en/login');

        // Vérifier que nous sommes sur la page de login
        await expect(page.locator('h1')).toContainText('Connexion');

        // Remplir le formulaire avec les identifiants de test
        await page.fill('input[type="email"]', 'test@example.com');
        await page.fill('input[type="password"]', 'Test123');

        // Cliquer sur le bouton de connexion
        await page.click('button[type="submit"]');

        // Attendre un peu pour que la redirection se fasse
        await page.waitForTimeout(2000);

        // Afficher les logs de la console pour debug
        console.log('Console logs:', consoleLogs);

        // Vérifier l'URL actuelle
        console.log('Current URL:', page.url());

        // Vérifier que nous sommes bien sur la page du compte
        await expect(page).toHaveURL(/\/en\/account/);

        // Vérifier la présence du message de bienvenue
        await expect(page.locator('h1')).toContainText('Bonjour');

        // Vérifier que le nom de l'utilisateur est affiché
        await expect(page.locator('text=Jean Dupont')).toBeVisible();
    });

    test('should show error message with invalid credentials', async ({ page }) => {
        await page.goto('/login');

        // Remplir avec de mauvais identifiants
        await page.fill('input[type="email"]', 'wrong@example.com');
        await page.fill('input[type="password"]', 'wrongpassword');

        // Cliquer sur le bouton de connexion
        await page.click('button[type="submit"]');

        // Attendre un peu pour que l'erreur s'affiche
        await page.waitForTimeout(1500);

        // Vérifier que le message d'erreur s'affiche
        await expect(page.locator('text=Email ou mot de passe incorrect')).toBeVisible();

        // Vérifier que nous sommes toujours sur la page de login
        await expect(page).toHaveURL(/\/login/);
    });

    test('should redirect to login when accessing protected route', async ({ page }) => {
        // Essayer d'accéder directement à la page du profil
        await page.goto('/account/profile');

        // Devrait être redirigé vers login avec le paramètre from
        await page.waitForURL('**/login?from=**', { timeout: 5000 });

        await expect(page).toHaveURL(/\/login\?from=/);
    });

    test('should navigate through account pages after login', async ({ page }) => {
        // Login d'abord
        await page.goto('/login');
        await page.fill('input[type="email"]', 'test@example.com');
        await page.fill('input[type="password"]', 'Test123');
        await page.click('button[type="submit"]');

        await page.waitForURL('**/account');

        // Vérifier le dashboard
        await expect(page.locator('h1')).toContainText('Bonjour');

        // Aller sur la page Profil
        await page.click('a[href*="/account/profile"]');
        await expect(page).toHaveURL(/\/account\/profile/);
        await expect(page.locator('h1')).toContainText('Mon profil');

        // Aller sur la page Commandes
        await page.click('a[href*="/account/orders"]');
        await expect(page).toHaveURL(/\/account\/orders/);
        await expect(page.locator('h1')).toContainText('Mes commandes');

        // Aller sur la page Adresses
        await page.click('a[href*="/account/addresses"]');
        await expect(page).toHaveURL(/\/account\/addresses/);
        await expect(page.locator('h1')).toContainText('Mes adresses');
    });

    test('should logout successfully', async ({ page }) => {
        // Login d'abord
        await page.goto('/login');
        await page.fill('input[type="email"]', 'test@example.com');
        await page.fill('input[type="password"]', 'Test123');
        await page.click('button[type="submit"]');

        await page.waitForURL('**/account');

        // Cliquer sur le bouton de déconnexion
        await page.click('button:has-text("Déconnexion")');

        // Attendre la redirection
        await page.waitForURL('/', { timeout: 5000 });

        // Vérifier que nous sommes sur la page d'accueil
        await expect(page).toHaveURL('/');

        // Essayer d'accéder au compte devrait rediriger vers login
        await page.goto('/account');
        await expect(page).toHaveURL(/\/login/);
    });
});
