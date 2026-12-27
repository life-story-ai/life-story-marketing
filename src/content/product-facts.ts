import type { Locale } from './types';
import { languages } from '../lib/languages';

export const productFacts = {
  printedBookMaxColorPages: 250,
  photosAreUnlimited: true,
  refundDays: 30,
  trustpilot: {
    profileUrl: 'https://www.trustpilot.com/review/life-story.ai',
    // Seen on Trustpilot on 1 December 2026.
    rating: '4.4',
    reviewCount: 23,
  },
  plans: {
    starter: {
      priceUsd: 49,
      priceEur: 49,
      access: { en: '6 months', fr: '6 mois', es: '6 meses', de: '6 Monate', it: '6 mesi', pt: '6 meses', zh: '6 个月' },
      includedBooks: 0,
      contributors: 1,
      extraBookUsd: 59,
      extraBookEur: 59,
    },
    author: {
      priceUsd: 99,
      priceEur: 99,
      access: { en: '1 year', fr: '1 an', es: '1 año', de: '1 Jahr', it: '1 anno', pt: '1 ano', zh: '1 年' },
      includedBooks: 1,
      contributors: 2,
      extraBookUsd: 39,
      extraBookEur: 39,
    },
    family: {
      priceUsd: 199,
      priceEur: 199,
      access: { en: '2 years', fr: '2 ans', es: '2 años', de: '2 Jahre', it: '2 anni', pt: '2 anos', zh: '2 年' },
      includedBooks: 5,
      contributors: 10,
      extraBookUsd: 29,
      extraBookEur: 29,
    },
  },
  /** Sent by post on top of a gift, delivery included. Same prices as in the app. */
  giftsByPost: {
    card: { priceUsd: 15, priceEur: 15 },
    book: { priceUsd: 29, priceEur: 29 },
  },
} as const;

export type PlanKey = keyof typeof productFacts.plans;

/** "$99" in English, "US$ 99" in Portuguese, "US$99" in Chinese, "99 €" in the languages of the euro. */
export function formatPrice(amount: number, locale: Locale) {
  // Cents only when needed: "$99", "$79.20", "79,20 €".
  const rounded = Math.round(amount * 100) / 100;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  if (languages[locale].currency === 'EUR') return `${text.replace('.', ',')} €`;
  if (locale === 'pt') return `US$ ${text.replace('.', ',')}`;
  return locale === 'zh' ? `US$${text}` : `$${text}`;
}

/** The amount in the currency of the locale. */
function amountIn(locale: Locale, amounts: { usd: number; eur: number }) {
  return languages[locale].currency === 'EUR' ? amounts.eur : amounts.usd;
}

/** Amount of a plan in the currency of the locale, for structured data. */
export function planAmount(plan: PlanKey, locale: Locale) {
  const facts = productFacts.plans[plan];
  return amountIn(locale, { usd: facts.priceUsd, eur: facts.priceEur });
}

/** Price of a plan after a percentage discount, formatted for the locale. */
export function discountedPlanPrice(plan: PlanKey, locale: Locale, percentOff: number) {
  return formatPrice((planAmount(plan, locale) * (100 - percentOff)) / 100, locale);
}

export function planPrice(plan: PlanKey, locale: Locale) {
  return formatPrice(planAmount(plan, locale), locale);
}

export function giftByPostPrice(gift: keyof typeof productFacts.giftsByPost, locale: Locale) {
  const { priceUsd, priceEur } = productFacts.giftsByPost[gift];
  return formatPrice(amountIn(locale, { usd: priceUsd, eur: priceEur }), locale);
}

/** Price of one more printed copy with a plan. */
export function extraBookPrice(plan: PlanKey, locale: Locale) {
  const facts = productFacts.plans[plan];
  return formatPrice(amountIn(locale, { usd: facts.extraBookUsd, eur: facts.extraBookEur }), locale);
}
