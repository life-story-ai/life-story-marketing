import type { PlanKey } from '../content/product-facts';
import type { AnnouncementContent, CtaItem, LandingPageContent, LandingPageKind, Locale } from '../content/types';

/**
 * Theme tokens are CSS custom properties set on <html> while a campaign runs.
 * Defaults for every token live in src/styles/site.css (`:root`), so a theme
 * only lists the tokens it changes.
 */
export type CampaignThemeTokens = Partial<Record<`--campaign-${string}`, string>>;

export interface CampaignTheme {
  /** Exposed as `data-campaign-theme` on <html>, for an optional theme stylesheet. */
  name: string;
  tokens: CampaignThemeTokens;
}

export interface CampaignOffer {
  /** Ship offers disabled until the app accepts the codes. */
  enabled: boolean;
  /** Plan whose price is shown before/after the discount ({oldPrice}/{newPrice}). */
  pricePlan: PlanKey;
  percentOff: number;
  /**
   * Code shown on the pages and appended to checkout links as `promo=<code>`:
   * one for every language, or one per language (none: no offer in that language).
   */
  code: string | Partial<Record<Locale, string>>;
  /**
   * End dates announced one after the other (ISO date-times, in order). The
   * first is announced from the start; once it has passed, the next one is, as
   * an extension. The offer runs until the last. Defaults to the campaign end.
   * The dates shown are derived from these (see `deadlineLabel`).
   */
  deadlines?: string[];
}

/** Content a campaign may replace on one kind of landing page. */
export interface LandingPatch {
  hero?: Partial<LandingPageContent['hero']>;
  finalCta?: Partial<LandingPageContent['finalCta']>;
  /** Header button. */
  buyCta?: CtaItem;
}

/**
 * Copy for one locale. The wording of the offer itself (percentage, code, date)
 * is shared by every campaign: see ./offer-copy.ts.
 */
export interface CampaignCopy {
  /** Banner while no offer runs. */
  announcement: AnnouncementContent;
  /** Name of the offer, above the prices, e.g. "New Year offer". */
  offerName?: string;
  /** Opens the banner while the offer runs, before the offer's terms. Defaults to the announcement's text. */
  offerLead?: Pick<AnnouncementContent, 'text' | 'shortText'>;
  pages?: Partial<Record<LandingPageKind, LandingPatch>>;
  /** Sentences appended to FAQ answers (by FAQ id) while the campaign runs. */
  faqNotes?: Record<string, string>;
}

export interface CampaignDefinition {
  id: string;
  /** ISO date-time with an explicit zone, e.g. 2026-12-01T00:00:00Z. */
  startsAt: string;
  /** ISO date-time with an explicit zone. The campaign is off from this instant. */
  endsAt: string;
  theme: CampaignTheme;
  copy: Partial<Record<Locale, CampaignCopy>>;
  offer?: CampaignOffer;
}

/** A running offer, resolved for one locale. */
export interface ActiveOffer {
  code: string;
  percentOff: number;
  pricePlan: PlanKey;
  /** When the code stops working. */
  endsAt: string;
  /** The deadline announced now. */
  deadline: string;
  /** True once a first deadline has passed. */
  extended: boolean;
}

/** The active campaign, resolved for one locale: what components render. */
export interface CampaignView {
  id: string;
  endsAt: string;
  theme: CampaignTheme;
  announcement: AnnouncementContent;
  /** Set while the offer runs; replaces `announcement` until the offer ends. */
  offerAnnouncement?: AnnouncementContent;
  offer?: ActiveOffer;
  pricingNotice?: string;
  offerPriceNote?: string;
  pages: Partial<Record<LandingPageKind, LandingPatch>>;
  faqNotes: Record<string, string>;
}
