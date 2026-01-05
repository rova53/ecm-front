import type { Metadata } from 'next';
import { AddressesContent } from '@/components/account/AddressesContent';

export const metadata: Metadata = {
    title: 'Mes adresses - E-commerce',
    description: 'Gérez vos adresses de livraison et de facturation',
};

export default function AddressesPage() {
    return <AddressesContent />;
}
