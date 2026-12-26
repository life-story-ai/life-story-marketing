import type { Locale } from '../content/types';

interface Language {
  /** Its name in itself, for the language menus. */
  name: string;
  /** For the header button. */
  short: string;
  /** BCP 47 tag of <html lang>: tells browsers which letters, hyphens and voice to use. */
  tag: string;
  /** Broader than `tag` where one page serves every country of a language. */
  hreflang: string;
  openGraph: string;
  /** Before our address, in the footer. */
  email: string;
  /** The app charges the same currency (AppLanguage in the app's repository). */
  currency: 'USD' | 'EUR';
}

/** Every language of the site. To add one, see the README. */
export const languages: Record<Locale, Language> = {
  en: { name: 'English', short: 'EN', tag: 'en', hreflang: 'en', openGraph: 'en_US', email: 'Email', currency: 'USD' },
  fr: { name: 'Français', short: 'FR', tag: 'fr', hreflang: 'fr', openGraph: 'fr_FR', email: 'Email', currency: 'EUR' },
  es: { name: 'Español', short: 'ES', tag: 'es', hreflang: 'es', openGraph: 'es_ES', email: 'Correo', currency: 'EUR' },
  de: { name: 'Deutsch', short: 'DE', tag: 'de', hreflang: 'de', openGraph: 'de_DE', email: 'E-Mail', currency: 'EUR' },
  it: { name: 'Italiano', short: 'IT', tag: 'it', hreflang: 'it', openGraph: 'it_IT', email: 'E-mail', currency: 'EUR' },
  pt: { name: 'Português', short: 'PT', tag: 'pt-BR', hreflang: 'pt', openGraph: 'pt_BR', email: 'E-mail', currency: 'USD' },
  zh: { name: '简体中文', short: '中文', tag: 'zh-Hans', hreflang: 'zh-Hans', openGraph: 'zh_CN', email: '电子邮箱', currency: 'USD' },
};

export const locales = Object.keys(languages) as Locale[];

/** The languages whose pages are built by src/pages/[locale]; English and French have their own files and old addresses. */
export const translatedLocales = ['es', 'de', 'it', 'pt', 'zh'] as const satisfies readonly Locale[];
export type TranslatedLocale = (typeof translatedLocales)[number];

export function localeRoot(locale: Locale) {
  return locale === 'en' ? '/' : `/${locale}`;
}

/** The blog only exists in English and French: the other languages link to the English one. */
export function blogLocale(locale: Locale): 'en' | 'fr' {
  return locale === 'fr' ? 'fr' : 'en';
}
