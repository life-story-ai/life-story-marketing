import type { GalleryCard, LandingPageContent, LandingVariantKey, LinkItem, Locale } from './types';
import { planPrice, productFacts } from './product-facts';
import { landingVariantPaths } from './landing-paths';
import { localePath } from '../lib/i18n';
import { isCheckoutHref, registrationHref, withQueryParam } from '../lib/app-links';

type LandingVariantFactory = (base: LandingPageContent) => LandingPageContent;
type VariantOverrides = Omit<Partial<LandingPageContent>, 'locale' | 'nav' | 'footer'>;

const maxPages = productFacts.printedBookMaxColorPages;

const links = {
  en: {
    start: registrationHref({ locale: 'en', product: 'standard' }),
    gift: registrationHref({ locale: 'en', product: 'standard', gift: true }),
    price: planPrice('author', 'en'),
  },
  fr: {
    start: registrationHref({ locale: 'fr', product: 'standard' }),
    gift: registrationHref({ locale: 'fr', product: 'standard', gift: true }),
    price: planPrice('author', 'fr'),
  },
} satisfies Record<Locale, { start: string; gift: string; price: string }>;

/** Locale-specific wording shared by every variant. */
const chrome = {
  en: {
    seeAlsoTitle: 'See also',
    variantLinks: {
      gift: { label: 'Gift a biography', href: '/gift' },
      autobiography: { label: 'Autobiography', href: '/autobiography' },
      motherBiography: { label: 'Mother biography', href: '/mother-biography' },
      grandmotherBiography: { label: 'Grandmother biography', href: '/grandmother-biography' },
      childhoodBook: { label: 'Childhood book', href: '/childhood-book' },
    } as Partial<Record<LandingVariantKey, LinkItem>>,
    impact: { label: 'Impact', href: '/impact' },
    productTruth: {
      customizationDescription: `Add the finishing touch before receiving a printed book of up to ${maxPages} pages.`,
      photoTitle: 'Add unlimited photos',
      photoDescription: 'Add as many photos as you need, in color or black and white.',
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
    } as Partial<Record<LandingVariantKey, LinkItem>>,
    impact: { label: 'Impact', href: '/fr/impact' },
    productTruth: {
      customizationDescription: `Ajoutez la touche finale avant de recevoir un livre imprimé de ${maxPages} pages maximum.`,
      photoTitle: 'Ajoutez des photos sans limite',
      photoDescription: 'Ajoutez autant de photos que vous le souhaitez, en couleur ou en noir et blanc.',
      printedRowLabel: 'Livre imprimé',
      printedTooltip: `Jusqu'à ${maxPages} pages imprimées en couleur`,
      photoRowLabel: 'Photos',
      photoValue: 'Photos illimitées',
    },
  },
} satisfies Record<Locale, unknown>;

function faqSubset(base: LandingPageContent, ids: string[]) {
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

function mergeBase(base: LandingPageContent, { current, nav, buyCta, giftPlans, overrides }: VariantDefinition) {
  // Language links go to the translated variant when there is one, else to the other home page.
  const otherLocale: Locale = base.locale === 'fr' ? 'en' : 'fr';
  const alternatePath = landingVariantPaths[current][otherLocale] ?? localePath(otherLocale);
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
    ...overrides,
    nav: { ...navigation, alternateLanguage: { ...navigation.alternateLanguage, href: alternatePath } },
    footer: { ...footer, alternateLanguage: { ...footer.alternateLanguage, href: alternatePath } },
  };
}

function card(title: string, description: string, image: GalleryCard['image'], alt: string): GalleryCard {
  return { title, description, image, alt };
}

const en = links.en;
const fr = links.fr;

const englishSecondaryGift = { label: 'Give it as a gift', href: en.gift };

