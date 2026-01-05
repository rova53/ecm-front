import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = {
    title: 'Connexion - E-commerce',
    description: 'Connectez-vous à votre compte',
};

export default function LoginPage() {
    return (
        <main>
            <LoginForm />
        </main>
    );
}
