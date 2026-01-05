import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';

export const metadata: Metadata = {
    title: 'Réinitialiser le mot de passe - E-commerce',
    description: 'Créez un nouveau mot de passe',
};

export default function ResetPasswordPage() {
    return (
        <main>
            <ResetPasswordForm />
        </main>
    );
}
