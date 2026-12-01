import type { Locale } from '../content/types';

export const APP_ORIGIN = 'https://app.life-story.ai';

/** Stripe/app product identifiers, see ProductConfig in the app. */
export type AppProduct = 'digital' | 'standard' | 'premium';

interface RegistrationLinkOptions {
  locale: Locale;
  product?: AppProduct;
  gift?: boolean;
}

/**
 * Builds a checkout link to the app. Parameter order is kept stable
 * (product, locale, gift) so links stay easy to read in analytics.
 */
export function registrationHref({ locale, product, gift = false }: RegistrationLinkOptions) {
  const params = new URLSearchParams();
  if (product) params.set('product', product);
  params.set('locale', locale);
  if (gift) params.set('gift', 'true');
  return `${APP_ORIGIN}/registrations/new?${params.toString()}`;
}

export function isCheckoutHref(href: string) {
  return href.startsWith(`${APP_ORIGIN}/registrations/new`);
}

/** Adds (or replaces) a query parameter on an absolute app link. */
export function withQueryParam(href: string, key: string, value: string) {
  const url = new URL(href);
  url.searchParams.set(key, value);
  return url.toString();
}
