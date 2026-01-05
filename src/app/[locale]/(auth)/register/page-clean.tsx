import type { Metadata } from 'next';
import { RegisterForm } from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
    title: 'Inscription - E-commerce',
    description: 'Créez votre compte',
};

export default function RegisterPage() {
    return (
        <main>
            <RegisterForm />
        </main>
    );
}
