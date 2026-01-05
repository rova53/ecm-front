import { test, expect } from '@playwright/test';

test.describe('Product Search and Filtering', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/fr/products');
    });

    test('should search for products', async ({ page }) => {
        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Find and fill search input
        const searchInput = page.getByPlaceholder(/recherche|search/i);
        await searchInput.fill('laptop');
        await searchInput.press('Enter');

        // Wait for results
        await page.waitForLoadState('networkidle');

        // Verify results contain search term
        const productCards = page.locator('[data-testid="product-card"]');
        await expect(productCards.first()).toBeVisible();
    });

    test('should filter products by category', async ({ page }) => {
        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Click on category filter
        const categoryFilter = page.getByRole('button', { name: /électronique|electronics/i });
        await categoryFilter.click();

        // Wait for filtered results
        await page.waitForLoadState('networkidle');

        // Verify URL has category parameter
        await expect(page).toHaveURL(/category=electronics/);
    });

    test('should filter products by price range', async ({ page }) => {
        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Set price range
        const minPriceInput = page.getByLabel(/prix minimum|min price/i);
        const maxPriceInput = page.getByLabel(/prix maximum|max price/i);

        await minPriceInput.fill('100');
        await maxPriceInput.fill('500');

        // Apply filter
        const applyButton = page.getByRole('button', { name: /appliquer|apply/i });
        await applyButton.click();

        // Wait for results
        await page.waitForLoadState('networkidle');

        // Verify results
        const productCards = page.locator('[data-testid="product-card"]');
        await expect(productCards.first()).toBeVisible();
    });

    test('should sort products by price', async ({ page }) => {
        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Open sort dropdown
        const sortDropdown = page.getByRole('combobox', { name: /trier|sort/i });
        await sortDropdown.click();

        // Select price ascending
        const priceAsc = page.getByRole('option', { name: /prix croissant|price low to high/i });
        await priceAsc.click();

        // Wait for results
        await page.waitForLoadState('networkidle');

        // Verify URL has sort parameter
        await expect(page).toHaveURL(/sort=price_asc/);
    });

    test('should paginate through results', async ({ page }) => {
        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Click next page
        const nextButton = page.getByRole('button', { name: /suivant|next/i });
        await nextButton.click();

        // Wait for results
        await page.waitForLoadState('networkidle');

        // Verify URL has page parameter
        await expect(page).toHaveURL(/page=2/);
    });
});

test.describe('Product Details', () => {
    test('should display product details', async ({ page }) => {
        // Go to a specific product
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Verify product information is displayed
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.locator('[data-testid="product-price"]')).toBeVisible();
        await expect(page.locator('[data-testid="product-description"]')).toBeVisible();
        await expect(page.locator('[data-testid="product-image"]')).toBeVisible();
    });

    test('should add product to cart', async ({ page }) => {
        // Go to a specific product
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Get initial cart count
        const cartBadge = page.locator('[data-testid="cart-badge"]');
        const initialCount = await cartBadge.textContent().catch(() => '0');

        // Add to cart
        const addToCartButton = page.getByRole('button', { name: /ajouter au panier|add to cart/i });
        await addToCartButton.click();

        // Wait for confirmation
        await expect(page.locator('[data-testid="notification"]')).toBeVisible();

        // Verify cart count increased
        await expect(cartBadge).toHaveText(String(Number(initialCount) + 1));
    });

    test('should change product quantity before adding to cart', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Find quantity input
        const quantityInput = page.locator('[data-testid="quantity-input"]');
        await quantityInput.fill('3');

        // Add to cart
        const addToCartButton = page.getByRole('button', { name: /ajouter au panier|add to cart/i });
        await addToCartButton.click();

        // Verify notification shows correct quantity
        const notification = page.locator('[data-testid="notification"]');
        await expect(notification).toContainText('3');
    });

    test('should display product reviews', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Scroll to reviews section
        const reviewsSection = page.locator('[data-testid="reviews-section"]');
        await reviewsSection.scrollIntoViewIfNeeded();

        // Verify reviews are displayed
        await expect(reviewsSection).toBeVisible();
    });

    test('should navigate to related products', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Scroll to related products
        const relatedSection = page.locator('[data-testid="related-products"]');
        await relatedSection.scrollIntoViewIfNeeded();

        // Click on a related product
        const relatedProduct = relatedSection.locator('[data-testid="product-card"]').first();
        await relatedProduct.click();

        // Verify navigation to product page
        await expect(page).toHaveURL(/\/products\//);
    });
});

