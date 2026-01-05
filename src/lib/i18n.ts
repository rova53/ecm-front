import { i18n, type Locale } from '@/config/i18n.config';

/**
 * Dictionnaires de traduction
 */
const dictionaries = {
    fr: () => import('@/locales/fr.json').then((module) => module.default),
    en: () => import('@/locales/en.json').then((module) => module.default),
    es: () => import('@/locales/es.json').then((module) => module.default),
    de: () => import('@/locales/de.json').then((module) => module.default),
};

/**
 * Récupère le dictionnaire pour une locale donnée
 */
export const getDictionary = async (locale: Locale) => {
    return dictionaries[locale]?.() ?? dictionaries[i18n.defaultLocale]();
};

/**
 * Type du dictionnaire
 */
export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
