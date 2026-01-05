'use client';

import { Breadcrumb } from '@/components/ui';
import { ImageGallery, ProductDetails, ProductTabs, RelatedProducts } from '@/components/product';
import { useCartStore } from '@/store/cart.store';
import { useNotificationStore } from '@/store/notification.store';
import type { Product } from '@/types';

import styles from './page.module.css';

// Mock data - À remplacer par des appels API
const mockProduct: Product = {
    id: '1',
    name: 'Casque Audio Sans Fil Premium',
    slug: 'casque-audio-premium',
    description:
        'Découvrez une expérience audio exceptionnelle avec ce casque haut de gamme. Réduction de bruit active, son haute fidélité et confort optimal pour des sessions d\'écoute prolongées.',
    price: 249.99,
    discount: 20,
    stock: 15,
    category: 'Électronique',
    brand: 'Sony',
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    isNew: false,
    images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
        'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800',
    ],
    variants: [
        {
            id: 'color',
            name: 'Couleur',
            options: [
                { id: 'black', value: 'Noir', available: true },
                { id: 'silver', value: 'Argent', available: true },
                { id: 'gold', value: 'Or', available: false },
            ],
        },
        {
            id: 'storage',
            name: 'Stockage',
            options: [
                { id: '64gb', value: '64 Go', available: true },
                { id: '128gb', value: '128 Go', available: true, priceModifier: 30 },
                { id: '256gb', value: '256 Go', available: true, priceModifier: 60 },
            ],
        },
    ],
    specifications: {
        'Type de connexion': 'Bluetooth 5.0, Jack 3.5mm',
        'Réduction de bruit': 'Active (ANC)',
        'Autonomie': '30 heures',
        'Temps de charge': '2 heures',
        'Poids': '250g',
        'Réponse en fréquence': '20Hz - 20kHz',
        'Impédance': '32 Ohms',
        'Garantie': '2 ans',
    },
    reviews: [
        {
            id: '1',
            userId: 'user1',
            userName: 'Marie Dubois',
            rating: 5,
            comment:
                'Excellent casque ! Le son est incroyable et la réduction de bruit fonctionne à merveille. Très confortable même après plusieurs heures.',
            date: new Date('2024-01-15'),
        },
        {
            id: '2',
            userId: 'user2',
            userName: 'Thomas Martin',
            rating: 4,
            comment:
                'Très bon produit dans l\'ensemble. La qualité audio est au rendez-vous. Seul petit bémol, le prix est un peu élevé.',
            date: new Date('2024-01-10'),
        },
        {
            id: '3',
            userId: 'user3',
            userName: 'Sophie Laurent',
            rating: 5,
            comment:
                'Je recommande vivement ! Le rapport qualité/prix est excellent avec la promotion actuelle.',
            date: new Date('2024-01-05'),
        },
    ],
};

const relatedProducts: Product[] = [
    {
        id: '2',
        name: 'Enceinte Bluetooth Portable',
        slug: 'enceinte-bluetooth',
        description: 'Son 360°, étanche IPX7',
        price: 119.99,
        discount: 30,
        stock: 12,
        category: 'Électronique',
        brand: 'JBL',
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        isNew: false,
    },
    {
        id: '3',
        name: 'Écouteurs Sans Fil Pro',
        slug: 'ecouteurs-sans-fil',
        description: 'Réduction de bruit, étui de charge',
        price: 179.99,
        stock: 25,
        category: 'Électronique',
        brand: 'Apple',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
        isNew: true,
    },
    {
        id: '4',
        name: 'Microphone USB Studio',
        slug: 'microphone-usb',
        description: 'Qualité professionnelle, filtre anti-pop',
        price: 89.99,
        discount: 15,
        stock: 8,
        category: 'Électronique',
        brand: 'Blue',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500',
        isNew: false,
    },
    {
        id: '5',
        name: 'Câble Audio Premium 2m',
        slug: 'cable-audio',
        description: 'Connecteurs plaqués or, blindage',
        price: 24.99,
        stock: 50,
        category: 'Électronique',
        brand: 'Anker',
        rating: 4.3,
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
        isNew: false,
    },
];

export default function ProductPage() {
    const { addItem } = useCartStore();
    const { success } = useNotificationStore();

    const handleAddToCart = (
        product: Product,
        quantity: number,
        selectedVariants: Record<string, string>
    ) => {
        addItem(product, quantity);
        success(`${product.name} ajouté au panier (${quantity})`);
    };

    return (
        <div className={styles.container}>
            {/* Breadcrumb */}
            <Breadcrumb
                items={[
                    { label: 'Accueil', href: '/' },
                    { label: 'Produits', href: '/products' },
                    { label: mockProduct.category, href: `/products?category=${mockProduct.category}` },
                    { label: mockProduct.name, href: `/products/${mockProduct.slug}` },
                ]}
            />

            {/* Product Main Section */}
            <div className={styles.productSection}>
                {/* Left: Image Gallery */}
                <div className={styles.galleryWrapper}>
                    <ImageGallery
                        images={mockProduct.images || [mockProduct.imageUrl]}
                        productName={mockProduct.name}
                    />
                </div>

                {/* Right: Product Details */}
                <div className={styles.detailsWrapper}>
                    <ProductDetails product={mockProduct} onAddToCart={handleAddToCart} />
                </div>
            </div>

            {/* Product Tabs (Description, Specs, Reviews) */}
            <ProductTabs product={mockProduct} />

            {/* Related Products */}
            <RelatedProducts products={relatedProducts} />
        </div>
    );
}
