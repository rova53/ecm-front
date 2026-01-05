import type { Metadata } from 'next';
import { OrdersListContent } from '@/components/account/OrdersListContent';

export const metadata: Metadata = {
    title: 'Mes commandes - E-commerce',
    description: 'Consultez l\'historique de vos commandes',
};

export default function OrdersPage() {
    return <OrdersListContent />;
}
