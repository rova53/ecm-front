import type { Metadata } from 'next';
import { OrderConfirmationContent } from '@/components/order/OrderConfirmationContent';

export const metadata: Metadata = {
    title: 'Confirmation de commande - E-commerce',
    description: 'Votre commande a été confirmée',
};

export default function OrderConfirmationPage() {
    return (
        <main className="container">
            <OrderConfirmationContent />
        </main>
    );
}
