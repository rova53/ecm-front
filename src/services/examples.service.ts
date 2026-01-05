/**
 * Exemple d'intégration complète des services API
 * 
 * Ce fichier montre comment utiliser tous les services API ensemble
 * dans un contexte réel d'application e-commerce.
 */

import { authApi } from './auth.service';
import { productApi, categoryApi } from './catalog.service';
import { cartApi } from './cart.service';
import { orderApi, addressApi } from './order.service';
import { configApi } from './config.service';

/**
 * Exemple 1 : Parcours d'authentification complet
 */
export async function authenticationFlow() {
    // 1. Vérifier si l'email existe
    const emailExists = await authApi.checkEmailExists('user@example.com');

    if (!emailExists) {
        // 2. Inscription
        const registerResponse = await authApi.register({
            email: 'user@example.com',
            password: 'SecurePass123!',
            passwordConfirm: 'SecurePass123!',
            name: 'John Doe',
            acceptTerms: true,
            newsletter: true,
        });

        // 3. Stocker les tokens
        localStorage.setItem('accessToken', registerResponse.tokens.accessToken);
        localStorage.setItem('refreshToken', registerResponse.tokens.refreshToken);

        return registerResponse.user;
    } else {
        // 4. Connexion
        const loginResponse = await authApi.login({
            email: 'user@example.com',
            password: 'SecurePass123!',
            remember: true,
        });

        // 5. Stocker les tokens
        localStorage.setItem('accessToken', loginResponse.tokens.accessToken);
        localStorage.setItem('refreshToken', loginResponse.tokens.refreshToken);

        return loginResponse.user;
    }
}

/**
 * Exemple 2 : Recherche et filtrage de produits
 */
export async function searchAndFilterProducts() {
    // 1. Récupérer les catégories pour les filtres
    const categories = await categoryApi.getTree();

    // 2. Rechercher des produits avec filtres
    const searchResult = await productApi.searchProducts({
        search: 'chaussures',
        page: 1,
        limit: 24,
        sortBy: 'price',
        sortOrder: 'asc',
        filters: {
            categorySlug: 'chaussures-sport',
            minPrice: 50,
            maxPrice: 200,
            inStock: true,
            brands: ['Nike', 'Adidas'],
            rating: 4,
        },
    });

    return {
        products: searchResult.products,
        facets: searchResult.facets,
        pagination: searchResult.pagination,
        categories,
    };
}

/**
 * Exemple 3 : Affichage d'une page produit
 */
export async function loadProductPage(slug: string) {
    // 1. Récupérer le produit
    const product = await productApi.getBySlug(slug);

    // 2. Récupérer les produits similaires
    const similarProducts = await productApi.getSimilarProducts(product.id, 4);

    // 3. Récupérer les avis
    const reviews = await productApi.getProductReviews(product.id, {
        page: 1,
        limit: 10,
        sortBy: 'helpful',
        sortOrder: 'desc',
    });

    // 4. Vérifier le stock
    const stockInfo = await productApi.checkStock(product.id, 1);

    // 5. Récupérer le breadcrumb de la catégorie
    const categoryBreadcrumb = await categoryApi.getBreadcrumb(product.category);

    return {
        product,
        similarProducts,
        reviews,
        stockInfo,
        breadcrumb: categoryBreadcrumb,
    };
}

/**
 * Exemple 4 : Ajout au panier et validation
 */
export async function addToCartFlow(productId: string, quantity: number) {
    // 1. Vérifier le stock
    const stockCheck = await productApi.checkStock(productId, quantity);

    if (!stockCheck.available) {
        throw new Error(`Stock insuffisant. Disponible : ${stockCheck.stock}`);
    }

    // 2. Ajouter au panier
    const updatedCart = await cartApi.addItem({
        productId,
        quantity,
    });

    // 3. Valider le stock du panier complet
    const stockValidation = await cartApi.validateStock();

    if (!stockValidation.valid) {
        console.warn('Problèmes de stock :', stockValidation.issues);
    }

    return updatedCart;
}

/**
 * Exemple 5 : Checkout complet
 */
export async function checkoutFlow(couponCode?: string) {
    // 1. Récupérer le panier
    let cart = await cartApi.getCart();

    // 2. Appliquer un code promo si fourni
    if (couponCode) {
        const validation = await cartApi.validateCoupon(couponCode);

        if (validation.valid) {
            cart = await cartApi.applyCoupon(couponCode);
        } else {
            throw new Error('Code promo invalide');
        }
    }

    // 3. Récupérer les adresses de l'utilisateur
    const addresses = await addressApi.getUserAddresses();
    let defaultAddress = addresses.find(a => a.isDefault);

    // 4. Si pas d'adresse, en créer une
    if (!defaultAddress) {
        defaultAddress = await addressApi.createAddress({
            firstName: 'John',
            lastName: 'Doe',
            address1: '123 Rue du Commerce',
            city: 'Paris',
            postalCode: '75001',
            country: 'FR',
            phone: '+33 1 23 45 67 89',
            isDefault: true,
        });
    }

    // 5. Récupérer les méthodes de livraison
    const shippingMethods = await cartApi.getShippingMethods();
    const standardShipping = shippingMethods.find(m => m.id === 'standard');

    // 6. Calculer le total final
    const totals = await cartApi.calculateTotal(standardShipping?.id);

    return {
        cart,
        address: defaultAddress,
        shippingMethod: standardShipping,
        totals,
    };
}

/**
 * Exemple 6 : Création d'une commande
 */
