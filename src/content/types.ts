export type Locale = 'en' | 'fr' | 'es' | 'de' | 'it' | 'pt' | 'zh';
/** The languages whose texts are in the shared content files; the others have files of their own. */
export type SourceLocale = 'en' | 'fr';
/** Where a page exists: its path in each language that has it. */
export type LocalePaths = Partial<Record<Locale, string>>;
export type LandingVariantKey = 'gift' | 'autobiography' | 'motherBiography' | 'grandmotherBiography' | 'childhoodBook';
/** Every page built from LandingPage: the home page or one of its variants. */
export type LandingPageKind = 'home' | LandingVariantKey;

export type ImageKey =
  | 'logo'
  | 'logoLarge'
  | 'ogCover'
  | 'impactPsychologicalWellBeing'
  | 'impactIntergenerationalUnderstanding'
  | 'impactSocialConnection'
  | 'impactCulturalHeritage'
  | 'heroFamilyBook'
  | 'roleMainAuthor'
  | 'roleCoauthor'
  | 'roleInterviewer'
  | 'roleSubscriber'
  | 'bookLifeStory'
  | 'bookFamilyHistory'
  | 'bookBirthBook'
  | 'bookFreeNarrative'
  | 'bookTravelBook'
  | 'bookGiftCard'
  | 'stripePayment'
  | 'exampleGift'
  | 'exampleAutobiography'
  | 'exampleFamilyStory'
  | AppScreenKey
  | GiftPictureKey;

/** Pictures of the app, one per language: src/assets/landing/app/<screen>-<locale>.webp */
export type AppScreenKey = `${'lisa' | 'weeklyQuestion' | 'rewrite' | 'cover'}-${Locale}`;

/** Pictures of the gifts, one per language: src/assets/landing/gifts/<kind>-<locale>.webp */
export type GiftKind = 'digital' | 'card' | 'book';
export type GiftPictureKey = `gift-${GiftKind}-${Locale}`;

export type VideoKey = `voiceDemo-${Locale}`;

export type PublicImageKey = 'trustpilotStars';

export type SocialPlatform = 'youtube' | 'instagram' | 'facebook' | 'x';
export type FeatureIconName =
  | 'clipboard'
  | 'profile'
  | 'list'
  | 'spark'
  | 'collaboration'
  | 'cover'
  | 'photo'
  | 'edit'
  | 'share';

export interface LinkItem {
  label: string;
  href: string;
}

export interface CtaItem extends LinkItem {
  primary?: boolean;
}

export interface TestimonialItem {
  rating: string;
  quote: string;
  author: string;
  href?: string;
}

export interface GalleryCard {
  title: string;
  description: string;
  image: ImageKey;
  alt: string;
}

export interface FeatureItem {
  icon: FeatureIconName;
  title: string;
  description: string;
}

export interface ZigzagItem {
  title: string;
  titleHtml?: string;
  description: string;
  image?: ImageKey;
  video?: VideoKey;
  alt: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  price: string;
  cta: CtaItem;
  /** Highlighted plan: shown first on phones, with the pricing badge. */
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** Seasonal sentence added by a campaign, hidden by the date guard after `until`. */
  campaignNote?: { text: string; until: string };
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface GiftOptionsContent {
  title: string;
  description: string;
  items: Array<{ kind: GiftKind; name: string; price: string; description: string; detail: string; arrival?: string }>;
  /** What the refund policy leaves out, in small print. */
  refund: string;
}

/** Line of text with an optional link, used by the announcement bar. */
export interface AnnouncementContent {
  text: string;
  /** Shorter wording used on phones. Falls back to `text`. */
  shortText?: string;
  link?: LinkItem;
  /** Promo code shown as a chip with a copy button. */
  offer?: OfferChipContent;
}

export interface OfferChipContent {
  code: string;
  /** e.g. "20% off". */
  label: string;
  /** Shown between code and label, e.g. "·". */
  separator: string;
  /** Visible button text; the accessible name adds the code ("Copy code XMAS20"). */
  copyLabel: string;
  /** Visible button text after copying. */
  copiedLabel: string;
  /** Accessible name and announcement after copying, e.g. "Code XMAS20 copied". */
  copiedAnnouncement: string;
  /** Shown when the browser refuses to copy and the code is selected instead (touch screens). */
  selectedTouchHint: string;
  /** Same, with a keyboard; {keys} becomes "Ctrl+C" or "⌘C". */
  selectedKeyboardHint: string;
}

/** Discounted price shown under the main buttons while an offer runs. */
export interface OfferNote {
  text: string;
  until: string;
}

export interface PricingRow {
  label: string;
  tooltip?: string;
  /** Per plan: false hides the tooltip on that plan's phone card (e.g. "Up to 250 pages" under "No printed book"). */
  tooltipApplies?: boolean[];
  values: string[];
}

export interface FooterLinkGroup {
  title?: string;
  links: LinkItem[];
}

export interface AlternateLink {
  hreflang: string;
  href: string;
}

export interface FooterContent {
  lines: string[];
  socialLinks: Array<{ platform: SocialPlatform; href: string }>;
  legalLinks: FooterLinkGroup[];
}

export interface LandingPageContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    links: LinkItem[];
    authCtas: CtaItem[];
    buyCta: CtaItem;
    /** The page in the other languages, for the language menu; the home pages where there is none. */
    languagePaths?: LocalePaths;
    /** Set when a campaign replaced `buyCta`: the regular button, restored by the date guard after `until`. */
    campaignFallback?: { until: string; buyCta: CtaItem };
  };
  hero: {
    titleHtml: string;
    description: string;
    cta: CtaItem;
    /** Alternative choice shown next to the main button (e.g. gift vs. for me). */
    secondaryCta?: CtaItem;
    offerNote?: OfferNote;
    /** Short "what happens next" line under the buttons. */
    info: string;
    image: ImageKey;
    alt: string;
  };
  trustpilot: {
    /** Visible score, e.g. "Rated 4.3 out of 5 on Trustpilot". */
    summary: string;
    /** e.g. "22 reviews". */
    reviews: string;
  };
  testimonials: {
    title: string;
    description: string;
    items: TestimonialItem[];
  };
  howItWorks: {
    title: string;
    steps: HowItWorksStep[];
  };
  /** Only on the gift pages. */
  giftOptions?: GiftOptionsContent;
  roles: {
    titleHtml: string;
    description: string;
    items: GalleryCard[];
  };
  assistantFeatures: {
    titleHtml: string;
    description: string;
    items: FeatureItem[];
    checks: string[];
    image: ImageKey;
    alt: string;
  };
  bookTypes: {
    title: string;
    description: string;
    items: GalleryCard[];
  };
  weeklyFlow: {
    title: string;
    description: string;
    items: ZigzagItem[];
  };
  customization: {
    titleHtml: string;
    description: string;
    items: FeatureItem[];
    image: ImageKey;
    alt: string;
  };
  pricing: {
    title: string;
    description: string;
    /** Badge shown on the featured plan. */
    featuredBadge: string;
    /** Optional notice shown above the plans (used by campaign offers). */
    notice?: { text: string; until?: string };
    plans: PricingPlan[];
    rows: PricingRow[];
  };
  guarantee: {
    title: string;
    description: string;
  };
  examples: {
    title: string;
    description: string;
    items: Array<{ image: ImageKey; alt: string }>;
  };
  privacy: {
    title: string;
    descriptionHtml: string;
  };
  finalCta: {
    title: string;
    description: string;
    cta: CtaItem;
    secondaryCta?: CtaItem;
    offerNote?: OfferNote;
    info: string;
  };
  faq: {
    title: string;
    /** `id` is stable across locales, so variants can pick the same questions in every language. */
    items: FaqItem[];
  };
  footer: FooterContent & {
    /** The page in the other languages, for the language menu; the home pages where there is none. */
    languagePaths?: LocalePaths;
  };
  /** Set when a seasonal campaign changed this page (see src/campaigns). */
  campaign?: LandingCampaignInfo;
}

