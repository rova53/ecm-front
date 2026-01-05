import type { Metadata } from 'next';
import { CartPageContent } from '@/components/cart/CartPageContent';

export const metadata: Metadata = {
    title: 'Panier - E-commerce',
    description: 'Votre panier d\'achats',
};

export default function CartPage() {
    return (
        <main className="container">
            <h1
                style={{
                    fontSize: 'var(--font-size-3xl)',
                    marginBottom: '2rem',
                    color: 'var(--color-text-primary)',
                }}
            >
                Votre panier
            </h1>

            <CartPageContent />
        </main>
    );
}
