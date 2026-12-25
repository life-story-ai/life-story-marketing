import { planPrice } from '../content/product-facts';
import { registrationHref } from '../lib/app-links';
import type { CampaignDefinition } from './types';

/**
 * Master switch. Set to `false` to turn every campaign off (banner, theme,
 * hero changes and offers) on the next build.
 *
 * Off since the Christmas 2026 campaign ended. That campaign stays below, ready
 * to be reused: update its id, dates and codes, then set this to `true`.
 */
export const CAMPAIGNS_ENABLED = false;

const giftHref = {
  en: registrationHref({ locale: 'en', product: 'standard', gift: true }),
  fr: registrationHref({ locale: 'fr', product: 'standard', gift: true }),
};
const forMeHref = {
  en: registrationHref({ locale: 'en', product: 'standard' }),
  fr: registrationHref({ locale: 'fr', product: 'standard' }),
};
const authorPrice = { en: planPrice('author', 'en'), fr: planPrice('author', 'fr') };

/**
 * Seasonal campaigns. The first entry whose window contains the build time is
 * active. To add one, append an entry; to style it, set theme tokens here and,
 * if needed, add rules under `[data-campaign-theme='<name>']` in
 * src/styles/campaign-themes.css.
 */
export const campaigns: CampaignDefinition[] = [
  {
    id: 'christmas-2026',
    startsAt: '2026-12-01T00:00:00Z',
    // Morning of 26 December in Europe, night of the 25th in the Americas.
    endsAt: '2026-12-26T08:00:00Z',
    theme: {
      name: 'christmas',
      tokens: {
        '--campaign-bar-bg': '#1f4a3a',
        '--campaign-bar-fg': '#fdf8ef',
        '--campaign-hero-bg': 'linear-gradient(180deg, #fbf5ec 0%, #ffffff 100%)',
        '--campaign-highlight': 'rgba(222, 178, 82, 0.55)',
        '--campaign-badge-bg': '#1f4a3a',
      },
    },
    offer: {
      // Only merge/deploy with `true` once the app's promo-code checkout is in production.
      enabled: true,
      percentOff: 20,
      // The $99 / 99 € plan the main buttons sell.
      pricePlan: 'author',
      codes: { en: 'XMAS20', fr: 'NOEL20' },
    },
    copy: {
      en: {
        announcement: {
          text: 'Last-minute Christmas gift? The printable gift card arrives by email right after checkout. Nothing to ship before the 25th.',
          shortText: 'Christmas gift? Printable card by email right after checkout.',
          link: { label: 'Give Life Story', href: '/gift' },
        },
        offerAnnouncement: {
          text: '{percent}% off every plan until {date} — code {code}, applied automatically through our links.',
          shortText: '{percent}% off every plan until {date}',
          link: { label: 'Give Life Story', href: '/gift' },
          offer: {
            code: '{code}',
            separator: '·',
            label: '{percent}% off',
            copyLabel: 'Copy code',
            copiedLabel: 'Copied',
            copiedAnnouncement: 'Code {code} copied',
            selectedTouchHint: 'Code selected – press and hold to copy it.',
            selectedKeyboardHint: 'Code selected – press {keys} to copy it.',
          },
        },
        offerNotice: 'Christmas offer: {percent}% off every plan with code {code} until {date}, applied automatically through the buttons on this page.',
        offerPriceNote: '{oldPrice} → {newPrice} with code {code} until {date}, applied automatically',
        offerEndLabel: '25 December',
        faqNotes: {
          'print-time': 'A book started now will not arrive by Christmas: for a Christmas gift, give the printable gift card, which arrives by email right after checkout.',
        },
        pages: {
          home: {
            hero: {
              titleHtml: "Give them <span class='highlight'>the book of their life</span>",
              description:
                'Each week your parent answers one question, by voice or text. Lisa, our AI biographer, turns the answers into chapters, and they receive a printed book with their photos.',
              cta: { label: `Give Life Story – ${authorPrice.en}`, href: giftHref.en, primary: true },
              secondaryCta: { label: "It's for me", href: forMeHref.en },
              info: 'Printable gift card by email right after checkout · Nothing to ship before Christmas · 30-day money-back guarantee',
            },
            finalCta: {
              title: 'Still looking for a Christmas gift?',
              description: 'Give a parent or grandparent the book of their life. The printable gift card reaches your inbox right after checkout.',
              cta: { label: `Give Life Story – ${authorPrice.en}`, href: giftHref.en, primary: true },
              secondaryCta: { label: "It's for me", href: forMeHref.en },
            },
            buyCta: { label: `Give Life Story – ${authorPrice.en}`, href: giftHref.en, primary: true },
          },
          gift: {
            hero: {
              info: 'Printable gift card by email right after checkout · Nothing to ship before Christmas',
            },
          },
        },
      },
      fr: {
        announcement: {
          text: 'Un cadeau de Noël de dernière minute ? La carte cadeau à imprimer arrive par e-mail dès le paiement. Rien à expédier avant le 25.',
          shortText: 'Cadeau de Noël ? Carte à imprimer reçue par e\u2011mail dès le paiement.',
          link: { label: 'Offrir Life Story', href: '/fr-cadeau-biographie' },
        },
        offerAnnouncement: {
          text: '\u2212{percent}\u00a0% sur toutes les offres jusqu’au {date} — code {code}, appliqué automatiquement via nos liens.',
          shortText: '\u2212{percent}\u00a0% sur toutes les offres jusqu’au {date}',
          link: { label: 'Offrir Life Story', href: '/fr-cadeau-biographie' },
          offer: {
            code: '{code}',
            separator: '·',
            label: '\u2212{percent}\u00a0%',
            copyLabel: 'Copier le code',
            copiedLabel: 'Copié',
            copiedAnnouncement: 'Code {code} copié',
            selectedTouchHint: 'Code sélectionné : appui long pour le copier.',
            selectedKeyboardHint: 'Code sélectionné : {keys} pour le copier.',
          },
        },
        offerNotice: 'Offre de Noël : \u2212{percent}\u00a0% sur toutes les offres avec le code {code} jusqu’au {date}, appliqué automatiquement via les boutons de cette page.',
        offerPriceNote: '{oldPrice} → {newPrice} avec le code {code} jusqu’au {date}, appliqué automatiquement',
        offerEndLabel: '25 décembre',
        faqNotes: {
          'print-time': 'Un livre commencé maintenant n’arrivera donc pas pour Noël : pour un cadeau de Noël, offrez la carte cadeau à imprimer, reçue par e-mail dès le paiement.',
        },
        pages: {
          home: {
            hero: {
              titleHtml: "Offrez-lui <span class='highlight'>le livre de sa vie</span>",
              description:
                'Chaque semaine, votre parent répond à une question, à l’oral ou par écrit. Lisa, notre biographe IA, en fait des chapitres, et il reçoit un livre imprimé avec ses photos.',
              cta: { label: `Offrir Life Story – ${authorPrice.fr}`, href: giftHref.fr, primary: true },
              secondaryCta: { label: 'C’est pour moi', href: forMeHref.fr },
              info: 'Carte cadeau à imprimer, reçue par e-mail dès le paiement · Rien à expédier avant Noël · Satisfait ou remboursé 30 jours',
            },
            finalCta: {
              title: 'Encore un cadeau de Noël à trouver ?',
              description: 'Offrez à un parent ou un grand-parent le livre de sa vie. La carte cadeau à imprimer arrive dans votre boîte mail dès le paiement.',
              cta: { label: `Offrir Life Story – ${authorPrice.fr}`, href: giftHref.fr, primary: true },
              secondaryCta: { label: 'C’est pour moi', href: forMeHref.fr },
            },
            buyCta: { label: `Offrir Life Story – ${authorPrice.fr}`, href: giftHref.fr, primary: true },
          },
          gift: {
            hero: {
              info: 'Carte cadeau à imprimer, reçue par e-mail dès le paiement · Rien à expédier avant Noël',
            },
          },
        },
      },
    },
  },
];