/**
 * What a page needs to know about the campaign that modified it, so the
 * client-side date guard can restore the regular content after the end date.
 */
export interface LandingCampaignInfo {
  /** ISO date-time after which campaign-only content must disappear. */
  until: string;
  /** Regular (non-campaign) content for the blocks the campaign replaced. */
  fallback: Pick<LandingPageContent, 'hero' | 'finalCta'>;
}

export interface StaticContentSection {
  title?: string;
  subtitle?: string;
  html: string;
}

export interface StaticPageBase {
  locale: Locale;
  path: string;
  /** The page in every language that has it, itself included; omit when there is no translation. */
  languagePaths?: LocalePaths;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
}

export interface RichStaticPageContent extends StaticPageBase {
  kind: 'rich';
  sections: StaticContentSection[];
}

export interface FaqPageContent extends StaticPageBase {
  kind: 'faq';
  sections?: StaticContentSection[];
  faq: LandingPageContent['faq'];
}

export interface TeamMemberContent {
  name: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
  links?: LinkItem[];
}

export interface TeamPageContent extends StaticPageBase {
  kind: 'team';
  members: TeamMemberContent[];
  sections?: StaticContentSection[];
}

export interface ImpactBenefitItem {
  title: string;
  description: string;
  image: ImageKey;
  alt: string;
}

export interface ImpactPageContent extends StaticPageBase {
  introHtml: string;
  benefits: ImpactBenefitItem[];
  bodyHtml: string;
  cta: {
    title: string;
    subtitle: string;
    label: string;
    href: string;
  };
}

/** Wording shared by every landing variant of a language. */
export interface VariantChrome {
  /** Title of the footer group whose links go to the other variants. */
  seeAlsoTitle: string;
  variantLinks: Partial<Record<LandingVariantKey, LinkItem>>;
  impact: LinkItem;
  productTruth: {
    customizationDescription: string;
    photoTitle: string;
    photoDescription: string;
    /** The labels of these two rows are those of the pricing table in site.<locale>.ts. */
    printedRowLabel: string;
    printedTooltip: string;
    photoRowLabel: string;
    photoValue: string;
  };
}

interface TranslatedPage {
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroSubtitle?: string;
}

/** The pages beside the landing pages, in a language that has its own file (pages.<locale>.ts). */
export interface TranslatedPages {
  chrome: VariantChrome;
  impact: TranslatedPage & {
    introHtml: string;
    /** In the order of the English page: the pictures are the same. */
    benefits: Array<{ title: string; description: string; alt: string }>;
    bodyHtml: string;
    /** The article is only in English: the label says so. */
    cta: { title: string; subtitle: string; label: string };
  };
  team: TranslatedPage & { members: Record<'florian' | 'chaib' | 'lisa' | 'noemie', { role: string; description: string }> };
  vision: TranslatedPage & { subtitle: string; html: string };
  terms: TranslatedPage & { html: string };
  privacy: TranslatedPage & { html: string };
  legalNotice: TranslatedPage & { html: string };
  /** Name and description of each plan for search engines, and of the product. */
  structuredData: { plans: Record<'starter' | 'author' | 'family', { name: string; description: string }>; product: string };
  notFound: { title: string; text: string; home: string; gift: string };
  /** For screen readers. */
  announcement: string;
}

export type StaticPageContent = RichStaticPageContent | FaqPageContent | TeamPageContent;
