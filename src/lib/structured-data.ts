/**
 * Schema.org data for landing pages, generated from product-facts.ts so
 * prices in the markup always match the prices on the page. No rating is
 * marked up: the Trustpilot score comes from another site.
 */
import type { Locale } from '../content/types';
import { imageManifest } from '../content/images';
import { productFacts, type PlanKey } from '../content/product-facts';
import { footerSocials } from '../content/site.shared';
import { absoluteSiteUrl, localePath } from './i18n';

const planCopy: Record<Locale, Record<PlanKey, { name: string; description: string }>> = {
  en: {
    starter: { name: 'Life Story AI – Starter', description: `Digital book, ${productFacts.plans.starter.access.en} of access, no printed book.` },
    author: { name: 'Life Story AI – Author', description: `One printed color book, ${productFacts.plans.author.access.en} of access, free worldwide shipping.` },
    family: { name: 'Life Story AI – Family', description: `Five printed color books, ${productFacts.plans.family.access.en} of access, up to ${productFacts.plans.family.contributors} participants.` },
  },
  fr: {
    starter: { name: 'Life Story AI – Découverte', description: `Livre numérique, accès ${productFacts.plans.starter.access.fr}, sans livre imprimé.` },
    author: { name: 'Life Story AI – Auteur', description: `Un livre couleur imprimé, accès ${productFacts.plans.author.access.fr}, livraison offerte dans le monde entier.` },
    family: { name: 'Life Story AI – Famille', description: `Cinq livres couleur imprimés, accès ${productFacts.plans.family.access.fr}, jusqu’à ${productFacts.plans.family.contributors} participants.` },
  },
};

const productDescription: Record<Locale, string> = {
  en: 'Guided biography: answer one question a week by voice or text, an AI biographer turns the answers into chapters, and you receive a printed book.',
  fr: 'Biographie guidée : répondez à une question par semaine à l’oral ou par écrit, une biographe IA en fait des chapitres, et vous recevez un livre imprimé.',
};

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
    inLanguage: locale,
    publisher: { '@id': `${absoluteSiteUrl('/')}#organization` },
  };
}

/** The product with one Offer per plan, in the currency shown on pages of that locale. */
export function productData(locale: Locale, pagePath: string) {
  const currency = locale === 'fr' ? 'EUR' : 'USD';
  const pageUrl = absoluteSiteUrl(pagePath);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Life Story AI',
    description: productDescription[locale],
    image: absoluteSiteUrl(imageManifest.heroFamilyBook.src),
    brand: { '@type': 'Brand', name: 'Life Story AI' },
    offers: (Object.keys(productFacts.plans) as PlanKey[]).map((plan) => {
      const facts = productFacts.plans[plan];
      return {
        '@type': 'Offer',
        name: planCopy[locale][plan].name,
        description: planCopy[locale][plan].description,
        price: String(locale === 'fr' ? facts.priceEur : facts.priceUsd),
        priceCurrency: currency,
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
