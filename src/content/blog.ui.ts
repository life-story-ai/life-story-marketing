import type { Locale } from './types';
import { es } from './blog.ui.es';
import { de } from './blog.ui.de';
import { it } from './blog.ui.it';
import { pt } from './blog.ui.pt';
import { zh } from './blog.ui.zh';

export type BlogCtaVariant = 'gift' | 'product';

export interface BlogCtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface BlogUiContent {
  indexTitle: string;
  indexDescription: string;
  readMoreLabel: string;
  backToBlogLabel: string;
  publishedByLabel: string;
  publishedOnLabel: string;
  updatedOnLabel: string;
  relatedTitle: string;
  cta: Record<BlogCtaVariant, BlogCtaContent>;
}

const blogUiContent: Record<Locale, BlogUiContent> = {
  en: {
    indexTitle: 'All about biography, autobiography, memoir and life stories',
    indexDescription: 'Biography tips, practical guides, and product insights.',
    readMoreLabel: 'Read more',
    backToBlogLabel: 'Back to Blog',
    publishedByLabel: 'Published by',
    publishedOnLabel: 'on',
    updatedOnLabel: 'Updated',
    relatedTitle: 'Keep reading',
    cta: {
      gift: {
        title: 'Give the story of a parent or grandparent as a book',
        description:
          'Lisa, the AI biographer, sends one question a week. They answer by voice or text, and the answers become a printed book. Printable gift card included.',
        primaryLabel: 'See the gift',
        primaryHref: '/gift',
        secondaryLabel: 'Plans and prices',
        secondaryHref: '/#new-pricing',
      },
      product: {
        title: 'Tell the story of your life, your family, or a loved one in a book',
        description: 'Answer Lisa’s questions by voice or text. She helps turn your answers into chapters, then into a printed book.',
        primaryLabel: 'Start my book',
        primaryHref: 'https://app.life-story.ai/registrations/new?product=standard&locale=en',
        secondaryLabel: 'Plans and prices',
        secondaryHref: '/#new-pricing',
      },
    },
  },
  fr: {
    indexTitle: "Tout sur la biographie, l'autobiographie, les mémoires et les récits de vie",
    indexDescription: 'Conseils biographiques, guides pratiques et actualités produit.',
    readMoreLabel: 'Lire la suite',
    backToBlogLabel: 'Retour au blog',
    publishedByLabel: 'Publié par',
    publishedOnLabel: 'le',
    updatedOnLabel: 'Mis à jour le',
    relatedTitle: 'À lire aussi',
    cta: {
      gift: {
        title: 'Offrez l’histoire d’un parent ou d’un grand-parent en livre',
        description:
          'Lisa, la biographe IA, pose une question par semaine. Votre proche répond à l’oral ou par écrit, et ses réponses deviennent un livre imprimé. Carte cadeau à imprimer incluse.',
        primaryLabel: 'Découvrir le cadeau',
        primaryHref: '/fr-cadeau-biographie',
        secondaryLabel: 'Formules et prix',
        secondaryHref: '/fr#new-pricing',
      },
      product: {
        title: 'Racontez votre vie, votre famille ou un proche dans un livre',
        description: 'Répondez aux questions de Lisa à l’oral ou par écrit. Elle vous aide à en faire des chapitres, puis un livre imprimé.',
        primaryLabel: 'Commencer mon livre',
        primaryHref: 'https://app.life-story.ai/registrations/new?product=standard&locale=fr',
        secondaryLabel: 'Formules et prix',
        secondaryHref: '/fr#new-pricing',
      },
    },
  },
  es,
  de,
  it,
  pt,
  zh,
};

export function getBlogUiContent(locale: Locale) {
  return blogUiContent[locale];
}
