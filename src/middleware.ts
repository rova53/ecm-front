import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { i18n } from '@/config/i18n.config';

/**
 * Middleware principal de l'application
 * Gère l'i18n, l'authentification et les redirections
 */
export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    // 1. Gestion de l'internationalisation
    // Vérifier si la locale est dans le pathname
    const pathnameIsMissingLocale = i18n.locales.every(
        (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Rediriger vers la locale par défaut si nécessaire
    if (pathnameIsMissingLocale) {
        const locale = getLocale(request);
        return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
    }

    // 2. Protection des routes authentifiées
    // Routes protégées nécessitant une authentification
    const protectedRoutes = ['/account'];
    const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.includes(route)
    );

    if (isProtectedRoute) {
        // TODO: Vérifier le token d'authentification
        const token = request.cookies.get('auth_token')?.value;

        if (!token) {
            // Rediriger vers la page de login avec l'URL de retour
            const locale = pathname.split('/')[1];
            const loginUrl = new URL(`/${locale}/login`, request.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    // 3. Redirections pour les utilisateurs authentifiés
    const authRoutes = ['/login', '/register'];
    const isAuthRoute = authRoutes.some((route) => pathname.includes(route));

    if (isAuthRoute) {
        // TODO: Vérifier si l'utilisateur est déjà connecté
        const token = request.cookies.get('auth_token')?.value;

        if (token) {
            // Rediriger vers le compte si déjà connecté
            const locale = pathname.split('/')[1];
            return NextResponse.redirect(new URL(`/${locale}/account`, request.url));
        }
    }

    return NextResponse.next();
}

/**
 * Détermine la locale à utiliser
 */
function getLocale(request: NextRequest): string {
    // 1. Vérifier le cookie de préférence
    const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
    if (localeCookie && i18n.locales.includes(localeCookie as any)) {
        return localeCookie;
    }

    // 2. Vérifier l'en-tête Accept-Language
    const acceptLanguage = request.headers.get('accept-language');
    if (acceptLanguage) {
        const preferredLocale = acceptLanguage
            .split(',')[0]
            .split('-')[0]
            .toLowerCase();

        if (i18n.locales.includes(preferredLocale as any)) {
            return preferredLocale;
        }
    }

    // 3. Utiliser la locale par défaut
    return i18n.defaultLocale;
}

/**
 * Configuration du matcher
 * Définit les chemins sur lesquels le middleware doit s'exécuter
 */
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder files
         */
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|logo).*)',
    ],
};
