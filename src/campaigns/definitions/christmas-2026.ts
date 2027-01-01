import { planPrice } from '../../content/product-facts';
import { registrationHref } from '../../lib/app-links';
import type { CampaignDefinition } from '../types';

const giftHref = {
  en: registrationHref({ locale: 'en', product: 'standard', gift: true }),
  fr: registrationHref({ locale: 'fr', product: 'standard', gift: true }),
};
const forMeHref = {
  en: registrationHref({ locale: 'en', product: 'standard' }),
  fr: registrationHref({ locale: 'fr', product: 'standard' }),
};
const authorPrice = { en: planPrice('author', 'en'), fr: planPrice('author', 'fr') };

/** Gift campaign: the home page becomes gift-first. To run it again, copy this file with a new id, dates and codes. */
export const christmas2026: CampaignDefinition = {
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
    code: { en: 'XMAS20', fr: 'NOEL20' },
  },
  copy: {
    en: {
      announcement: {
        text: 'Last-minute Christmas gift? The printable gift card arrives by email right after checkout. Nothing to ship before the 25th.',
        shortText: 'Christmas gift? Printable card by email right after checkout.',
        link: { label: 'Give Life Story', href: '/gift' },
      },
      offerName: 'Christmas offer',
      offerLead: { text: 'For Christmas, give the book of a life.' },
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
      offerName: 'Offre de Noël',
      offerLead: { text: 'À Noël, offrez le livre d’une vie.' },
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
};