const variants: Record<LandingVariantKey, Partial<Record<Locale, LandingVariantFactory>>> = {
  gift: {
    en: (base) =>
      mergeBase(base, {
        current: 'gift',
        nav: [
          { label: 'Examples', href: '#examples' },
          { label: 'Autobiography', href: '/autobiography' },
          { label: 'For Mom', href: '/mother-biography' },
          { label: 'Pricing', href: '#new-pricing' },
        ],
        buyCta: { label: `Give Life Story – ${en.price}`, href: en.gift, primary: true },
        giftPlans: true,
        overrides: {
          meta: {
            title: 'Life Story Book Gift for Parents & Grandparents – Life Story AI',
            description:
              'Give a life story book: an AI biographer asks your parent one question a week and turns the answers into a printed book. Gift card emailed after checkout.',
          },
          hero: {
            titleHtml: "A life story book gift they will <span class='highlight'>keep forever</span>",
            description:
              `Give a parent or grandparent their own AI biographer. They answer one question a week, by voice or text, and receive a printed life story book with their photos, up to ${maxPages} pages.`,
            cta: { label: `Give Life Story – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "It's for me", href: en.start },
            info: 'Printable gift card by email right after checkout · Access starts when they activate it',
            image: 'exampleGift',
            alt: 'Family reading their printed Life Story books at a holiday dinner',
          },
          howItWorks: {
            title: 'How the gift works',
            steps: [
              {
                title: 'You give the gift card',
                description:
                  'Right after checkout, a printable gift card with their name and your message arrives by email, with the activation code. Print it or forward it.',
              },
              {
                title: 'They tell their story',
                description:
                  'When they are ready, they activate the code and answer one question a week, by voice or text. From then on, you can follow their progress and read each story as it is written.',
              },
              {
                title: 'They receive their book',
                description:
                  `Lisa turns the answers into chapters. With photos and a cover of their choice, the book (up to ${maxPages} pages) ships free worldwide.`,
              },
            ],
          },
          roles: {
            ...base.roles,
            titleHtml: "A gift that can become a <span class='highlight'>family project</span>",
            description:
              'You can give the experience, follow the book as it grows, help ask questions, or let the recipient write at their own pace.',
            items: [
              card('Gift giver', 'Give the gift card, then follow along: once it is activated, you can read the stories as they are written and suggest questions.', 'bookGiftCard', 'Life Story AI printable gift card'),
              card('Book author', 'The recipient answers Lisa by voice or text and chooses which memories should become chapters.', 'roleMainAuthor', 'Book author illustration'),
              card('Family contributors', 'Children, siblings, and grandchildren can add questions, stories, and photos from their own point of view.', 'roleCoauthor', 'Family contributor illustration'),
            ],
          },
          bookTypes: {
            title: 'Biography gifts for the people you love',
            description: 'Choose a story angle that fits the person receiving the gift.',
            items: [
              card('Parent biography', "Capture a parent's childhood, career, family memories, values, and favorite stories in one printed book.", 'bookLifeStory', 'Parent biography book example'),
              card('Grandparent memories', 'Help a grandparent pass down stories, recipes, places, photos, and family history to the next generation.', 'bookFamilyHistory', 'Grandparent memory book example'),
              card('Printable gift card', 'Give the gift today, even before the book is written. The recipient activates it when they are ready.', 'bookGiftCard', 'Life Story AI gift card example'),
            ],
          },
          finalCta: {
            title: 'Give a story worth keeping',
            description: `A personal biography gift with a printed book, unlimited photos, and up to ${maxPages} pages.`,
            cta: { label: `Give Life Story – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "It's for me", href: en.start },
            info: `${productFacts.refundDays}-day money-back guarantee if the gift is not used.`,
          },
          faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
        },
      }),
    fr: (base) =>
      mergeBase(base, {
        current: 'gift',
        nav: [
          { label: 'Exemples', href: '#examples' },
          { label: 'Mon autobiographie', href: '/autobiographie' },
          { label: 'Pour maman', href: '/fr-biographie-mere' },
          { label: 'Prix', href: '#new-pricing' },
        ],
        buyCta: { label: `Offrir Life Story – ${fr.price}`, href: fr.gift, primary: true },
        giftPlans: true,
        overrides: {
          meta: {
            title: 'Offrir une biographie : le livre de sa vie en cadeau',
            description:
              "Une biographe IA pose une question par semaine à l'un de vos parents et fait de ses réponses un livre imprimé. Carte cadeau reçue par e-mail.",
          },
          hero: {
            titleHtml: "Offrez une biographie qu'il <span class='highlight'>gardera toute sa vie</span>",
            description:
              `Offrir une biographie à un parent ou un grand-parent, c'est lui offrir sa propre biographe IA. Il répond à une question par semaine, à l'oral ou par écrit, et reçoit le livre imprimé de sa vie, avec ses photos, jusqu'à ${maxPages} pages.`,
            cta: { label: `Offrir Life Story – ${fr.price}`, href: fr.gift, primary: true },
            secondaryCta: { label: "C'est pour moi", href: fr.start },
            info: "Carte cadeau à imprimer, reçue par e-mail dès le paiement · L'accès commence à l'activation",
            image: 'exampleGift',
            alt: 'Famille lisant ses livres Life Story imprimés lors d’un repas de fête',
          },
          howItWorks: {
            title: 'Comment fonctionne le cadeau',
            steps: [
              {
                title: 'Vous offrez la carte cadeau',
                description:
                  "Dès le paiement, une carte cadeau à imprimer, avec son nom et votre message, arrive par e-mail avec le code d'activation. Imprimez-la ou transférez-la.",
              },
              {
                title: 'Il raconte son histoire',
                description:
                  "Quand il le souhaite, il active le code et répond à une question par semaine, à l'oral ou par écrit. Dès lors, vous suivez l'avancée du livre et lisez chaque histoire au fil de l'écriture.",
              },
              {
                title: 'Il reçoit son livre',
                description:
                  `Lisa transforme les réponses en chapitres. Avec ses photos et la couverture de son choix, le livre (jusqu'à ${maxPages} pages) est livré gratuitement partout dans le monde.`,
              },
            ],
          },
          roles: {
            ...base.roles,
            titleHtml: "Un cadeau qui peut devenir un <span class='highlight'>projet de famille</span>",
            description:
              "Vous pouvez offrir l'expérience, suivre l'avancée du livre, aider à poser les questions, ou laisser la personne écrire à son rythme.",
            items: [
              card("Celui qui offre", "Offrez la carte cadeau, puis suivez le livre : dès l'activation, vous pouvez lire les histoires au fil de l'écriture et proposer des questions.", 'bookGiftCard', 'Carte cadeau Life Story AI à imprimer'),
              card("L'auteur du livre", "La personne répond à Lisa à l'oral ou par écrit et choisit les souvenirs qui deviendront des chapitres.", 'roleMainAuthor', 'Illustration auteur du livre'),
              card('La famille', 'Enfants, frères et sœurs, petits-enfants peuvent ajouter des questions, des histoires et des photos, de leur point de vue.', 'roleCoauthor', 'Illustration contributeurs de la famille'),
            ],
          },
          bookTypes: {
            title: 'Des biographies à offrir à ceux que vous aimez',
            description: "Choisissez l'angle qui correspond à la personne qui reçoit le cadeau.",
            items: [
              card("La biographie d'un parent", "Son enfance, son métier, ses souvenirs de famille, ses valeurs et ses histoires préférées, réunis dans un livre imprimé.", 'bookLifeStory', "Exemple de biographie d'un parent"),
              card('Les souvenirs des grands-parents', "Aidez un grand-parent à transmettre ses histoires, ses recettes, ses lieux, ses photos et l'histoire de la famille.", 'bookFamilyHistory', 'Exemple de livre de souvenirs de grands-parents'),
              card('La carte cadeau à imprimer', "Offrez dès aujourd'hui, avant même que le livre soit écrit. La personne l'active quand elle est prête.", 'bookGiftCard', 'Exemple de carte cadeau Life Story AI'),
            ],
          },
          finalCta: {
            title: 'Offrez une histoire à garder',
            description: `Une biographie en cadeau, avec un livre imprimé, des photos sans limite et jusqu'à ${maxPages} pages.`,
            cta: { label: `Offrir Life Story – ${fr.price}`, href: fr.gift, primary: true },
            secondaryCta: { label: "C'est pour moi", href: fr.start },
            info: `Remboursé sous ${productFacts.refundDays} jours si le cadeau n'est pas utilisé.`,
          },
          faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
        },
      }),
  },

  autobiography: {
    en: (base) =>
      mergeBase(base, {
        current: 'autobiography',
        nav: [
          { label: 'Gift one', href: '/gift' },
          { label: 'Examples', href: '#examples' },
          { label: 'Pricing', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: 'Write Your Autobiography with AI – Life Story AI',
            description:
              `Write your autobiography with an AI biographer. Answer by voice or text, add unlimited photos, and receive a printed book of up to ${maxPages} pages.`,
          },
          hero: {
            titleHtml: "Write your autobiography with a <span class='highlight'>personal AI biographer</span>",
            description:
              'Turn your memories into a polished autobiography without facing a blank page. Lisa asks questions, transcribes your voice, helps organize chapters, and prepares your printed book.',
            cta: { label: `Start my autobiography – ${en.price}`, href: en.start, primary: true },
            secondaryCta: englishSecondaryGift,
            info: `Up to ${maxPages} printed pages and unlimited photos`,
            image: 'exampleAutobiography',
            alt: 'Printed autobiography created with Life Story AI',
          },
          assistantFeatures: {
            ...base.assistantFeatures,
            titleHtml: "From first memory to finished book, <span class='highlight'>Lisa keeps you moving</span>",
            description:
              'Answer at your own pace, skip questions that do not fit, and add your own chapters whenever inspiration strikes.',
            checks: ['Voice or text answers', 'Unlimited questions', 'Unlimited photos'],
          },
          bookTypes: {
            title: 'Shape your life story your way',
            description: 'Your autobiography can be chronological, thematic, reflective, or a mix of everything.',
            items: [
              card('Life Story', 'Tell the full arc of your life, from childhood and family roots to work, travels, relationships, and lessons learned.', 'bookLifeStory', 'Life story book example'),
              card('Free Narrative', 'Write essays, memories, reflections, letters, or any story that matters to you.', 'bookFreeNarrative', 'Free narrative book example'),
              card('Travel and milestones', 'Add chapters about places, turning points, photos, and moments that shaped who you became.', 'bookTravelBook', 'Travel chapter book example'),
            ],
          },
          finalCta: {
            title: 'Start writing your autobiography today',
            description: 'No writing experience required. Speak naturally, edit freely, and receive a printed book when your story is ready.',
            cta: { label: `Start my book – ${en.price}`, href: en.start, primary: true },
            secondaryCta: englishSecondaryGift,
            info: 'Includes app access, unlimited photos, and one printed copy on the Author plan.',
          },
          faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
        },
      }),
    fr: (base) =>
      mergeBase(base, {
        current: 'autobiography',
        nav: [
          { label: 'Offrir', href: '/fr-cadeau-biographie' },
          { label: 'Exemples', href: '#examples' },
          { label: 'Prix', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: "Écrire son autobiographie : le livre de votre vie, guidé par l'IA",
            description:
              "Racontez votre vie à l'oral ou par écrit. Une biographe IA vous pose les questions, rédige avec vous et vous recevez votre autobiographie imprimée.",
          },
          hero: {
            titleHtml: "Écrivez votre autobiographie avec une <span class='highlight'>biographe IA personnelle</span>",
            description:
              'Transformez vos souvenirs en une autobiographie soignée, sans jamais faire face à la page blanche. Lisa pose les questions, transcrit votre voix, vous aide à organiser les chapitres et prépare votre livre imprimé.',
            cta: { label: `Commencer mon livre – ${fr.price}`, href: fr.start, primary: true },
            secondaryCta: { label: "L'offrir en cadeau", href: fr.gift },
            info: `Jusqu'à ${maxPages} pages imprimées et des photos sans limite`,
            image: 'exampleAutobiography',
            alt: 'Autobiographie imprimée créée avec Life Story AI',
          },
          assistantFeatures: {
            ...base.assistantFeatures,
            titleHtml: "Du premier souvenir au livre terminé, <span class='highlight'>Lisa vous fait avancer</span>",
            description:
              "Répondez à votre rythme, passez les questions qui ne vous parlent pas et ajoutez vos propres chapitres quand l'inspiration vient.",
            checks: ["Réponses à l'oral ou par écrit", 'Questions sans limite', 'Photos sans limite'],
          },
          bookTypes: {
            title: 'Racontez votre vie à votre façon',
            description: 'Votre autobiographie peut être chronologique, thématique, introspective, ou un peu de tout cela.',
            items: [
              card('Histoire de vie', "Racontez tout le fil de votre vie : l'enfance et les racines familiales, le travail, les voyages, les rencontres et ce que vous en avez appris.", 'bookLifeStory', 'Exemple de livre histoire de vie'),
              card('Récit libre', 'Écrivez des textes, des souvenirs, des réflexions, des lettres, ou toute histoire qui compte pour vous.', 'bookFreeNarrative', 'Exemple de récit libre'),
              card('Voyages et grandes étapes', 'Ajoutez des chapitres sur les lieux, les tournants, les photos et les moments qui ont fait de vous qui vous êtes.', 'bookTravelBook', 'Exemple de chapitre de voyage'),
            ],
          },
          finalCta: {
            title: "Commencez votre autobiographie dès aujourd'hui",
            description: "Aucune expérience d'écriture nécessaire. Parlez naturellement, modifiez librement et recevez un livre imprimé quand votre histoire est prête.",
            cta: { label: `Commencer mon livre – ${fr.price}`, href: fr.start, primary: true },
            secondaryCta: { label: "L'offrir en cadeau", href: fr.gift },
            info: "Accès à l'application, photos sans limite et un livre imprimé avec l'offre Auteur.",
          },
          faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
        },
      }),
  },

  motherBiography: {
    en: (base) =>
      mergeBase(base, {
        current: 'motherBiography',
        nav: [
          { label: 'Gift page', href: '/gift' },
          { label: 'Grandmother', href: '/grandmother-biography' },
          { label: 'Pricing', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: "Write Your Mother's Biography – Life Story AI",
            description:
              `Capture your mother's memories in a printed biography book. Ask thoughtful questions, add unlimited photos, and preserve up to ${maxPages} pages of her story.`,
          },
          hero: {
            titleHtml: "Preserve your mother's story in a <span class='highlight'>beautiful biography book</span>",
            description:
              'Life Story AI helps your mother tell the memories only she knows: childhood, family, work, love, traditions, and the small details everyone wants to remember.',
            cta: { label: `Give it to Mom – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "I'll write it with her", href: en.start },
            info: "Perfect as a birthday, Mother's Day, or family gift",
            image: 'heroFamilyBook',
            alt: 'Mother biography keepsake book',
          },
          roles: {
            ...base.roles,
            titleHtml: "Make your mother's biography <span class='highlight'>easy to tell</span>",
            description:
              'You can interview her yourself, invite siblings to contribute, or let Lisa guide her through questions at her own pace.',
            items: [
              card('Your mother', 'She can answer by voice or text, with Lisa asking gentle follow-up questions when a memory opens up.', 'roleMainAuthor', 'Mother as book author illustration'),
              card('You as interviewer', 'Sit with her, choose questions, record answers, and help turn family conversations into chapters.', 'roleInterviewer', 'Interviewer illustration'),
              card('Siblings and family', 'Invite relatives to add photos, questions, missing dates, and their own memories around her story.', 'roleCoauthor', 'Family co-author illustration'),
            ],
          },
          bookTypes: {
            title: 'A biography built around her life',
            description: 'Focus the book on the chapters your family most wants to keep.',
            items: [
              card('Childhood and family roots', 'Record where she grew up, what home felt like, and the people who shaped her.', 'bookBirthBook', 'Childhood memories book example'),
              card('Love, work, and motherhood', 'Preserve the stories behind choices, challenges, celebrations, and everyday family life.', 'bookLifeStory', 'Mother biography book example'),
              card('Family History', 'Connect her memories to photos, places, recipes, traditions, and the wider family story.', 'bookFamilyHistory', 'Family history book example'),
            ],
          },
          finalCta: {
            title: "Give your mother's memories a lasting home",
            description: `Create a printed biography with unlimited photos and up to ${maxPages} pages of stories your family can return to.`,
            cta: { label: `Give it to Mom – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "I'll write it with her", href: en.start },
            info: 'You can help her write, interview her, or let Lisa guide her directly.',
          },
          faq: faqSubset(base, ['for-someone-else', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit']),
        },
      }),
    fr: (base) =>
      mergeBase(base, {
        current: 'motherBiography',
        nav: [
          { label: 'Offrir', href: '/fr-cadeau-biographie' },
          { label: 'Exemples', href: '#examples' },
          { label: 'Prix', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: 'Écrire la biographie de sa mère – Life Story AI',
            description:
              `Préservez les souvenirs de votre mère dans un livre imprimé : des questions bienveillantes, des photos sans limite et jusqu'à ${maxPages} pages de son histoire.`,
          },
          hero: {
            titleHtml: "Préservez l'histoire de votre mère dans un <span class='highlight'>beau livre biographique</span>",
            description:
              "Life Story AI aide votre mère à raconter les souvenirs qu'elle seule connaît : son enfance, sa famille, son métier, ses amours, ses traditions, et tous ces petits détails que chacun veut garder.",
            cta: { label: `Offrir à maman – ${fr.price}`, href: fr.gift, primary: true },
            secondaryCta: { label: "Je l'écris avec elle", href: fr.start },
            info: "Idéal pour un anniversaire, la fête des mères ou un cadeau de famille",
            image: 'heroFamilyBook',
            alt: 'Livre biographique de souvenirs',
          },
          roles: {
            ...base.roles,
            titleHtml: "Une biographie de votre mère <span class='highlight'>facile à raconter</span>",
            description:
              "Vous pouvez l'interviewer vous-même, inviter vos frères et sœurs à participer, ou laisser Lisa la guider à son rythme.",
            items: [
              card('Votre mère', "Elle répond à l'oral ou par écrit, et Lisa pose des questions de relance bienveillantes quand un souvenir se réveille.", 'roleMainAuthor', 'Illustration de la mère, autrice du livre'),
              card('Vous, en interviewer', "Asseyez-vous avec elle, choisissez les questions, enregistrez ses réponses et transformez vos conversations en chapitres.", 'roleInterviewer', 'Illustration interviewer'),
              card('Frères, sœurs et famille', 'Invitez vos proches à ajouter des photos, des questions, des dates oubliées et leurs propres souvenirs autour de son histoire.', 'roleCoauthor', 'Illustration co-auteurs de la famille'),
            ],
          },
          bookTypes: {
            title: 'Une biographie construite autour de sa vie',
            description: 'Concentrez le livre sur les chapitres que votre famille tient le plus à garder.',
            items: [
              card('Enfance et racines familiales', "Où elle a grandi, l'atmosphère de la maison, les personnes qui l'ont marquée.", 'bookBirthBook', "Exemple de livre de souvenirs d'enfance"),
              card('Amour, travail et maternité', 'Les histoires derrière ses choix, ses épreuves, ses joies et la vie de famille au quotidien.', 'bookLifeStory', 'Exemple de biographie de mère'),
              card('Histoire familiale', "Reliez ses souvenirs aux photos, aux lieux, aux recettes, aux traditions et à l'histoire de toute la famille.", 'bookFamilyHistory', "Exemple de livre d'histoire familiale"),
            ],
          },
          finalCta: {
            title: 'Donnez aux souvenirs de votre mère une place durable',
            description: `Créez une biographie imprimée avec des photos sans limite et jusqu'à ${maxPages} pages d'histoires à relire en famille.`,
            cta: { label: `Offrir à maman – ${fr.price}`, href: fr.gift, primary: true },
            secondaryCta: { label: "Je l'écris avec elle", href: fr.start },
            info: "Vous pouvez l'aider à écrire, l'interviewer, ou laisser Lisa la guider directement.",
          },
          faq: faqSubset(base, ['for-someone-else', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit']),
        },
      }),
  },

  grandmotherBiography: {
    en: (base) =>
      mergeBase(base, {
        current: 'grandmotherBiography',
        nav: [
          { label: 'Gift page', href: '/gift' },
          { label: 'For Mom', href: '/mother-biography' },
          { label: 'Pricing', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: "Write Your Grandmother's Biography – Life Story AI",
            description:
              `Preserve your grandmother's memories in a printed biography book with unlimited photos, thoughtful AI questions, and up to ${maxPages} printed pages.`,
          },
          hero: {
            titleHtml: "Turn your grandmother's memories into a <span class='highlight'>family treasure</span>",
            description:
              'Capture the stories behind her childhood, family traditions, old photos, favorite places, and life lessons before they fade from everyday conversation.',
            cta: { label: `Give it to Grandma – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "I'll write it with her", href: en.start },
            info: 'Voice answers make it simple, even for non-writers',
            image: 'exampleFamilyStory',
            alt: 'Printed grandmother biography and family story book',
          },
          roles: {
            ...base.roles,
            titleHtml: "Collect memories across <span class='highlight'>generations</span>",
            description:
              'Grandchildren can ask questions, parents can add context, and your grandmother can answer in her own words.',
            items: [
              card('Grandmother', 'She shares memories by speaking naturally, while Lisa turns answers into readable chapters.', 'roleMainAuthor', 'Grandmother as author illustration'),
              card('Grandchild interviewer', 'Ask the questions you have always wondered about and preserve the answers for the family.', 'roleInterviewer', 'Grandchild interviewer illustration'),
              card('Family contributors', 'Relatives can add photos, names, dates, recipes, places, and stories that complete the book.', 'roleCoauthor', 'Family contributor illustration'),
            ],
          },
          bookTypes: {
            title: 'Preserve the stories only she can tell',
            description: 'Build a book around memory, family history, and the details that connect generations.',
            items: [
              card('Grandmother biography', 'Tell the story of her childhood, adulthood, family, work, love, and legacy.', 'bookLifeStory', 'Grandmother biography book example'),
              card('Family History', 'Connect her memories to the people, places, photos, and traditions your family shares.', 'bookFamilyHistory', 'Family history book example'),
              card('Legacy gift', 'Create a printed keepsake that children and grandchildren can read, share, and order again.', 'bookGiftCard', 'Legacy gift book example'),
            ],
          },
          finalCta: {
            title: "Preserve Grandma's story while it can still be told",
            description: `A guided biography book with voice answers, unlimited photos, and up to ${maxPages} printed pages.`,
            cta: { label: `Give it to Grandma – ${en.price}`, href: en.gift, primary: true },
            secondaryCta: { label: "I'll write it with her", href: en.start },
            info: 'Family members can help with questions, photos, and editing.',
          },
          faq: faqSubset(base, ['for-someone-else', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery']),
        },
      }),
  },

  childhoodBook: {
    en: (base) =>
      mergeBase(base, {
        current: 'childhoodBook',
        nav: [
          { label: 'Gift page', href: '/gift' },
          { label: 'Family stories', href: '/mother-biography' },
          { label: 'Pricing', href: '#new-pricing' },
        ],
        overrides: {
          meta: {
            title: 'Create a Childhood Memory Book – Life Story AI',
            description:
              `Capture your child's early years in a printed childhood book with milestones, family stories, unlimited photos, and up to ${maxPages} printed pages.`,
          },
          hero: {
            titleHtml: "Create a childhood memory book before the <span class='highlight'>little details fade</span>",
            description:
              "Record milestones, funny phrases, family rituals, first trips, school years, and everyday moments. Life Story AI helps parents turn scattered memories into a printed book.",
            cta: { label: `Create a childhood book – ${en.price}`, href: en.start, primary: true },
            secondaryCta: englishSecondaryGift,
            info: 'Unlimited photos, voice notes, and editable chapters',
            image: 'bookBirthBook',
            alt: 'Childhood memory book example',
          },
          roles: {
            ...base.roles,
            titleHtml: "Build the book <span class='highlight'>as life happens</span>",
            description:
              'Parents can add memories quickly, relatives can contribute stories, and everything stays editable until the printed book is ready.',
            items: [
              card('Parent author', 'Capture milestones, everyday memories, letters, and photos while they are still fresh.', 'roleMainAuthor', 'Parent author illustration'),
              card('Co-parent or relatives', 'Invite trusted family members to add stories, dates, and photos from their own perspective.', 'roleCoauthor', 'Family co-author illustration'),
              card('Future reader', 'Create a book your child can rediscover later, full of the voices and details of their early years.', 'bookBirthBook', 'Childhood book illustration'),
            ],
          },
          bookTypes: {
            title: 'Childhood stories worth printing',
            description: 'Use the format for baby years, childhood milestones, school memories, or a family keepsake.',
            items: [
              card('Birth and baby book', 'Record pregnancy, birth, first words, first steps, and the earliest family memories.', 'bookBirthBook', 'Birth and baby book example'),
              card('Childhood years', 'Collect birthdays, school moments, trips, funny phrases, traditions, and favorite photos.', 'bookLifeStory', 'Childhood years book example'),
              card('Family memory book', 'Add stories from parents, grandparents, siblings, and relatives around the child.', 'bookFamilyHistory', 'Family memory book example'),
            ],
          },
          finalCta: {
            title: "Start your child's memory book",
            description: `Turn milestones, photos, and family stories into a printed childhood book of up to ${maxPages} pages.`,
            cta: { label: `Start the book – ${en.price}`, href: en.start, primary: true },
            secondaryCta: englishSecondaryGift,
            info: 'Keep editing until you are ready to print.',
          },
          faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
        },
      }),
  },
};

/** Builds a variant on the home page content of the same locale. */
export function getLandingPageVariantContent(base: LandingPageContent, variant: LandingVariantKey) {
  const factory = variants[variant][base.locale];
  if (!factory) {
    throw new Error(`The "${variant}" landing page has no ${base.locale} version yet.`);
  }
  return factory(base);
}
