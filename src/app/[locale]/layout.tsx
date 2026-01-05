import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';

import { i18n } from '@/config/i18n.config';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { NotificationProvider } from '@/components/providers/NotificationProvider';
import { CartHydration } from '@/components/providers/CartHydration';

import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'E-commerce - Votre boutique en ligne',
    description: 'Site e-commerce moderne et performant',
};

export async function generateStaticParams() {
    return i18n.locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    // Validate that the incoming `locale` parameter is valid
    if (!i18n.locales.includes(params.locale as any)) {
        notFound();
    }

    return (
        <ThemeProvider>
            <CartHydration />
            {children}
            <NotificationProvider />
        </ThemeProvider>
    );
}
