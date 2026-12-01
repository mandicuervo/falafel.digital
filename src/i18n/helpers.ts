import { es, type TranslationKey } from './es.ts';
import { pt } from './pt.ts';
import { en } from './en.ts';

export const locales = ['es', 'pt', 'en'] as const;
export type Locale = (typeof locales)[number];
export type LocalizedPage = 'home' | 'services' | 'contact';
export type HomeSection =
  | 'services'
  | 'process'
  | 'packages'
  | 'cases'
  | 'faq'
  | 'contact';

const homeSectionIds = {
  es: {
    services: 'servicios',
    process: 'proceso',
    packages: 'paquetes',
    cases: 'casos',
    faq: 'faq',
    contact: 'contacto',
  },
  pt: {
    services: 'servicos',
    process: 'processo',
    packages: 'pacotes',
    cases: 'projetos',
    faq: 'faq',
    contact: 'contato',
  },
  en: {
    services: 'services',
    process: 'process',
    packages: 'packages',
    cases: 'projects',
    faq: 'faq',
    contact: 'contact',
  },
} as const satisfies Record<Locale, Record<HomeSection, string>>;

const localizedPages = {
  es: {
    home: '/es/',
    services: '/es/servicios/',
    contact: '/es/contacto/',
  },
  pt: {
    home: '/pt/',
    services: '/pt/servicos/',
    contact: '/pt/contato/',
  },
  en: {
    home: '/en/',
    services: '/en/services/',
    contact: '/en/contact/',
  },
} as const satisfies Record<Locale, Record<LocalizedPage, string>>;

const dictionaries = { es, pt, en } satisfies Record<
  Locale,
  Record<TranslationKey, string>
>;

const pageNames: LocalizedPage[] = ['home', 'services', 'contact'];

export type Dictionary = Record<TranslationKey, string>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getTranslation(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale][key];
}

export function getSectionId(locale: Locale, section: HomeSection): string {
  return homeSectionIds[locale][section];
}

export function getLocalizedPageUrl(locale: Locale, page: LocalizedPage): string {
  return localizedPages[locale][page];
}

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export function getAlternateLocaleUrl(
  currentUrl: URL,
  targetLocale: Locale,
): string {
  const localeMatch = currentUrl.pathname.match(/^\/(es|pt|en)(?=\/|$)/);
  const currentLocalePrefix = localeMatch?.[1];

  if (!currentLocalePrefix && currentUrl.pathname !== '/') {
    throw new RangeError(`URL does not start with a supported locale: ${currentUrl.pathname}`);
  }

  const currentLocale: Locale =
    currentLocalePrefix === 'pt'
      ? 'pt'
      : currentLocalePrefix === 'en'
        ? 'en'
        : 'es';
  const currentLocalizedPath =
    currentUrl.pathname.replace(/^\/(es|pt|en)(?=\/|$)/, '') || '/';
  const normalizedCurrentPath = normalizePath(currentLocalizedPath);
  const currentPage = pageNames.find(
    (page) =>
      normalizePath(
        localizedPages[currentLocale][page].replace(/^\/(es|pt|en)/, ''),
      ) === normalizedCurrentPath,
  );
  const hasTrailingSlash = currentUrl.pathname.endsWith('/');
  const localizedPath = currentPage
    ? localizedPages[targetLocale][currentPage]
    : `/${targetLocale}${
        normalizedCurrentPath === '/'
          ? '/'
          : `${normalizedCurrentPath}${hasTrailingSlash ? '/' : ''}`
      }`;

  return `${localizedPath}${currentUrl.search}${currentUrl.hash}`;
}
