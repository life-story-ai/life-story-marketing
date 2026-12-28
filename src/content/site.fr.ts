import type { FaqItem, LandingPageContent } from './types';
import { giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'fr');
const startHref = registrationHref({ locale: 'fr', product: 'standard' });
const giftHref = registrationHref({ locale: 'fr', product: 'standard', gift: true });

const frFaq: FaqItem[] = [
  {
    id: 'what-is',
    question: "Qu'est-ce que Life Story AI ?",
    answer:
      "Life Story AI est une application qui utilise l'intelligence artificielle pour vous aider à écrire votre autobiographie ou la biographie d'un parent.",
  },
  {
    id: 'what-am-i-buying',
    question: "Qu'est-ce que j'achète au final ?",
    answer:
      `Le produit final est un vrai livre pouvant contenir jusqu'à ${productFacts.printedBookMaxColorPages} pages, imprimé et envoyé par courrier. Vous pouvez choisir le style de votre biographie, personnaliser la couverture et éditer ou supprimer des chapitres à votre guise. Sur l'offre Livre numérique, vous achetez uniquement la version numérique.`,
  },
  {
    id: 'lisa',
    question: 'Qui est Lisa ?',
    answer:
      "Lisa est l'intelligence artificielle qui joue le rôle de biographe personnelle. Vous pouvez lui parler, à l'oral ou par écrit. Elle pose des questions, propose quoi raconter ensuite, aide pour le texte et organise les chapitres, et vous avez toujours le dernier mot.",
  },
  {
    id: 'for-someone-else',
    question: "Puis-je écrire une biographie pour quelqu'un d'autre, comme ma mère ou ma grand-mère ?",
    answer: "Oui, vous devenez alors l'interviewer. Vous utilisez notre app en présence de votre parent.",
  },
  {
    id: 'participants',
    question: "Combien de personnes peuvent participer à la rédaction d'un livre ?",
    answer: "Cela dépend de votre offre : solo sur l'offre Livre numérique, duo sur l'offre Livre imprimé, jusqu'à 10 participants sur l'offre Famille. Toutes les personnes qui écrivent comptent, propriétaire compris. Les intervieweurs et les lecteurs ne comptent pas.",
  },
  {
    id: 'languages',
    question: 'Quelles langues puis-je utiliser ?',
    answer:
      "L'application existe en français, anglais, espagnol, allemand, italien, portugais et chinois simplifié. Le livre lui-même peut être écrit et dicté dans plus de 100 langues et variantes.",
  },
  {
    id: 'several-books',
    question: 'Puis-je avoir plusieurs livres ?',
    answer:
      'Oui. Tous vos livres, et ceux que vos proches partagent avec vous, sont dans le même compte. Chaque livre a sa propre formule, et toute personne qui participe à un livre payé a 30 % de remise sur le suivant. Connectez-vous et appuyez sur Commencer un nouveau livre : les prix réduits y sont affichés.',
  },
  {
    id: 'time-to-write',
    question: 'Combien de temps faut-il pour écrire un livre complet ?',
    answer:
      "Généralement, il faut entre 10 et 20 heures d'enregistrement pour écrire le livre. Cela représente entre 3 et 6 après-midis par exemple.",
  },
  {
    id: 'gift',
    question: "Puis-je offrir Life Story à quelqu'un ?",
    answer:
      `Oui. Dès le paiement, vous recevez par e-mail une carte cadeau à imprimer, avec le nom de la personne et votre message, ainsi que le code d'activation dont elle aura besoin pour commencer. Vous pouvez aussi ajouter une carte imprimée (+ ${giftByPostPrice('card', 'fr')}) ou un livre de bienvenue (+ ${giftByPostPrice('book', 'fr')}), envoyés par la poste, livraison incluse.`,
  },
  {
    id: 'gift-day',
    question: 'Que reçoit la personne le jour du cadeau, par exemple à Noël ?',
    answer:
      "La carte cadeau à imprimer, avec son nom et votre message, et son code d'activation. Les deux arrivent dans votre boîte mail dès le paiement : aucune livraison à attendre, il suffit d'imprimer la carte ou de la transférer par e-mail. Si vous ajoutez une carte imprimée ou un livre de bienvenue, il part par la poste à l'adresse de votre choix : comptez 1 à 2 semaines pour la carte et 2 à 3 semaines pour le livre, davantage dans les pays lointains. Quand elle le souhaite, la personne crée son compte sur app.life-story.ai, saisit le code et commence à répondre aux questions de Lisa. Le livre imprimé vient ensuite, une fois son histoire écrite.",
  },
  {
    id: 'gift-follow',
    question: "Puis-je suivre l'avancée du livre que j'ai offert ?",
    answer:
      "Oui. Quand la personne active le cadeau, vous recevez par e-mail un lien vers son livre. Vous pouvez lire les histoires au fil de l'écriture et proposer des questions, sans rien pouvoir modifier. La personne en est informée avant d'activer le cadeau et peut retirer votre accès à tout moment.",
  },
  {
    id: 'devices',
    question: 'La personne a-t-elle besoin d’un smartphone ou d’une adresse e-mail ?',
    answer:
      "Pas besoin de smartphone : Life Story fonctionne dans le navigateur d'un ordinateur, d'une tablette ou d'un téléphone, et l'on peut répondre à l'écrit comme à l'oral. Une adresse e-mail est nécessaire pour créer le compte, et la question hebdomadaire de Lisa arrive par e-mail. Si votre parent n'a pas d'adresse e-mail, vous pouvez créer le compte vous-même et utiliser l'application avec lui, en tant qu'interviewer.",
  },
  {
    id: 'access-start',
    question: "Quand commence la période d'accès ?",
    answer:
      `À l'activation du code, et non le jour de l'achat. Un cadeau acheté en décembre et activé en janvier donne accès à partir de janvier : ${plans.author.access.fr} avec l'offre Livre imprimé, ${plans.starter.access.fr} avec l'offre Livre numérique et ${plans.family.access.fr} avec l'offre Famille.`,
  },
  {
    id: 'print-time',
    question: "Combien de temps prennent l'impression et la livraison ?",
    answer:
      "Environ 2 semaines à partir de la commande du livre, et environ 3 semaines en décembre. Le livre est imprimé une fois l'histoire écrite, quand vous le commandez depuis l'application.",
  },
  {
    id: 'extra-books',
    question: 'Puis-je commander des livres supplémentaires ?',
    answer:
      "Oui. Si vous êtes satisfait de la première copie, vous pouvez en commander d'autres au tarif correspondant à votre offre.",
  },
  {
    id: 'own-texts',
    question: 'Puis-je écrire mes propres textes ou histoires ?',
    answer: "Oui, les conseils et questions de Lisa sont optionnels ; vous pouvez raconter l'histoire de votre choix.",
  },
  {
    id: 'old-letters',
    question: 'J’ai déjà des lettres, un journal ou des enregistrements. Puis-je les utiliser ?',
    answer:
      'Oui. Envoyez à Lisa des photos des pages, manuscrites ou tapées, ou vos fichiers audio. Elle en fait un texte et vous demande ce que vous voulez : une histoire ou plusieurs, vos mots tels quels ou corrigés. Une écriture manuscrite est difficile à lire et quelques erreurs peuvent rester : relisez d’abord le texte. Rien n’est ajouté au livre avant votre accord.',
  },
  {
    id: 'question-limit',
    question: 'Y a-t-il une limite de questions ?',
    answer: 'Non, vous pouvez répondre à autant de questions que vous le souhaitez.',
  },
  {
    id: 'page-limit',
    question: 'Y a-t-il une limite de pages pour le livre ?',
    answer: `Oui, le livre est limité à un maximum de ${productFacts.printedBookMaxColorPages} pages.`,
  },
  {
    id: 'questions-per-week',
    question: "Puis-je répondre à plus d'une question par semaine ?",
    answer: 'Oui, vous pouvez répondre à autant de questions par semaine que vous le souhaitez.',
  },
  {
    id: 'photo-limit',
    question: 'Y a-t-il une limite sur le nombre de photos ?',
    answer: `Non. Une histoire peut contenir autant de photos que vous le souhaitez, tant que le livre ne dépasse pas ${productFacts.printedBookMaxColorPages} pages.`,
  },
  {
    id: 'photo-color',
    question: 'Les photos seront-elles imprimées en couleur ?',
    answer: 'Oui.',
  },
  {
    id: 'support',
    question: 'Avez-vous un support client ?',
    answer: 'Oui, si vous avez un problème, vous pouvez nous contacter par e-mail ou, une fois connecté, depuis la page Aide de l’application.',
  },
  {
    id: 'refund',
    question: 'Quelle est votre politique de retour ?',
    answer:
      `Si vous n'êtes pas satisfait de votre achat, remplissez simplement un formulaire de demande de remboursement dans les ${productFacts.refundDays} jours après l'achat. Vous serez alors intégralement remboursé. Nous ne pouvons pas vous rembourser si le livre a déjà été imprimé. Les cadeaux envoyés par la poste ne sont plus remboursés une fois expédiés. En cas de cadeau, seul l'acheteur peut faire la demande et être remboursé.`,
  },
  {
    id: 'format',
    question: 'Quel est le format du livre imprimé ?',
    answer: 'Le livre est au format A5 : 14,85 x 21 cm (ou 5.8 x 8.3 inches).',
  },
  {
    id: 'delivery',
    question: 'Où livrez-vous ?',
    answer: 'Nous livrons les livres de vie imprimés partout dans le monde. Les cadeaux envoyés par la poste vont dans moins de pays : la page d’achat vous l’indique.',
  },
  {
    id: 'print-location',
    question: 'Où sont imprimés les livres ?',
    answer:
      "Grâce à notre partenaire disposant d'un réseau d'imprimeurs, les livres sont imprimés et envoyés depuis l'Amérique du Nord, l'Europe, l'Australie ou l'Inde, selon l'endroit où vous habitez.",
  },
  {
    id: 'digital',
    question: 'Puis-je obtenir une version numérique de mon livre ?',
    answer: 'Oui, vous pouvez exporter une version PDF, ePub et texte de votre livre à tout moment.',
  },
];

