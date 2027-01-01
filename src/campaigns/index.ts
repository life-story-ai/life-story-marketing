/**
 * Seasonal campaigns: the single place components ask "is a campaign running,
 * and what does it change?". Campaigns live in ./definitions,
 * are switched on in ./config.ts, and share the wording of ./offer-copy.ts.
 *
 * The site is static, so a campaign is selected when the site is built.
 * The deploy workflow rebuilds every morning (see .github/workflows/deploy_pages.yml),
 * and a small client-side guard (CampaignGuard.astro) hides campaign-only content
 * if a visitor loads a page built before the end date.
 *
 * Set CAMPAIGN_NOW=2026-12-27T00:00:00Z at build time to preview another date.
 */
import type { AnnouncementContent, LandingPageContent, LandingPageKind, Locale } from '../content/types';
import { discountedPlanPrice, planPrice } from '../content/product-facts';
import { isCheckoutHref, withQueryParam } from '../lib/app-links';
import { languages } from '../lib/languages';
import { frenchTypography } from '../lib/text';
import { CAMPAIGNS_ENABLED, campaigns } from './config';
import { offerCopy } from './offer-copy';
import type { ActiveOffer, CampaignCopy, CampaignDefinition, CampaignView, LandingPatch } from './types';

export type { CampaignView } from './types';