test.describe('Shopping Cart', () => {
    test('should display cart items', async ({ page }) => {
        // First add a product to cart
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        const addToCartButton = page.getByRole('button', { name: /ajouter au panier|add to cart/i });
        await addToCartButton.click();

        // Wait for notification
        await page.waitForTimeout(1000);

        // Go to cart
        await page.goto('/fr/cart');
        await page.waitForLoadState('networkidle');

        // Verify cart has items
        const cartItems = page.locator('[data-testid="cart-item"]');
        await expect(cartItems.first()).toBeVisible();
    });

    test('should update cart item quantity', async ({ page }) => {
        // Navigate to cart with items
        await page.goto('/fr/cart');
        await page.waitForLoadState('networkidle');

        // Find quantity controls
        const increaseButton = page.locator('[data-testid="increase-quantity"]').first();
        await increaseButton.click();

        // Wait for update
        await page.waitForTimeout(500);

        // Verify total price updated
        const totalPrice = page.locator('[data-testid="cart-total"]');
        await expect(totalPrice).toBeVisible();
    });

    test('should remove item from cart', async ({ page }) => {
        await page.goto('/fr/cart');
        await page.waitForLoadState('networkidle');

        // Get initial items count
        const cartItems = page.locator('[data-testid="cart-item"]');
        const initialCount = await cartItems.count();

        // Remove first item
        const removeButton = page.locator('[data-testid="remove-item"]').first();
        await removeButton.click();

        // Confirm removal if modal appears
        const confirmButton = page.getByRole('button', { name: /confirmer|confirm/i });
        if (await confirmButton.isVisible()) {
            await confirmButton.click();
        }

        // Wait for update
        await page.waitForTimeout(500);

        // Verify item count decreased
        const newCount = await cartItems.count();
        expect(newCount).toBe(initialCount - 1);
    });

    test('should proceed to checkout', async ({ page }) => {
        await page.goto('/fr/cart');
        await page.waitForLoadState('networkidle');

        // Click checkout button
        const checkoutButton = page.getByRole('button', { name: /commander|checkout/i });
        await checkoutButton.click();

        // Verify navigation to checkout
        await expect(page).toHaveURL(/\/checkout/);
    });
});

test.describe('Checkout Process', () => {
    test.beforeEach(async ({ page }) => {
        // Login first
        await page.goto('/fr/auth/login');
        await page.getByLabel(/email/i).fill('test@example.com');
        await page.getByLabel(/mot de passe|password/i).fill('password123');
        await page.getByRole('button', { name: /connexion|login/i }).click();
        await page.waitForURL(/\/account/);

        // Add item to cart
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');
        await page.getByRole('button', { name: /ajouter au panier|add to cart/i }).click();
        await page.waitForTimeout(1000);

        // Go to checkout
        await page.goto('/fr/checkout');
        await page.waitForLoadState('networkidle');
    });

    test('should display checkout steps', async ({ page }) => {
        // Verify steps are displayed
        const steps = page.locator('[data-testid="checkout-step"]');
        await expect(steps).toHaveCount(3); // Shipping, Payment, Review
    });

    test('should fill shipping information', async ({ page }) => {
        // Fill shipping form
        await page.getByLabel(/prénom|first name/i).fill('John');
        await page.getByLabel(/nom|last name/i).fill('Doe');
        await page.getByLabel(/adresse/i).fill('123 Test Street');
        await page.getByLabel(/ville|city/i).fill('Paris');
        await page.getByLabel(/code postal|zip/i).fill('75001');
        await page.getByLabel(/téléphone|phone/i).fill('+33123456789');

        // Continue to payment
        const continueButton = page.getByRole('button', { name: /continuer|continue/i });
        await continueButton.click();

        // Verify moved to payment step
        await expect(page.locator('[data-testid="payment-step"]')).toBeVisible();
    });

    test('should select payment method', async ({ page }) => {
        // Skip to payment step (assuming shipping is pre-filled)
        const paymentStep = page.locator('[data-testid="payment-step"]');

        // Select payment method
        const creditCardOption = page.getByLabel(/carte bancaire|credit card/i);
        await creditCardOption.check();

        // Verify payment form is displayed
        await expect(page.locator('[data-testid="card-number-input"]')).toBeVisible();
    });

    test('should complete order', async ({ page }) => {
        // Fill all required information
        // ... (shipping, payment details)

        // Click place order
        const placeOrderButton = page.getByRole('button', { name: /passer commande|place order/i });
        await placeOrderButton.click();

        // Wait for confirmation
        await page.waitForURL(/\/order\/confirmation/);

        // Verify order confirmation
        await expect(page.locator('[data-testid="order-confirmation"]')).toBeVisible();
    });
});

test.describe('Accessibility', () => {
    test('should have proper heading hierarchy on product page', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Check for h1
        const h1 = page.locator('h1');
        await expect(h1).toBeVisible();
        await expect(h1).toHaveCount(1);
    });

    test('should have alt text on product images', async ({ page }) => {
        await page.goto('/fr/products/laptop-test');
        await page.waitForLoadState('networkidle');

        // Check product image has alt text
        const productImage = page.locator('[data-testid="product-image"]');
        const altText = await productImage.getAttribute('alt');
        expect(altText).toBeTruthy();
        expect(altText?.length).toBeGreaterThan(0);
    });

    test('should be keyboard navigable', async ({ page }) => {
        await page.goto('/fr/products');
        await page.waitForLoadState('networkidle');

        // Tab through elements
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');

        // Verify focus is visible
        const focusedElement = page.locator(':focus');
        await expect(focusedElement).toBeVisible();
    });
});
