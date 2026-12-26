import type { LandingPageContent, LandingVariantKey, Locale } from './types';
import { enContent } from './site.en';
import { frContent } from './site.fr';
import { esContent } from './site.es';
import { deContent } from './site.de';
import { itContent } from './site.it';
import { ptContent } from './site.pt';
import { zhContent } from './site.zh';
import { getLandingPageVariantContent as buildLandingPageVariantContent } from './landing-variants';
import { frenchTypography } from '../lib/text';
import { applyCampaign } from '../campaigns';

/** Regular content, without any seasonal campaign. */
export const landingPageContent: Record<Locale, LandingPageContent> = {
  en: enContent,
  fr: frContent,
  es: esContent,
  de: deContent,
  it: itContent,
  pt: ptContent,
  zh: zhContent,
};

function typeset(content: LandingPageContent) {
  return content.locale === 'fr' ? frenchTypography(content) : content;
}

/** Home page content for a locale, with the active campaign applied. */
export function getLandingPageContent(locale: Locale) {
  return typeset(applyCampaign(landingPageContent[locale], 'home'));
}

/**
 * Variant landing page content for a locale, built on that locale's home page,
 * with the active campaign applied.
 */
export function getLandingPageVariantContent(variant: LandingVariantKey, locale: Locale = 'en') {
  return typeset(applyCampaign(buildLandingPageVariantContent(landingPageContent[locale], variant), variant));
}
