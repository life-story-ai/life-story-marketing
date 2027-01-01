import type { CampaignDefinition } from '../types';

const article = '/blog/new-year-writing-resolution';

/** New Year resolution: the banner leads to an article on writing regularly, with 20% off every plan. */
export const newYear2027: CampaignDefinition = {
  id: 'new-year-2027',
  startsAt: '2027-01-01T00:00:00Z',
  // Stripe refuses the code from this instant too.
  endsAt: '2027-02-01T08:00:00Z',
  theme: {
    name: 'new-year',
    tokens: {
      '--campaign-bar-bg': '#14213d',
      '--campaign-bar-fg': '#fdf8ef',
      '--campaign-badge-bg': '#14213d',
      '--campaign-highlight': 'rgba(222, 178, 82, 0.55)',
    },
  },
  offer: {
    enabled: true,
    percentOff: 20,
    // The $99 / 99 € plan the main buttons sell.
    pricePlan: 'author',
    code: 'NEWYEAR20',
    deadlines: ['2027-01-16T08:00:00Z', '2027-02-01T08:00:00Z'],
  },
  copy: {
    en: {
      announcement: {
        text: 'Make the book of your life your New Year’s resolution.',
        shortText: 'Your New Year’s resolution: the book of your life.',
        link: { label: 'Read our advice', href: article },
      },
      offerName: 'New Year offer',
    },
    fr: {
      announcement: {
        text: 'Votre bonne résolution de janvier\u00a0: écrire le livre de votre vie.',
        shortText: 'Bonne résolution\u00a0: le livre de votre vie.',
        link: { label: 'Lire nos conseils', href: article },
      },
      offerName: 'Offre du Nouvel An',
    },
    es: {
      announcement: {
        text: 'Su propósito de Año Nuevo: escribir el libro de su vida.',
        shortText: 'Propósito de Año Nuevo: el libro de su vida.',
        link: { label: 'Leer los consejos', href: article },
      },
      offerName: 'Oferta de Año Nuevo',
    },
    de: {
      announcement: {
        text: 'Ihr Vorsatz für das neue Jahr: das Buch Ihres Lebens schreiben.',
        shortText: 'Ihr Vorsatz für 2027: das Buch Ihres Lebens.',
        link: { label: 'Zu unseren Tipps', href: article },
      },
      offerName: 'Neujahrsangebot',
    },
    it: {
      announcement: {
        text: 'Il suo proposito per l’anno nuovo: scrivere il libro della sua vita.',
        shortText: 'Proposito per il 2027: il libro della sua vita.',
        link: { label: 'Leggi i consigli', href: article },
      },
      offerName: 'Offerta di Capodanno',
    },
    pt: {
      announcement: {
        text: 'Sua meta de Ano-Novo: escrever o livro da sua vida.',
        shortText: 'Meta de Ano-Novo: o livro da sua vida.',
        link: { label: 'Ler as dicas', href: article },
      },
      offerName: 'Oferta de Ano-Novo',
    },
    zh: {
      announcement: {
        text: '新年计划：写下您的人生故事。',
        link: { label: '阅读写作建议', href: article },
      },
      offerName: '新年优惠',
    },
  },
};
