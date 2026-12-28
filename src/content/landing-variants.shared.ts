/** What the landing variants of every language are built with (landing-variants.ts and landing-variants.<locale>.ts). */
import type { GalleryCard, LandingPageContent, LandingVariantKey, LinkItem, Locale, VariantChrome } from './types';
import { giftOptions } from './gift-options';
import { planPrice, productFacts } from './product-facts';
import { landingVariantPaths } from './landing-paths';
import { isCheckoutHref, registrationHref, withQueryParam } from '../lib/app-links';
import { es } from './pages.es';
import { de } from './pages.de';
import { it } from './pages.it';
import { pt } from './pages.pt';
import { zh } from './pages.zh';

export type LandingVariantFactory = (base: LandingPageContent) => LandingPageContent;
type VariantOverrides = Omit<Partial<LandingPageContent>, 'locale' | 'nav' | 'footer'>;

export const maxPages = productFacts.printedBookMaxColorPages;

/** Checkout links and price of the main plan. */
export function variantLinks(locale: Locale) {
  return {
    start: registrationHref({ locale, product: 'standard' }),
    gift: registrationHref({ locale, product: 'standard', gift: true }),
    price: planPrice('author', locale),
  };
}

/** Locale-specific wording shared by every variant. */
const chrome: Record<Locale, VariantChrome> = {
  en: {
    seeAlsoTitle: 'See also',
    variantLinks: {
      gift: { label: 'Gift a biography', href: '/gift' },
      autobiography: { label: 'Autobiography', href: '/autobiography' },
      motherBiography: { label: 'Mother biography', href: '/mother-biography' },
      grandmotherBiography: { label: 'Grandmother biography', href: '/grandmother-biography' },
      childhoodBook: { label: 'Childhood book', href: '/childhood-book' },
    },
    impact: { label: 'Impact', href: '/impact' },
    productTruth: {
      customizationDescription: `Add the finishing touch before receiving a printed book of up to ${maxPages} pages.`,
      photoTitle: 'Put as many photos as you like in the stories',
      photoDescription: 'Place them between the paragraphs where they belong. Old, dark or crooked photos can be repaired in the app.',
      printedRowLabel: 'Printed book',
      printedTooltip: `Up to ${maxPages} printed color pages`,
      photoRowLabel: 'Photos',
      photoValue: 'Unlimited photos',
    },
  },
  fr: {
    seeAlsoTitle: 'Voir aussi',
    variantLinks: {
      gift: { label: 'Offrir une biographie', href: '/fr-cadeau-biographie' },
      autobiography: { label: 'Écrire son autobiographie', href: '/autobiographie' },
      motherBiography: { label: 'Biographie de sa mère', href: '/fr-biographie-mere' },
      grandmotherBiography: { label: 'Biographie grand-mère', href: '/fr/blog/write-your-grandmothers-biography' },
    },
    impact: { label: 'Impact', href: '/fr/impact' },
    productTruth: {
      customizationDescription: `Ajoutez la touche finale avant de recevoir un livre imprimé de ${maxPages} pages maximum.`,
      photoTitle: 'Placez autant de photos que vous le souhaitez dans les histoires',
      photoDescription: "Placez-les entre les paragraphes, là où vous en parlez. Les vieilles photos sombres ou penchées se réparent dans l'application.",
      printedRowLabel: 'Livre imprimé',
      printedTooltip: `Jusqu'à ${maxPages} pages imprimées en couleur`,
      photoRowLabel: 'Photos',
      photoValue: 'Photos illimitées',
    },
  },
  es: es.chrome,
  de: de.chrome,
  it: it.chrome,
  pt: pt.chrome,
  zh: zh.chrome,
};

export function faqSubset(base: LandingPageContent, ids: string[]) {
  const items = ids
    .map((id) => base.faq.items.find((item) => item.id === id))
    .filter((item): item is LandingPageContent['faq']['items'][number] => Boolean(item));

  return {
    ...base.faq,
    items,
  };
}

function withProductTruth(base: LandingPageContent): Pick<LandingPageContent, 'customization' | 'pricing'> {
  const truth = chrome[base.locale].productTruth;

  return {
    customization: {
      ...base.customization,
      description: truth.customizationDescription,
      items: base.customization.items.map((item) =>
        item.icon === 'photo' ? { ...item, title: truth.photoTitle, description: truth.photoDescription } : item,
      ),
    },
    pricing: {
      ...base.pricing,
      rows: base.pricing.rows.map((row) => {
        if (row.label === truth.printedRowLabel) {
          return { ...row, tooltip: truth.printedTooltip };
        }

        if (row.label === truth.photoRowLabel) {
          return { ...row, values: row.values.map(() => truth.photoValue) };
        }

        return row;
      }),
    },
  };
}

function footerWithVariantLinks(base: LandingPageContent, current: LandingVariantKey): LandingPageContent['footer'] {
  const { seeAlsoTitle, variantLinks, impact } = chrome[base.locale];
  const otherVariants = Object.entries(variantLinks)
    .filter(([key]) => key !== current)
    .map(([, link]) => link);

  return {
    ...base.footer,
    legalLinks: base.footer.legalLinks.map((group) =>
      group.title === seeAlsoTitle ? { ...group, links: [...otherVariants, impact] } : group,
    ),
  };
}

function variantNav(
  base: LandingPageContent,
  navLinks: LinkItem[],
  buyCta?: LandingPageContent['nav']['buyCta'],
): LandingPageContent['nav'] {
  return {
    ...base.nav,
    links: navLinks,
    buyCta: buyCta ?? base.nav.buyCta,
  };
}

interface VariantDefinition {
  current: LandingVariantKey;
  nav: LinkItem[];
  buyCta?: LandingPageContent['nav']['buyCta'];
  /** Checkout links of the pricing plans are gift purchases on gift pages. */
  giftPlans?: boolean;
  overrides: VariantOverrides;
}

function asGift(href: string) {
  return isCheckoutHref(href) ? withQueryParam(href, 'gift', 'true') : href;
}

export function mergeBase(base: LandingPageContent, { current, nav, buyCta, giftPlans, overrides }: VariantDefinition) {
  const languagePaths = landingVariantPaths[current];
  const truth = withProductTruth(base);
  const pricing = giftPlans
    ? { ...truth.pricing, plans: truth.pricing.plans.map((plan) => ({ ...plan, cta: { ...plan.cta, href: asGift(plan.cta.href) } })) }
    : truth.pricing;
  const navigation = variantNav(base, nav, buyCta);
  const footer = footerWithVariantLinks(base, current);

  return {
    ...base,
    ...truth,
    pricing,
    ...(giftPlans ? { giftOptions: giftOptions[base.locale] } : {}),
    ...overrides,
    nav: { ...navigation, languagePaths },
    footer: { ...footer, languagePaths },
  };
}

export function card(title: string, description: string, image: GalleryCard['image'], alt: string): GalleryCard {
  return { title, description, image, alt };
}
