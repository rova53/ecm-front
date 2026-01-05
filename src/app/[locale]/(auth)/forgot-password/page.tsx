import type { Metadata } from 'next';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';

export const metadata: Metadata = {
    title: 'Mot de passe oublié - E-commerce',
    description: 'Réinitialisez votre mot de passe',
};

export default function ForgotPasswordPage() {
    return (
        <main>
            <ForgotPasswordForm />
        </main>
    );
}
