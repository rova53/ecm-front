import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y, getViolations } from 'axe-playwright';

test.describe('Accessibility Tests', () => {
    test.beforeEach(async ({ page }) => {
        // Inject axe-core into the page before each test
        await page.goto('/fr');
        await injectAxe(page);
    });

    test('homepage should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        await checkA11y(page, undefined, {
            detailedReport: true,
            detailedReportOptions: {
                html: true,
            },
        });
    });

    test('products page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/products');
        await page.waitForLoadState('networkidle');

        await checkA11y(page, undefined, {
            detailedReport: true,
        });
    });

    test('product details page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        await checkA11y(page);
    });

    test('cart page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/cart');
        await page.waitForLoadState('networkidle');

        await checkA11y(page);
    });

    test('login page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/auth/login');
        await page.waitForLoadState('networkidle');

        await checkA11y(page);
    });

    test('register page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/auth/register');
        await page.waitForLoadState('networkidle');

        await checkA11y(page);
    });

    test('checkout page should not have accessibility violations', async ({ page }) => {
        await page.goto('/fr/checkout');
        await page.waitForLoadState('networkidle');

        await checkA11y(page);
    });

    test('account dashboard should not have accessibility violations', async ({ page }) => {
        // Login first
        await page.goto('/fr/auth/login');
        await page.getByLabel(/email/i).fill('test@example.com');
        await page.getByLabel(/mot de passe|password/i).fill('password123');
        await page.getByRole('button', { name: /connexion|login/i }).click();
        await page.waitForURL(/\/account/);

        await checkA11y(page);
    });

    test('should have no color contrast violations', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'color-contrast': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('forms should have proper labels', async ({ page }) => {
        await page.goto('/fr/auth/login');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'label': { enabled: true },
                'label-title-only': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('images should have alt text', async ({ page }) => {
        await page.goto('/fr/products');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'image-alt': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('page should have proper heading hierarchy', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'heading-order': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('links should have discernible text', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'link-name': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('should have ARIA attributes when needed', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'aria-allowed-attr': { enabled: true },
                'aria-required-attr': { enabled: true },
                'aria-valid-attr': { enabled: true },
                'aria-valid-attr-value': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('buttons should have accessible names', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'button-name': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('should be keyboard accessible', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        // Test tab navigation
        await page.keyboard.press('Tab');

        const focusedElement = await page.locator(':focus');
        await expect(focusedElement).toBeVisible();

        // Check for keyboard traps
        const violations = await getViolations(page, undefined, {
            rules: {
                'focus-order-semantics': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('modal dialogs should trap focus', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        // Open a modal (adjust selector based on your implementation)
        const modalButton = page.getByRole('button', { name: /ouvrir|open/i }).first();
        if (await modalButton.isVisible()) {
            await modalButton.click();

            // Check focus is trapped in modal
            const violations = await getViolations(page, '[role="dialog"]', {
                rules: {
                    'focus-order-semantics': { enabled: true },
                },
            });

            expect(violations).toEqual([]);
        }
    });

    test('should support screen reader navigation landmarks', async ({ page }) => {
        await page.goto('/fr');
        await page.waitForLoadState('networkidle');

        const violations = await getViolations(page, undefined, {
            rules: {
                'landmark-one-main': { enabled: true },
                'region': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });

    test('form error messages should be accessible', async ({ page }) => {
        await page.goto('/fr/auth/login');
        await page.waitForLoadState('networkidle');

        // Submit form without filling fields to trigger errors
        const submitButton = page.getByRole('button', { name: /connexion|login/i });
        await submitButton.click();

        // Wait for error messages
        await page.waitForTimeout(500);

        const violations = await getViolations(page, undefined, {
            rules: {
                'aria-describedby': { enabled: true },
            },
        });

        expect(violations).toEqual([]);
    });
});

test.describe('WCAG 2.1 Level AA Compliance', () => {
    test('should meet WCAG 2.1 Level AA standards', async ({ page }) => {
        await page.goto('/fr');
        await injectAxe(page);
        await page.waitForLoadState('networkidle');

        await checkA11y(page, undefined, {
            axeOptions: {
                runOnly: {
                    type: 'tag',
                    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
                },
            },
        });
    });

    test('critical user flows should be WCAG compliant', async ({ page }) => {
        // Test login flow
        await page.goto('/fr/auth/login');
        await injectAxe(page);
        await page.waitForLoadState('networkidle');
        await checkA11y(page, undefined, {
            axeOptions: {
                runOnly: {
                    type: 'tag',
                    values: ['wcag2aa', 'wcag21aa'],
                },
            },
        });

        // Test shopping flow
        await page.goto('/fr/products');
        await page.waitForLoadState('networkidle');
        await checkA11y(page, undefined, {
            axeOptions: {
                runOnly: {
                    type: 'tag',
                    values: ['wcag2aa', 'wcag21aa'],
                },
            },
        });

        // Test checkout flow
        await page.goto('/fr/checkout');
        await page.waitForLoadState('networkidle');
        await checkA11y(page, undefined, {
            axeOptions: {
                runOnly: {
                    type: 'tag',
                    values: ['wcag2aa', 'wcag21aa'],
                },
            },
        });
    });
});
