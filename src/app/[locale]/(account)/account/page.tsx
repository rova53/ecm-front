import type { Metadata } from 'next';
import { AccountDashboard } from '@/components/account/AccountDashboard';

export const metadata: Metadata = {
    title: 'Mon compte - E-commerce',
    description: 'Gérez votre compte et vos informations',
};

export default function AccountPage() {
    return <AccountDashboard />;
}