function buildTime() {
  const override = process.env.CAMPAIGN_NOW;
  const date = override ? new Date(override) : new Date();
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid CAMPAIGN_NOW value: ${override}`);
  }
  return date;
}

const now = buildTime();

function isRunning(startsAt: string, endsAt: string, at: Date) {
  return Date.parse(startsAt) <= at.getTime() && at.getTime() < Date.parse(endsAt);
}

// Dates must carry a zone (Z or +hh:mm) so the build machine's timezone never matters.
const ZONED_DATE = /(Z|[+-]\d{2}:\d{2})$/;

function offerDeadlines(campaign: CampaignDefinition) {
  return campaign.offer?.deadlines ?? [campaign.endsAt];
}

function validate(campaign: CampaignDefinition) {
  const deadlines = offerDeadlines(campaign);
  for (const value of [campaign.startsAt, campaign.endsAt, ...deadlines]) {
    if (Number.isNaN(Date.parse(value)) || !ZONED_DATE.test(value)) {
      throw new Error(`Campaign "${campaign.id}" has an invalid date (ISO with Z or an offset expected): ${value}`);
    }
  }
  for (const [locale, copy] of Object.entries(campaign.copy)) {
    if (campaign.offer?.enabled && !copy.offerName) {
      throw new Error(`Campaign "${campaign.id}" has an offer without a name (offerName) in "${locale}".`);
    }
  }
  const times = [campaign.startsAt, ...deadlines].map((value) => Date.parse(value));
  if (!deadlines.length || times.some((time, index) => index > 0 && time <= times[index - 1]) || times[times.length - 1] > Date.parse(campaign.endsAt)) {
    throw new Error(`Campaign "${campaign.id}": the deadlines of the offer must be in order, within the dates of the campaign.`);
  }
}

campaigns.forEach(validate);

export function getActiveCampaign(at: Date = now): CampaignDefinition | undefined {
  if (!CAMPAIGNS_ENABLED) return undefined;
  return campaigns.find((campaign) => isRunning(campaign.startsAt, campaign.endsAt, at));
}

function resolveOffer(campaign: CampaignDefinition, locale: Locale, at: Date): ActiveOffer | undefined {
  const { offer } = campaign;
  if (!offer?.enabled) return undefined;
  const code = typeof offer.code === 'string' ? offer.code : offer.code[locale];
  const deadlines = offerDeadlines(campaign);
  const current = deadlines.findIndex((deadline) => isRunning(campaign.startsAt, deadline, at));
  if (!code || current === -1) return undefined;
  return {
    code,
    percentOff: offer.percentOff,
    pricePlan: offer.pricePlan,
    endsAt: deadlines[deadlines.length - 1],
    deadline: deadlines[current],
    extended: current > 0,
  };
}

/**
 * The last day of a deadline, e.g. "January 15". Deadlines fall at 08:00 UTC,
 * which is midnight at UTC-8 ("Etc/GMT+8", whatever the season).
 */
function deadlineLabel(deadline: string, locale: Locale) {
  const text = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : languages[locale].tag, {
    day: 'numeric',
    month: 'long',
    timeZone: 'Etc/GMT+8',
  }).format(new Date(Date.parse(deadline) - 1));
  // First day of the month as an ordinal where the language wants it; the date stays on one line.
  const label = locale === 'fr' ? text.replace(/^1 /, '1er ') : locale === 'pt' ? text.replace(/^1 /, '1º ') : text;
  return label.replace(/ /g, '\u00a0');
}

/** The banner while an offer runs: the campaign's own opening, then the terms of the offer. */
function offerAnnouncement(copy: CampaignCopy, locale: Locale, extended: boolean): AnnouncementContent {
  const shared = offerCopy[locale];
  const { text, shortText = text } = copy.offerLead ?? copy.announcement;
  const terms = extended ? shared.extended : shared.current;
  const join = (lead: string, line: string) => (locale === 'zh' ? `${lead}${line}` : `${lead} ${line}`);
  return {
    text: join(text, terms.announcement),
    shortText: join(shortText, terms.shortAnnouncement),
    link: copy.announcement.link,
    offer: shared.chip,
  };
}

/** Replaces the placeholders ({code}, {percent}, {date}...) in every string of `value`. */
function fillPlaceholders<T>(value: T, values: Record<string, string>): T {
  if (typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => fillPlaceholders(item, values)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillPlaceholders(item, values)])) as T;
  }
  return value;
}

/** The active campaign resolved for one locale, or undefined when none runs or it has no copy in that language. */
export function getCampaignView(locale: Locale, at: Date = now): CampaignView | undefined {
  const campaign = getActiveCampaign(at);
  if (!campaign) return undefined;

  const copy = campaign.copy[locale];
  if (!copy) return undefined;
  const offer = resolveOffer(campaign, locale, at);
  const terms = offer && (offer.extended ? offerCopy[locale].extended : offerCopy[locale].current);
  const placeholders: Record<string, string> = offer
    ? {
        code: offer.code,
        percent: String(offer.percentOff),
        offer: copy.offerName ?? '',
        date: deadlineLabel(offer.deadline, locale),
        oldPrice: planPrice(offer.pricePlan, locale),
        newPrice: discountedPlanPrice(offer.pricePlan, locale, offer.percentOff),
      }
    : {};

  const view = fillPlaceholders(
    {
      id: campaign.id,
      endsAt: campaign.endsAt,
      theme: campaign.theme,
      announcement: copy.announcement,
      offerAnnouncement: offer ? offerAnnouncement(copy, locale, offer.extended) : undefined,
      offer,
      pricingNotice: terms?.notice,
      offerPriceNote: offer ? offerCopy[locale].priceNote : undefined,
      pages: copy.pages ?? {},
      faqNotes: copy.faqNotes ?? {},
    },
    placeholders,
  );
  return locale === 'fr' ? frenchTypography(view) : view;
}

/**
 * Attributes for <html>: theme name and tokens, plus the dates the
 * client-side guard (CampaignGuard.astro) compares with the visitor's clock.
 */
export function getCampaignDocumentAttributes(locale: Locale, at: Date = now): Record<string, string> {
  const view = getCampaignView(locale, at);
  if (!view) return {};

  const style = Object.entries(view.theme.tokens)
    .map(([token, value]) => `${token}:${value}`)
    .join(';');

  return {
    'data-campaign-theme': view.theme.name,
    'data-campaign-until': view.endsAt,
    ...(view.offer ? { 'data-offer-until': view.offer.endsAt } : {}),
    ...(style ? { style } : {}),
  };
}

/**
 * Adds `promo=<code>` to a checkout link while an offer runs, picking the
 * code from the link's own `locale` parameter. For links outside landing
 * content (blog markdown, blog call to action).
 */
export function withActiveOfferPromo(href: string, at: Date = now) {
  if (!isCheckoutHref(href)) return href;
  const locale = new URL(href).searchParams.get('locale') as Locale;
  const offer = getCampaignView(locale, at)?.offer;
  return offer ? withQueryParam(href, 'promo', offer.code) : href;
}

/** Calls `transform` on every `href` string found in `value`. */
function mapHrefs<T>(value: T, transform: (href: string) => string): T {
  if (Array.isArray(value)) {
    return value.map((item) => mapHrefs(item, transform)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        key === 'href' && typeof item === 'string' ? transform(item) : mapHrefs(item, transform),
      ]),
    ) as T;
  }
  return value;
}

function applyPatch(content: LandingPageContent, patch: LandingPatch, until: string): LandingPageContent {
  return {
    ...content,
    hero: { ...content.hero, ...patch.hero },
    finalCta: { ...content.finalCta, ...patch.finalCta },
    nav: patch.buyCta
      ? { ...content.nav, buyCta: patch.buyCta, campaignFallback: { until, buyCta: content.nav.buyCta } }
      : content.nav,
  };
}

/**
 * Returns `content` as the active campaign wants it on this kind of page:
 * hero, final call to action and header button overrides, the pricing notice,
 * and `promo=<code>` on checkout links while an offer runs.
 */
export function applyCampaign(content: LandingPageContent, page: LandingPageKind, at: Date = now): LandingPageContent {
  const view = getCampaignView(content.locale, at);
  if (!view) return content;

  const patch = view.pages[page];
  let next = patch ? applyPatch(content, patch, view.endsAt) : content;

  if (Object.keys(view.faqNotes).length) {
    next = {
      ...next,
      faq: {
        ...next.faq,
        items: next.faq.items.map((item) =>
          view.faqNotes[item.id] ? { ...item, campaignNote: { text: view.faqNotes[item.id], until: view.endsAt } } : item,
        ),
      },
    };
  }

  if (view.offer) {
    const { code, endsAt } = view.offer;
    next = mapHrefs(next, (href) => (isCheckoutHref(href) ? withQueryParam(href, 'promo', code) : href));
    if (view.pricingNotice) {
      next = { ...next, pricing: { ...next.pricing, notice: { text: view.pricingNotice, until: endsAt } } };
    }
    if (view.offerPriceNote) {
      const offerNote = { text: view.offerPriceNote, until: endsAt };
      next = { ...next, hero: { ...next.hero, offerNote }, finalCta: { ...next.finalCta, offerNote } };
    }
  }

  return {
    ...next,
    campaign: {
      until: view.endsAt,
      fallback: { hero: content.hero, finalCta: content.finalCta },
    },
  };
}