export const frContent: LandingPageContent = {
  locale: 'fr',
  meta: {
    title: 'Life Story AI – Biographe IA et livre de votre vie',
    description:
      "Racontez une vie avec une biographe IA : une question par semaine, à l'oral ou par écrit, et un livre imprimé avec vos photos. Un cadeau pour vos parents.",
  },
  nav: {
    links: [
      { label: 'Offrir', href: '/fr-cadeau-biographie' },
      { label: 'Exemples', href: '#examples' },
      { label: 'Fonctionnalités', href: '#feature' },
      { label: 'Prix', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Connexion', href: 'https://app.life-story.ai/sign_in?locale=fr' }],
    buyCta: { label: `Commencer mon livre – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Racontez une vie avec une biographe IA, <span class='highlight'>et recevez-en le livre imprimé</span>",
    description:
      "Répondez à une question par semaine, à l'oral ou par écrit. Lisa, notre biographe IA, en fait des chapitres, et vous recevez un livre imprimé avec vos photos. Pour votre histoire ou celle d'un parent.",
    cta: { label: `Commencer mon livre – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: "L'offrir en cadeau", href: giftHref },
    info: 'Vous pouvez commencer dès le paiement · Satisfait ou remboursé 30 jours',
    image: 'heroFamilyBook',
    alt: 'Livre de souvenirs Life Story AI',
  },
  trustpilot: {
    summary: `Noté ${productFacts.trustpilot.rating.replace('.', ',')} sur 5 sur Trustpilot`,
    reviews: `${productFacts.trustpilot.reviewCount} avis`,
  },
  testimonials: {
    title: 'Ce que nos clients disent de nous',
    description: "Visitez notre page Trustpilot pour trouver d'autres avis.",
    items: [
      {
        rating: '5 / 5',
        quote:
          "J'ai essayé Life Story avec mon parent et c'est génial. C'est super simple. Je recommande définitivement Lisa si vous voulez capturer vos histoires de famille d'une manière amusante et facile.",
        author: "Lire le commentaire d'Octave",
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          "Utiliser Life Story a été une expérience délicieuse, qui a permis de rapprocher notre famille grâce aux précieux souvenirs de grand-père. Je le recommande vivement à toute famille désireuse de préserver son histoire d'une manière aussi spéciale.",
        author: 'Lire le commentaire de Julia',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          "J'ai offert Life Story à ma maman pour son anniversaire, pour laisser une trace de notre famille en Italie et en France et pour que mon petit Léo puisse lui aussi se souvenir de sa famille et surtout des petites anecdotes. Elle a adoré ce cadeau.",
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'Comment ça marche',
    steps: [
      {
        title: 'Pour vous ou en cadeau',
        description:
          "Commencez votre propre livre, ou offrez-le : une carte cadeau à imprimer, avec votre message, arrive par e-mail dès le paiement. Vous pouvez aussi faire envoyer une carte ou un livre de bienvenue par la poste.",
      },
      {
        title: 'Une question par semaine',
        description:
          "À l'oral ou par écrit, dans plus de 100 langues et variantes. Lisa pose des questions de relance et transforme les réponses en chapitres modifiables.",
      },
      {
        title: 'Le livre imprimé',
        description:
          "Ajoutez des photos et choisissez la couverture. Quand l'histoire est prête, le livre inclus dans les offres Livre imprimé et Famille est livré gratuitement partout dans le monde.",
      },
    ],
  },
  roles: {
    titleHtml: "Écrivez l'histoire <span class='highlight'>ensemble</span>",
    description:
      'Invitez vos proches à participer au livre, avec différents rôles : écrire ensemble, ou poser les questions que vous avez toujours voulu poser.',
    items: [
      {
        title: 'Auteur principal',
        description:
          "Raconte l'histoire et peut inviter d'autres personnes à participer. Il peut également s'agir de la personne qui a offert l'Histoire de vie en cadeau et qui ajoute le ou les destinataires du cadeau en tant que co-auteurs.",
        image: 'roleMainAuthor',
        alt: 'Illustration auteur principal',
      },
      {
        title: 'Co-auteur(s)',
        description:
          "Une ou plusieurs personnes qui aident l'auteur principal à écrire. Peuvent ajouter ou modifier une histoire. Ont le même niveau d'accès que l'auteur principal.",
        image: 'roleCoauthor',
        alt: 'Illustration co-auteurs',
      },
      {
        title: 'Interviewer(s)',
        description:
          "Peuvent poser des questions à l'auteur du livre, qui peut ensuite y répondre en créant une histoire. Exemple : « Pourquoi avez-vous déménagé en France après vos études ? » Ils n'ont pas accès aux histoires.",
        image: 'roleInterviewer',
        alt: 'Illustration interviewers',
      },
      {
        title: 'Lecteur(s)',
        description:
          "Lisent les histoires au fil de l'écriture et peuvent proposer des questions, sans rien modifier. Si vous offrez Life Story, vous devenez lecteur du livre dès que le cadeau est activé.",
        image: 'roleSubscriber',
        alt: 'Illustration famille de lecteurs',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Laissez-vous guider par Lisa, votre <span class='highlight'>biographe personnelle</span>",
    description: "Lisa est notre intelligence artificielle. Elle pose les questions, écoute les réponses et aide à faire le livre, à l'oral ou par écrit.",
    items: [
      {
        icon: 'clipboard',
        title: 'Il suffit de répondre aux questions',
        description:
          "Par exemple : « Où avez-vous grandi ? », « Combien de frères et sœurs avez-vous ? », « Comment était votre maison d'enfance ? », « Quel était le métier de vos parents ? »",
      },
      {
        icon: 'profile',
        title: 'Des questions personnalisées',
        description:
          "Lisa pose des questions pertinentes liées aux précédentes réponses de votre parent. Par exemple : « En tant qu'enfant unique, comment vous amusiez-vous ? »",
      },
      {
        icon: 'list',
        title: "Possibilité de choisir les questions ou d'en ajouter vous-même",
        description:
          "Votre parent a toujours le choix entre plusieurs questions. Il peut répondre à certaines et pas à d'autres. Vous pouvez créer vos propres questions, sans limites.",
      },
      {
        icon: 'spark',
        title: 'Parlez-lui comme à une personne',
        description:
          "Lisa connaît votre livre. Demandez-lui quoi raconter ensuite, de relire une histoire ou de déplacer un chapitre. Elle vous montre ce qu'elle changerait, et c'est vous qui décidez.",
      },
      {
        icon: 'edit',
        title: 'Vos vieilles lettres et vos enregistrements comptent aussi',
        description:
          'Envoyez à Lisa la photo d’une page manuscrite, ou un enregistrement. Elle en fait un texte, vous le vérifiez, et il devient une histoire du livre après votre accord.',
      },
      {
        icon: 'collaboration',
        title: 'Mode Interviewer ou en autonomie',
        description:
          "Vous êtes avec votre parent et manipulez l'application à sa place. Ou bien vous lui montrez une fois comment faire et il utilise l'app de façon autonome ensuite.",
      },
    ],
    checks: ['Questions personnalisées', 'Réponses faciles et rapides', "Pas besoin d'être Victor Hugo"],
    image: 'lisa-fr',
    alt: 'Une conversation avec Lisa : l’autrice demande quoi raconter ensuite, et Lisa propose une histoire',
  },
  bookTypes: {
    title: 'Créez un livre unique, comme votre histoire',
    description: 'Voici des exemples de livres que vous pouvez créer, seul ou à plusieurs :',
    items: [
      {
        title: 'Histoire de Vie',
        description:
          'Racontez votre histoire dans un livre, à votre façon et à votre rythme. Par ordre chronologique, thématique ou de façon complètement libre.',
        image: 'bookLifeStory',
        alt: 'Exemple de livre histoire de vie',
      },
      {
        title: 'Histoire Familiale',
        description:
          "Racontez seul ou à plusieurs l'histoire de la famille dans un beau livre. Ajoutez des photos et chacun peut commander son exemplaire.",
        image: 'bookFamilyHistory',
        alt: 'Exemple de livre histoire familiale',
      },
      {
        title: 'Livre de Naissance',
        description:
          "Racontez dans un beau livre la naissance ou les premières années de votre enfant, pendant que vos souvenirs sont encore frais. Ajoutez des photos sans limite.",
        image: 'bookBirthBook',
        alt: 'Exemple de livre de naissance',
      },
      {
        title: 'Récit Libre',
        description:
          "Racontez l'histoire de votre couple, d'un proche, ou laissez une trace de vos réflexions personnelles, de votre parcours professionnel, etc.",
        image: 'bookFreeNarrative',
        alt: 'Exemple de récit libre',
      },
      {
        title: 'Carnet de Voyage',
        description:
          "Racontez dans un livre un voyage marquant. Invitez des proches à participer à l'écriture pendant ou après le voyage. Ajoutez des photos sans limite.",
        image: 'bookTravelBook',
        alt: 'Exemple de carnet de voyage',
      },
      {
        title: 'Carte Cadeau',
        description:
          "Offrez Life Story AI à un proche et laissez-le décider de ce qu'il souhaite raconter. Un cadeau original pour vos parents, grands-parents et proches.",
        image: 'bookGiftCard',
        alt: 'Carte cadeau Life Story AI',
      },
    ],
  },
  weeklyFlow: {
    title: "Il n'a jamais été aussi simple de raconter votre histoire dans un livre",
    description: "Lisa s'occupe de tout",
    items: [
      {
        title: 'Une question de Lisa chaque semaine par e-mail',
        description:
          "Lisa envoie chaque semaine une nouvelle question par e-mail. Tout ce que vous avez à faire, c'est y répondre. Si vous le souhaitez, vous pouvez répondre à plus de questions.",
        image: 'weeklyQuestion-fr',
        alt: 'Exemple de question hebdomadaire',
      },
      {
        titleHtml: "Pas de texte à taper, <span class='highlight'>il suffit de parler</span>",
        title: 'Pas de texte à taper, il suffit de parler',
        description:
          'Pas la peine de taper quoi que ce soit : vous parlez, et vos mots apparaissent sur la page. La dictée écoute la langue de votre livre, à choisir parmi plus de 100 langues et variantes.',
        video: 'voiceDemo-fr',
        alt: 'Démonstration de réponse vocale',
      },
      {
        title: 'Un texte agréable à lire, avec votre voix',
        description:
          "Lisa peut corriger ou réécrire un paragraphe, dans le style de votre choix. Sa version s'affiche sous la vôtre, et la vôtre n'est remplacée que si vous le décidez. Pas besoin d'être Balzac.",
        image: 'rewrite-fr',
        alt: 'Un paragraphe tel que dicté, et la version proposée par Lisa en dessous',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Personnalisez et partagez votre livre</span>",
    description: "Ajoutez la touche finale avant de recevoir l'exemplaire papier.",
    items: [
      {
        icon: 'cover',
        title: 'Personnalisez la couverture',
        description: "Choisissez l'une des huit couvertures, ajoutez votre photo et votre titre, puis faites tourner le livre à l'écran.",
      },
      {
        icon: 'photo',
        title: 'Placez vos photos dans les histoires',
        description: "Ajoutez autant de photos que vous le souhaitez, entre les paragraphes, là où vous en parlez. Les vieilles photos sombres ou penchées se réparent dans l'application.",
      },
      {
        icon: 'edit',
        title: 'Éditez, supprimez ou ajoutez du contenu',
        description:
          'Vous pouvez modifier ou supprimer tous les textes. Vous pouvez également ajouter vos propres questions ou histoires dans le livre.',
      },
      {
        icon: 'share',
        title: 'Partagez votre livre avec vos amis et votre famille',
        description:
          'Générez des liens personnalisés pour que votre famille et vos amis puissent commander directement leurs propres exemplaires. Ils reçoivent les livres à leur porte pendant que vous suivez les commandes depuis votre tableau de bord.',
      },
    ],
    image: 'cover-fr',
    alt: 'Trois livres imprimés avec des couvertures différentes',
  },
  pricing: {
    title: 'Le plus bel héritage que vous laisserez à vos proches',
    description: 'Transformez vos souvenirs en un livre inoubliable. Aucune compétence rédactionnelle requise.',
    featuredBadge: 'Le plus choisi',
    plans: [
      {
        name: 'LIVRE NUMÉRIQUE',
        description: 'Sécurisez vos mémoires en numérique. Imprimez plus tard.',
        price: planPrice('starter', 'fr'),
        cta: { label: 'Choisir « Livre numérique »', href: registrationHref({ locale: 'fr', product: 'digital' }) },
      },
      {
        name: 'LIVRE IMPRIMÉ',
        description: 'Transformez vos souvenirs en un magnifique livre.',
        price: authorPrice,
        featured: true,
        cta: { label: 'Choisir « Livre imprimé »', href: startHref, primary: true },
      },
      {
        name: 'FAMILLE',
        description: `Le projet familial ultime. Invitez tout le monde à participer pendant ${plans.family.access.fr}.`,
        price: planPrice('family', 'fr'),
        cta: { label: 'Choisir « Famille »', href: registrationHref({ locale: 'fr', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Livre imprimé',
        tooltipApplies: [false, true, true],
        tooltip: `Jusqu'à ${productFacts.printedBookMaxColorPages} pages en couleur`,
        values: [
          '❌ Pas de livre imprimé',
          `<strong>✅ ${plans.author.includedBooks} livre couleur inclus</strong>`,
          `<strong>📚 ${plans.family.includedBooks} livres couleur inclus</strong>`,
        ],
      },
      {
        label: 'Photos',
        tooltip: 'Photos et images en couleurs',
        values: ['♾️ Photos illimitées', '♾️ Photos illimitées', '♾️ Photos illimitées'],
      },
      {
        label: 'Livraison',
        tooltipApplies: [false, true, true],
        tooltip: "Tarif de livraison pour les livres inclus dans l'offre",
        values: ['—', '✈️ Livraison offerte dans le monde entier', '✈️ Livraison offerte dans le monde entier'],
      },
      {
        label: 'Participants',
        tooltip: "Le nombre de personnes qui écrivent dans le livre, vous compris. Vous pouvez inviter autant d'intervieweurs et de lecteurs que vous voulez",
        values: [
          `Solo ${plans.starter.contributors} auteur`,
          '👥 <strong>Duo (vous + 1 invité)</strong>',
          `👨‍👩‍👧‍👦 <strong>Famille (jusqu'à ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'Biographe IA',
        tooltip: "Dictée, questions personnalisées, conversation avec Lisa, aide à l'écriture, et bien plus encore",
        values: ['Inclus', 'Inclus, <strong>limite quotidienne d’IA doublée</strong>', 'Inclus, <strong>limite quotidienne d’IA doublée</strong>'],
      },
      {
        label: "Durée d'accès",
        tooltip: "Commence à l'activation du code, et non le jour de l'achat",
        values: [plans.starter.access.fr, plans.author.access.fr, plans.family.access.fr],
      },
      {
        label: 'Livre supplémentaire',
        values: [
          `${plans.starter.extraBookEur} € / livre`,
          `${plans.author.extraBookEur} € / livre`,
          `<strong>${plans.family.extraBookEur} € / livre</strong> 🔥`,
        ],
      },
      {
        label: 'Export numérique',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 Garantie satisfait ou remboursé de ${productFacts.refundDays} jours`,
    description:
      `Si vous ou votre parent n'êtes pas satisfait, ou si le cadeau n'est finalement pas utilisé, votre formule vous est intégralement remboursée jusqu'à ${productFacts.refundDays} jours après l'achat, tant qu'aucun livre n'a été imprimé.`,
  },
  examples: {
    title: 'Exemples de livres',
    description: "C'est ce que vous recevrez à la fin.",
    items: [
      { image: 'exampleGift', alt: 'Exemple de livre cadeau' },
      { image: 'exampleAutobiography', alt: "Exemple d'autobiographie imprimée" },
      { image: 'exampleFamilyStory', alt: "Exemple d'histoire familiale imprimée" },
    ],
  },
  privacy: {
    title: 'Nous respectons votre vie privée',
    descriptionHtml: 'Vos données sont protégées et ne sont jamais vendues. Les entreprises qui nous aident à fournir le service sont indiquées dans notre <a href="/fr/privacy-policy/">politique de confidentialité</a>.',
  },
  finalCta: {
    title: 'Préservez maintenant les histoires qui comptent',
    description: 'Une idée de cadeau originale et personnalisée pour un parent, une grand-mère… ou vous-même.',
    cta: { label: `Commencer mon livre – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: "L'offrir en cadeau", href: giftHref },
    info: `Accès à l'app pendant ${plans.author.access.fr}, premier livre imprimé inclus.`,
  },
  faq: {
    title: 'FAQ',
    items: frFaq,
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Fabriqué en France'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Carte cadeau', href: giftHref },
          { label: 'Fonctionnalités', href: '#feature' },
          { label: 'Prix', href: '#new-pricing' },
          { label: 'Politique de confidentialité', href: '/fr/privacy-policy' },
          { label: "Conditions d'utilisation", href: '/fr/terms-of-service' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'Mentions légales', href: '/fr/mentions-legales' },
          { label: 'FAQ', href: '#faq' },
          { label: 'À propos de nous', href: '/fr/team' },
          { label: 'Vision', href: '/fr/vision' },
          { label: 'Blog', href: '/fr/blog' },
        ],
      },
      {
        title: 'Voir aussi',
        links: [
          { label: 'Offrir une biographie', href: '/fr-cadeau-biographie' },
          { label: 'Écrire son autobiographie', href: '/autobiographie' },
          { label: 'Biographie de sa mère', href: '/fr-biographie-mere' },
          { label: 'Biographie grand-mère', href: '/fr/blog/write-your-grandmothers-biography' },
          { label: 'Impact', href: '/fr/impact' },
        ],
      },
      {
        links: [
          { label: 'Storyworth vs Life Story AI', href: '/fr/blog/storyworth' },
          { label: 'Storyworth en français', href: '/fr/blog/alternatives-storyworth-en-francais' },
          { label: 'Comment écrire une autobiographie', href: '/fr/blog/how-to-write-an-autobiography' },
          { label: '120 questions à poser à ses parents', href: '/fr/blog/questions-a-poser-a-ses-parents-et-grands-parents' },
          { label: 'Écrire une biographie avec une IA', href: '/fr/blog/biographie-ia' },
          { label: 'Biographie ou autobiographie ?', href: '/blog-biographie/difference-entre-biographie-et-autobiographie' },
          { label: 'Autobiographie : définition et exemples', href: '/fr/blog/autobiographie-definition-exemples' },
        ],
      },
    ],
  },
};
