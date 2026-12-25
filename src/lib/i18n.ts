import type { AlternateLink, Locale, LocalePaths } from '../content/types';
import { languages, localeRoot, locales } from './languages';
import { withTrailingSlash } from './site-links.js';

export { locales };
const configuredSiteUrl = process.env.SITE_URL ?? import.meta.env.SITE ?? 'https://life-story.ai/';
const siteUrl = new URL(configuredSiteUrl);
const pathPrefix = siteUrl ? siteUrl.pathname.replace(/\/$/, '') : '';

export function localePath(locale: Locale) {
  return localeRoot(locale);
}

/** Adds the configured base path and the trailing slash every page URL ends with. */
export function withSitePath(path: string) {
  if (!path.startsWith('/')) {
    return path;
  }

  if (!pathPrefix || path === pathPrefix || path.startsWith(`${pathPrefix}/`)) {
    return withTrailingSlash(path);
  }

  return withTrailingSlash(path === '/' ? `${pathPrefix}/` : `${pathPrefix}${path}`);
}

export function absoluteSiteUrl(path: string) {
  if (!siteUrl) {
    return path;
  }

  return new URL(withSitePath(path), siteUrl.origin).toString();
}

/** hreflang links of a page that exists at `paths`; x-default is the English page, or the only one there is. */
export function hreflangLinks(paths: LocalePaths): AlternateLink[] {
  const existing = locales.filter((locale) => paths[locale]).map((locale) => ({ hreflang: languages[locale].hreflang, href: paths[locale]! }));
  const fallback = paths.en ?? existing[0]?.href;
  return fallback ? [...existing, { hreflang: 'x-default', href: fallback }] : existing;
}

/** The language menu of a page: its translation where there is one, else the home page in that language. */
export function otherLanguages(current: Locale, paths: LocalePaths = {}) {
  return locales
    .filter((locale) => locale !== current)
    .map((locale) => ({ label: languages[locale].name, tag: languages[locale].tag, href: paths[locale] ?? localeRoot(locale) }));
}

/** The same path under the root of every language: "/team", "/fr/team", "/es/team"... */
export function pathsInEveryLanguage(path: string): LocalePaths {
  return Object.fromEntries(locales.map((locale) => [locale, locale === 'en' ? path : `${localeRoot(locale)}${path}`]));
}
