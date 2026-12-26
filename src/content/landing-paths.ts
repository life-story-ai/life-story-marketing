import type { LandingVariantKey, Locale, LocalePaths } from './types';

/**
 * URL of each landing variant per locale. The locales of a variant are
 * translations of each other: the pages link to each other (language switch and
 * hreflang). Paths are written without the trailing slash; the URL helpers add it.
 */
export const landingVariantPaths: Record<LandingVariantKey, LocalePaths> = {
  gift: {
    en: '/gift',
    fr: '/fr-cadeau-biographie',
    es: '/es/regalar-biografia',
    de: '/de/biografie-verschenken',
    it: '/it/regalare-biografia',
    pt: '/pt/presentear-biografia',
    zh: '/zh/gift',
  },
  autobiography: {
    en: '/autobiography',
    fr: '/autobiographie',
    es: '/es/autobiografia',
    de: '/de/autobiografie',
    it: '/it/autobiografia',
    pt: '/pt/autobiografia',
    zh: '/zh/autobiography',
  },
  motherBiography: {
    en: '/mother-biography',
    fr: '/fr-biographie-mere',
    es: '/es/biografia-madre',
    de: '/de/biografie-mutter',
    it: '/it/biografia-madre',
    pt: '/pt/biografia-mae',
    zh: '/zh/mother-biography',
  },
  grandmotherBiography: {
    en: '/grandmother-biography',
    es: '/es/biografia-abuela',
    de: '/de/biografie-grossmutter',
    it: '/it/biografia-nonna',
    pt: '/pt/biografia-avo',
    zh: '/zh/grandmother-biography',
  },
  childhoodBook: {
    en: '/childhood-book',
    es: '/es/libro-infancia',
    de: '/de/kindheitsbuch',
    it: '/it/libro-infanzia',
    pt: '/pt/livro-infancia',
    zh: '/zh/childhood-book',
  },
};

export function landingVariantPath(variant: LandingVariantKey, locale: Locale) {
  const path = landingVariantPaths[variant][locale];
  if (!path) {
    throw new Error(`The "${variant}" landing page has no ${locale} URL.`);
  }
  return path;
}
