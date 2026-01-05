import type { Metadata } from 'next';
import { ProfileContent } from '@/components/account/ProfileContent';

export const metadata: Metadata = {
    title: 'Mon profil - E-commerce',
    description: 'Gérez vos informations personnelles',
};

export default function ProfilePage() {
    return <ProfileContent />;
}