export async function createOrderFlow() {
    // 1. Préparer le checkout
    const checkout = await checkoutFlow('PROMO20');

    // 2. Créer la commande
    const order = await orderApi.createOrder({
        items: checkout.cart.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
        })),
        shippingAddressId: checkout.address.id,
        billingAddressId: checkout.address.id,
        sameAsShipping: true,
        shippingMethodId: checkout.shippingMethod!.id,
        paymentMethodId: 'card-123',
        couponCode: checkout.cart.coupon?.code,
    });

    // 3. Vider le panier
    await cartApi.clearCart();

    return order;
}

/**
 * Exemple 7 : Suivi de commande
 */
export async function trackOrderFlow(orderNumber: string) {
    // 1. Récupérer les détails de la commande
    const order = await orderApi.getByOrderNumber(orderNumber);

    // 2. Récupérer les informations de tracking
    const tracking = await orderApi.trackOrder(orderNumber);

    // 3. Télécharger la facture
    const invoice = await orderApi.downloadInvoice(order.id);

    return {
        order,
        tracking,
        invoice,
    };
}

/**
 * Exemple 8 : Retour/remboursement
 */
export async function returnOrderFlow(orderId: string, itemId: string) {
    // 1. Récupérer les détails de la commande
    const order = await orderApi.getOrderDetails(orderId);

    // 2. Créer une demande de retour
    const returnRequest = await orderApi.createReturn({
        orderId,
        items: [
            {
                orderItemId: itemId,
                quantity: 1,
                reason: 'Taille incorrecte',
                comment: 'Le produit est trop petit',
            },
        ],
    });

    return returnRequest;
}

/**
 * Exemple 9 : Configuration et personnalisation
 */
export async function loadAppConfiguration() {
    // 1. Récupérer la configuration complète
    const config = await configApi.getConfig();

    // 2. Vérifier le mode maintenance
    if (config.maintenance.enabled) {
        return {
            maintenanceMode: true,
            message: config.maintenance.message,
        };
    }

    // 3. Récupérer les préférences utilisateur
    const preferences = await configApi.getUserPreferences();

    // 4. Charger les traductions
    const translations = await configApi.getTranslations(preferences.locale);

    // 5. Vérifier les feature flags
    const features = await configApi.getFeatureFlags();

    return {
        maintenanceMode: false,
        brand: config.brand,
        theme: preferences.theme,
        locale: preferences.locale,
        currency: preferences.currency,
        translations,
        features,
        analytics: config.analytics,
        seo: config.seo,
    };
}

/**
 * Exemple 10 : Initialisation complète de l'application
 */
export async function initializeApp() {
    try {
        // 1. Charger la configuration
        const appConfig = await loadAppConfiguration();

        if (appConfig.maintenanceMode) {
            return { maintenanceMode: true };
        }

        // 2. Vérifier l'authentification
        const accessToken = localStorage.getItem('accessToken');
        let user = null;

        if (accessToken) {
            try {
                user = await authApi.getProfile();

                // Fusionner le panier guest si nécessaire
                const guestCartId = localStorage.getItem('guestCartId');
                if (guestCartId) {
                    await cartApi.mergeCart(guestCartId);
                    localStorage.removeItem('guestCartId');
                }
            } catch (error) {
                // Token expiré, essayer de rafraîchir
                const refreshToken = localStorage.getItem('refreshToken');
                if (refreshToken) {
                    try {
                        const newTokens = await authApi.refreshToken(refreshToken);
                        localStorage.setItem('accessToken', newTokens.accessToken);
                        localStorage.setItem('refreshToken', newTokens.refreshToken);
                        user = await authApi.getProfile();
                    } catch {
                        // Impossible de rafraîchir, déconnecter
                        localStorage.removeItem('accessToken');
                        localStorage.removeItem('refreshToken');
                    }
                }
            }
        }

        // 3. Charger le panier
        const cart = await cartApi.getCart();

        // 4. Charger les catégories pour la navigation
        const categories = await categoryApi.getTree();

        return {
            maintenanceMode: false,
            config: appConfig,
            user,
            cart,
            categories,
        };
    } catch (error) {
        console.error('Erreur lors de l\'initialisation de l\'application:', error);
        throw error;
    }
}

/**
 * Exemple 11 : Hook React pour charger les données d'une page
 */
export function useProductPage(slug: string) {
    // Ce serait un hook React qui utilise loadProductPage()
    // et gère le loading, errors, etc.

    // Exemple d'implémentation :
    /*
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        loadProductPage(slug)
            .then(setData)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [slug]);
    
    return { data, loading, error };
    */
}

/**
 * Exemple 12 : Gestion des erreurs et retry
 */
export async function robustApiCall<T>(
    apiCall: () => Promise<T>,
    maxRetries = 3
): Promise<T> {
    let lastError: any;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await apiCall();
        } catch (error: any) {
            lastError = error;

            // Ne pas retry sur erreurs 4xx (erreurs client)
            if (error.statusCode && error.statusCode >= 400 && error.statusCode < 500) {
                throw error;
            }

            // Attendre avant de retry (backoff exponentiel)
            if (attempt < maxRetries) {
                const delay = 1000 * Math.pow(2, attempt);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    throw lastError;
}

// Export de tous les flows
export const apiFlows = {
    authentication: authenticationFlow,
    searchProducts: searchAndFilterProducts,
    loadProduct: loadProductPage,
    addToCart: addToCartFlow,
    checkout: checkoutFlow,
    createOrder: createOrderFlow,
    trackOrder: trackOrderFlow,
    returnOrder: returnOrderFlow,
    loadConfig: loadAppConfiguration,
    initialize: initializeApp,
};
