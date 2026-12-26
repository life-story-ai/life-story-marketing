/**
 * Schema.org data for landing pages, generated from product-facts.ts so
 * prices in the markup always match the prices on the page. No rating is
 * marked up: the Trustpilot score comes from another site.
 */
import type { SourceLocale, Locale } from '../content/types';
import { imageManifest } from '../content/images';
import { planAmount, productFacts, type PlanKey } from '../content/product-facts';
import { footerSocials } from '../content/site.shared';
import { translatedPages } from '../content/translated-pages';
import { absoluteSiteUrl, localePath } from './i18n';
import { languages } from './languages';

const planCopy: Record<SourceLocale, Record<PlanKey, { name: string; description: string }>> = {
  en: {
    starter: { name: 'Life Story AI – Digital', description: `Digital book, ${productFacts.plans.starter.access.en} of access, no printed book.` },
    author: { name: 'Life Story AI – Printed book', description: `One printed color book, ${productFacts.plans.author.access.en} of access, free worldwide shipping.` },
    family: { name: 'Life Story AI – Family', description: `Five printed color books, ${productFacts.plans.family.access.en} of access, up to ${productFacts.plans.family.contributors} participants.` },
  },
  fr: {
    starter: { name: 'Life Story AI – Livre numérique', description: `Livre numérique, accès ${productFacts.plans.starter.access.fr}, sans livre imprimé.` },
    author: { name: 'Life Story AI – Livre imprimé', description: `Un livre couleur imprimé, accès ${productFacts.plans.author.access.fr}, livraison offerte dans le monde entier.` },
    family: { name: 'Life Story AI – Famille', description: `Cinq livres couleur imprimés, accès ${productFacts.plans.family.access.fr}, jusqu’à ${productFacts.plans.family.contributors} participants.` },
  },
};

const productDescription: Record<SourceLocale, string> = {
  en: 'Guided biography: answer one question a week by voice or text, an AI biographer turns the answers into chapters, and you receive a printed book.',
  fr: 'Biographie guidée : répondez à une question par semaine à l’oral ou par écrit, une biographe IA en fait des chapitres, et vous recevez un livre imprimé.',
};

function productCopy(locale: Locale) {
  if (locale === 'en' || locale === 'fr') return { plans: planCopy[locale], product: productDescription[locale] };
  return translatedPages[locale].structuredData;
}

export function organizationData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${absoluteSiteUrl('/')}#organization`,
    name: 'Life Story AI',
    url: absoluteSiteUrl('/'),
    logo: absoluteSiteUrl(imageManifest.logoLarge.src),
    sameAs: footerSocials.map((social) => social.href),
  };
}

export function websiteData(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Life Story AI',
    url: absoluteSiteUrl(localePath(locale)),
    inLanguage: languages[locale].tag,
    publisher: { '@id': `${absoluteSiteUrl('/')}#organization` },
  };
}

/** The product with one Offer per plan, in the currency shown on pages of that locale. */
export function productData(locale: Locale, pagePath: string) {
  const copy = productCopy(locale);
  const pageUrl = absoluteSiteUrl(pagePath);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Life Story AI',
    description: copy.product,
    image: absoluteSiteUrl(imageManifest.heroFamilyBook.src),
    brand: { '@type': 'Brand', name: 'Life Story AI' },
    offers: (Object.keys(productFacts.plans) as PlanKey[]).map((plan) => {
      return {
        '@type': 'Offer',
        name: copy.plans[plan].name,
        description: copy.plans[plan].description,
        price: String(planAmount(plan, locale)),
        priceCurrency: languages[locale].currency,
        availability: 'https://schema.org/InStock',
        url: `${pageUrl}#new-pricing`,
      };
    }),
  };
}

/** Structured data for a page built from LandingPage. */
export function landingStructuredData(locale: Locale, pagePath: string, { home = false } = {}) {
  return [...(home ? [organizationData(), websiteData(locale)] : []), productData(locale, pagePath)];
}
