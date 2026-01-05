import type { Metadata } from 'next';
import { Hero, PromoCarousel, CategoryGrid, ProductGrid } from '@/components/home';
import type { Product } from '@/types';

export const metadata: Metadata = {
    title: 'Accueil - E-commerce',
    description: 'Découvrez nos produits et profitez de nos meilleures offres',
};

// Mock data - À remplacer par des appels API
const promoSlides = [
    {
        id: '1',
        title: 'Soldes d\'été -50%',
        description: 'Profitez de réductions exceptionnelles sur une sélection de produits',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200',
        badge: 'PROMO',
        ctaText: 'Découvrir',
        ctaLink: '/products?promo=summer',
    },
    {
        id: '2',
        title: 'Nouvelle Collection',
        description: 'Découvrez nos dernières nouveautés pour cette saison',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
        badge: 'NOUVEAU',
        ctaText: 'Voir la collection',
        ctaLink: '/products?collection=new',
    },
    {
        id: '3',
        title: 'Livraison Gratuite',
        description: 'Sur toutes vos commandes dès 50€ d\'achat',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200',
        ctaText: 'En profiter',
        ctaLink: '/products',
    },
];

const featuredCategories = [
    {
        id: '1',
        name: 'Électronique',
        slug: 'electronique',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
        productCount: 234,
    },
    {
        id: '2',
        name: 'Mode & Vêtements',
        slug: 'mode',
        image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500',
        productCount: 412,
    },
    {
        id: '3',
        name: 'Maison & Décoration',
        slug: 'maison',
        image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500',
        productCount: 189,
    },
    {
        id: '4',
        name: 'Sport & Fitness',
        slug: 'sport',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500',
        productCount: 156,
    },
    {
        id: '5',
        name: 'Beauté & Santé',
        slug: 'beaute',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
        productCount: 98,
    },
    {
        id: '6',
        name: 'Jouets & Enfants',
        slug: 'jouets',
        image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500',
        productCount: 76,
    },
];

const recommendedProducts: Product[] = [
    {
        id: '1',
        name: 'Casque Audio Sans Fil Premium',
        slug: 'casque-audio-premium',
        description: 'Réduction de bruit active, autonomie 30h',
        price: 249.99,
        stock: 15,
        category: 'Électronique',
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    },
    {
        id: '2',
        name: 'Montre Connectée Sport',
        slug: 'montre-connectee-sport',
        description: 'Suivi GPS, cardio, résistante à l\'eau',
        price: 199.99,
        stock: 23,
        category: 'Sport',
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    },
    {
        id: '3',
        name: 'Sac à Dos Élégant',
        slug: 'sac-a-dos-elegant',
        description: 'Design moderne, compartiment laptop',
        price: 79.99,
        stock: 42,
        category: 'Mode',
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    },
    {
        id: '4',
        name: 'Lampe LED Intelligente',
        slug: 'lampe-led-intelligente',
        description: 'Contrôle par application, 16M couleurs',
        price: 49.99,
        stock: 18,
        category: 'Maison',
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    },
    {
        id: '5',
        name: 'Chaussures Running Pro',
        slug: 'chaussures-running-pro',
        description: 'Amorti optimal, légères et respirantes',
        price: 129.99,
        stock: 8,
        category: 'Sport',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    },
    {
        id: '6',
        name: 'Bouteille Isotherme 500ml',
        slug: 'bouteille-isotherme',
        description: 'Garde au chaud 12h, au froid 24h',
        price: 34.99,
        stock: 67,
        category: 'Sport',
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    },
    {
        id: '7',
        name: 'Clavier Mécanique RGB',
        slug: 'clavier-mecanique-rgb',
        description: 'Switches mécaniques, rétroéclairage RGB',
        price: 89.99,
        stock: 0,
        category: 'Électronique',
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    },
    {
        id: '8',
        name: 'Parfum Élégance 50ml',
        slug: 'parfum-elegance',
        description: 'Notes florales et boisées',
        price: 69.99,
        stock: 31,
        category: 'Beauté',
        imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
    },
];

export default function HomePage() {
    return (
        <div>
            {/* Hero Section */}
            <Hero
                title="Bienvenue sur notre E-commerce"
                subtitle="Découvrez nos produits de qualité à des prix imbattables"
                ctaText="Découvrir maintenant"
                ctaLink="/products"
                secondaryCtaText="Nos promotions"
                secondaryCtaLink="/products?promo=true"
                backgroundImage="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920"
            />

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
                {/* Promo Carousel */}
                <div style={{ margin: '3rem 0' }}>
                    <PromoCarousel slides={promoSlides} autoPlayDelay={5000} />
                </div>

                {/* Featured Categories */}
                <CategoryGrid categories={featuredCategories} />

                {/* Recommended Products */}
                <ProductGrid
                    title="Produits recommandés"
                    products={recommendedProducts}
                    showViewAll={true}
                    viewAllLink="/products"
                />
            </div>
        </div>
    );
}
