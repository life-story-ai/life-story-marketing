import type { LandingPageContent, LandingVariantKey, Locale } from './types';
import { enContent } from './site.en';
import { frContent } from './site.fr';
import { getLandingPageVariantContent as buildLandingPageVariantContent } from './landing-variants';
import { frenchTypography, normalizeCopy } from '../lib/text';
import { applyCampaign } from '../campaigns';

/** Regular content, without any seasonal campaign. */
export const landingPageContent: Record<Locale, LandingPageContent> = {
  en: normalizeCopy(enContent),
  fr: normalizeCopy(frContent),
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
