import type { LandingVariantKey, Locale } from './types';

/**
 * URL of each landing variant per locale. A variant listed in both locales is
 * a translation pair: the pages link to each other (language switch and
 * hreflang). Paths are written without the trailing slash; the URL helpers add it.
 */
export const landingVariantPaths: Record<LandingVariantKey, Partial<Record<Locale, string>>> = {
  gift: { en: '/gift', fr: '/fr-cadeau-biographie' },
  autobiography: { en: '/autobiography', fr: '/autobiographie' },
  motherBiography: { en: '/mother-biography', fr: '/fr-biographie-mere' },
  grandmotherBiography: { en: '/grandmother-biography' },
  childhoodBook: { en: '/childhood-book' },
};

export function landingVariantPath(variant: LandingVariantKey, locale: Locale) {
  const path = landingVariantPaths[variant][locale];
  if (!path) {
    throw new Error(`The "${variant}" landing page has no ${locale} URL.`);
  }
  return path;
}

/** hreflang alternates for a variant: every locale it exists in, x-default = English. */
export function landingVariantAlternates(variant: LandingVariantKey) {
  const paths = landingVariantPaths[variant];
  return [
    ...(Object.entries(paths) as Array<[Locale, string]>).map(([locale, href]) => ({ hreflang: locale, href })),
    ...(paths.en ? [{ hreflang: 'x-default', href: paths.en }] : []),
  ];
}
