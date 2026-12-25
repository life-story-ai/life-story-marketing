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
  /** Code shown on pages of each locale and appended to checkout links as `promo=<code>`. */
  codes: Partial<Record<Locale, string>>;
  /** ISO date-time. Defaults to the campaign end. */
  endsAt?: string;
}

/** Content a campaign may replace on one kind of landing page. */
export interface LandingPatch {
  hero?: Partial<LandingPageContent['hero']>;
  finalCta?: Partial<LandingPageContent['finalCta']>;
  /** Header button. */
  buyCta?: CtaItem;
}

/**
 * Copy for one locale. Every string may use the placeholders {code},
 * {percent} and {date}; they are filled from the offer.
 */
export interface CampaignCopy {
  announcement: AnnouncementContent;
  /** Replaces `announcement` while the offer is enabled and running. */
  offerAnnouncement?: AnnouncementContent;
  /** Shown above the pricing plans while the offer is enabled and running. */
  offerNotice?: string;
  /**
   * Shown under the main buttons while the offer runs. Extra placeholders:
   * {oldPrice} and {newPrice}, the main ($99) plan before and after the discount.
   */
  offerPriceNote?: string;
  /** Human-readable offer end date used for {date}, e.g. "25 December". */
  offerEndLabel?: string;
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
  endsAt: string;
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
