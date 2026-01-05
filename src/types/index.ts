// Type pour les produits
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
    stock: number;
    slug: string;
    brand?: string;
    discount?: number; // Pourcentage de réduction (0-100)
    rating?: number; // Note sur 5
    isNew?: boolean;
    images?: string[]; // Galerie d'images
    variants?: ProductVariant[]; // Variantes (taille, couleur, etc.)
    specifications?: Record<string, string>; // Spécifications techniques
    reviews?: ProductReview[]; // Avis clients
}

// Type pour les variantes de produits
export interface ProductVariant {
    id: string;
    name: string; // ex: "Taille", "Couleur"
    options: VariantOption[];
}

export interface VariantOption {
    id: string;
    value: string; // ex: "M", "Rouge"
    available: boolean;
    priceModifier?: number; // Modification du prix (+5€, -10€)
}

// Type pour les avis produits
export interface ProductReview {
    id: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    date: Date;
}

// Type pour le panier
export interface CartItem {
    product: Product;
    quantity: number;
}

// Export des types API
export type {
    // API Service
    PaginationParams,
    FilterParams,
    SortParams,
    QueryParams,
    PaginatedResponse,
    ApiResponse,
} from '@/services/api.service';

export type {
    // Auth
    LoginCredentials,
    RegisterData,
    AuthTokens,
    AuthResponse,
    ForgotPasswordData,
    ResetPasswordData,
    ChangePasswordData,
    UpdateProfileData,
} from '@/services/auth.service';

export type {
    // Catalog
    Category,
    ProductFilters,
    ProductSearchParams,
    ProductSearchResult,
    Brand,
    ProductReview as CatalogProductReview,
    CreateReviewData,
} from '@/services/catalog.service';

export type {
    // Cart
    CartItemData,
    CartItem as ApiCartItem,
    Cart,
    AppliedCoupon,
    CouponValidation,
    ShippingMethod,
} from '@/services/cart.service';

export type {
    // Order
    Address,
    OrderItem,
    Order,
    OrderStatus,
    PaymentStatus,
    CreateOrderData,
    OrderFilters,
    OrderStats,
    TrackingInfo,
    TrackingEvent,
    ReturnRequest,
    CreateReturnData,
} from '@/services/order.service';

export type {
    // Config
    BrandConfig,
    ThemeConfig,
    LocalizationConfig,
    FeatureFlags,
    PaymentConfig,
    ShippingConfig,
    EmailConfig,
    AnalyticsConfig,
    SeoConfig,
    NotificationConfig,
    SecurityConfig,
    MaintenanceConfig,
    AppConfig,
} from '@/services/config.service';


// Type pour les utilisateurs
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'customer' | 'admin';
}

// Type pour les commandes
export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}

// Export des types de notifications
export * from './notification.types';
