import type { Metadata } from 'next';
import { CheckoutPageContent } from '@/components/checkout/CheckoutPageContent';

export const metadata: Metadata = {
    title: 'Finaliser la commande - E-commerce',
    description: 'Finalisez votre commande',
};

export default function CheckoutPage() {
    return (
        <main className="container">
            <CheckoutPageContent />
        </main>
    );
}
