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
      access: { en: '6 months', fr: '6 mois' },
      includedBooks: 0,
      contributors: 1,
      extraBookUsd: 59,
      extraBookEur: 59,
    },
    author: {
      priceUsd: 99,
      priceEur: 99,
      access: { en: '1 year', fr: '1 an' },
      includedBooks: 1,
      contributors: 2,
      extraBookUsd: 39,
      extraBookEur: 39,
    },
    family: {
      priceUsd: 199,
      priceEur: 199,
      access: { en: '2 years', fr: '2 ans' },
      includedBooks: 5,
      contributors: 10,
      extraBookUsd: 29,
      extraBookEur: 29,
    },
  },
} as const;

export type PlanKey = keyof typeof productFacts.plans;

/** "$99" on English pages, "99 €" on French pages. */
export function formatPrice(amount: number, locale: 'en' | 'fr') {
  return locale === 'fr' ? `${amount} €` : `$${amount}`;
}

export function planPrice(plan: PlanKey, locale: 'en' | 'fr') {
  const facts = productFacts.plans[plan];
  return formatPrice(locale === 'fr' ? facts.priceEur : facts.priceUsd, locale);
}
