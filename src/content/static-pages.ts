import type { Locale, StaticPageContent, TeamMemberContent } from './types';

export const staticPageKeys = ['team', 'vision', 'terms-of-service', 'privacy-policy', 'mentions-legales'] as const;

export type StaticPageKey = (typeof staticPageKeys)[number];

function paragraphs(items: string[]) {
  return items.map((item) => `<p>${item}</p>`).join('\n');
}

const visionSubtitleEn = 'Verba volant, scripta manent: spoken words fly away, written words remain';
const visionSubtitleFr = 'Verba volant, scripta manent : les paroles s’envolent, les écrits restent';

const visionHtmlEn = paragraphs([
  'Our era is marked by the immediacy of images, stories, and 6-second videos. For many, this is all they will leave behind for their family, friends, or the world. We believe this does not have to be the case. That&apos;s why we want to democratize what was previously reserved for kings, famous or wealthy individuals: the biography.',
  'Technological advancements related to artificial intelligence (GPT-4, OpenAI Whisper, etc.) present an opportunity for everyone to write and share the significant events of their lives with their loved ones.',
  'For this, the book is the best medium. Writing a biography allows us to slow down and reflect on ourselves. Putting the journey into words is a form of therapy for the mind, a way to live better.',
  'It&apos;s also a way to tell the story of one&apos;s relationship, family, or a loved one who has unfortunately passed away.',
  'We create a connection between generations, a family or community narrative for future generations.',
  'By making the intersection of all these daily lives legible and visible, we hope to tell the extraordinary, ordinary story of humanity.<br>With the desire that this will make it better.',
]);

const visionHtmlFr = paragraphs([
  'Notre époque est marquée par l&apos;immédiateté des images, des histoires courtes et des vidéos de 6 secondes.<br>Pour beaucoup, c&apos;est tout ce qu&apos;ils laisseront derrière eux. Pour leur famille, leurs amis ou le monde. Nous croyons que cela ne doit pas être une fatalité.',
  'C&apos;est pourquoi nous voulons démocratiser ce qui était auparavant réservé aux rois, aux personnes célèbres ou fortunées : la biographie.',
  'Les avancées technologiques liées à l&apos;intelligence artificielle (GPT-4, OpenAI Whisper, etc.) offrent une opportunité à chacun d&apos;écrire et de partager les événements marquants de sa vie avec ses proches.',
  'Pour cela, le livre est le meilleur support. Écrire une biographie nous permet de ralentir et de réfléchir sur nous-mêmes. Mettre notre voyage en mots est une forme de thérapie pour l&apos;esprit, une façon de vivre mieux.',
  'C&apos;est aussi un moyen de raconter l&apos;histoire de sa relation, de sa famille ou d&apos;un être cher malheureusement disparu.',
  'Nous créons un lien entre les générations, un récit familial ou communautaire pour les générations futures.',
  'En rendant l&apos;intersection de toutes ces vies quotidiennes lisible et visible, nous espérons raconter l&apos;extraordinaire histoire ordinaire de l&apos;humanité.',
  'Avec le désir que cela la rende meilleure',
]);

const teamMembers: Record<Locale, TeamMemberContent[]> = {
  en: [
    {
      name: 'Florian Noirbent',
      role: 'Co-founder',
      description: 'Senior Developer',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/x4vhbm9tbakf2i7f.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Florian Noirbent',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/florian-noirbent/' },
        { label: 'GitHub', href: 'https://github.com/Tiitan' },
      ],
    },
    {
      name: 'Chaïb Martinez',
      role: 'Co-founder',
      description: 'Trying to make the world a better place with digital technology',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/s43nju9uh7v4pjaa.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Chaïb Martinez',
      links: [
        { label: 'X', href: 'https://twitter.com/chaibax' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chaibmartinez/' },
        { label: 'GitHub', href: 'https://www.github.com/chaibax' },
      ],
    },
    {
      name: 'Lisa',
      role: 'Artificial Intelligence',
      description: 'I help people write their own story and that of their family',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/o3hwzoxfuu430jtx.png?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Lisa',
      links: [{ label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100092639812075' }],
    },
    {
      name: 'Noémie Bertosio',
      role: 'UX/UI Designer',
      description: 'Passionate about art and especially design',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/lcqra60m15el8i0w.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Noémie Bertosio',
      links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/noemiebertosio/' }],
    },
  ],
  fr: [
    {
      name: 'Florian Noirbent',
      role: 'Cofondateur',
      description: 'Développeur senior',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/x4vhbm9tbakf2i7f.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Florian Noirbent',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/florian-noirbent/' },
        { label: 'GitHub', href: 'https://github.com/Tiitan' },
      ],
    },
    {
      name: 'Chaïb Martinez',
      role: 'Cofondateur',
      description: 'J’essaie de rendre le monde meilleur grâce au numérique',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/s43nju9uh7v4pjaa.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Chaïb Martinez',
      links: [
        { label: 'X', href: 'https://twitter.com/chaibax' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chaibmartinez/' },
        { label: 'GitHub', href: 'https://www.github.com/chaibax' },
      ],
    },
    {
      name: 'Lisa',
      role: 'Intelligence artificielle',
      description: 'J’aide chacun à écrire son histoire et celle de sa famille',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/o3hwzoxfuu430jtx.png?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Lisa',
      links: [{ label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100092639812075' }],
    },
    {
      name: 'Noémie Bertosio',
      role: 'Designer UX/UI',
      description: 'Passionnée par l’art et le design',
      image: 'https://umsousercontent.com/lib_yKlWiQQDIIefOSoI/lcqra60m15el8i0w.jpg?w=160&h=160&fit=crop&crop=faces',
      imageAlt: 'Noémie Bertosio',
      links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/noemiebertosio/' }],
    },
  ],
};

const staticPages: Record<Locale, Record<StaticPageKey, StaticPageContent>> = {
  en: {
    team: {
      kind: 'team',
      locale: 'en',
      path: '/team',
      alternatePath: '/fr/team',
      title: 'Team',
      description: 'Meet the humans and AI behind Life Story AI.',
      seoTitle: 'Team | Life Story AI',
      seoDescription: 'Meet the team behind Life Story AI and learn about the vision driving the product.',
      heroTitle: 'Who we are.',
      heroSubtitle: 'We are a group of humans and AI with a shared goal',
      members: teamMembers.en,
      sections: [{ title: 'Vision', subtitle: visionSubtitleEn, html: visionHtmlEn }],
    },
    vision: {
      kind: 'rich',
      locale: 'en',
      path: '/vision',
      alternatePath: '/fr/vision',
      title: 'Vision',
      description: 'Our vision for preserving stories across generations.',
      seoTitle: 'Vision | Life Story AI',
      seoDescription: 'Discover the vision behind Life Story AI and why we believe every life deserves to be written and shared.',
      heroTitle: 'Vision',
      sections: [{ html: visionHtmlEn }],
    },
    'terms-of-service': {
      kind: 'rich',
      locale: 'en',
      path: '/terms-of-service',
      alternatePath: '/fr/terms-of-service',
      title: 'Terms of Service',
      description: 'Terms governing the use of Life Story AI services.',
      seoTitle: 'Terms of Service | Life Story AI',
      seoDescription: 'Read the terms of service governing the use of Life Story AI products and services.',
      heroTitle: 'Terms of Service',
      heroSubtitle: 'Last updated: October 31, 2026',
      sections: [
        {
          html: `
            <p>Thanks for using our products and services. The Services are provided by Florian Noirbent, sole proprietor (entrepreneur individuel), located at 5 bis rue des Perrais, 41100 Naveil, France.</p>
            <h3>1. Acceptance of Terms</h3>
            <p>By using the services of Life Story AI, you agree to abide by these terms. Please read them carefully.</p>
            <h3>2. Use of Our Services</h3>
            <p><strong>Adherence to Guidelines:</strong> You must follow all guidelines and policies associated with the Services.</p>
            <p><strong>Proper Use:</strong> Do not misuse our Services. You must not interfere with our Services or attempt to access them in any way other than through the interface and instructions we provide.</p>
            <h3>3. Privacy</h3>
            <p>Your privacy is paramount. Our Privacy Policy details how we handle your personal data and protect your privacy when using our Services.</p>
            <h3>4. Your Content in Our Services</h3>
            <p><strong>Ownership Rights:</strong> You retain all intellectual property rights in the content you submit through our Services.</p>
            <p><strong>License Granted to Life Story AI:</strong> By submitting content, you grant Life Story AI a limited license to use, host, and store this content in the provision of our Services.</p>
            <h3>5. Modification and Termination of Our Services</h3>
            <p>We reserve the right to modify or discontinue a Service at any time. You are free to stop using our Services at any time.</p>
            <h3>6. Warranty Disclaimer</h3>
            <p>Our Services are provided "as is." To the extent permitted by law, we exclude all warranties, express or implied.</p>
            <h3>7. Limitation of Liability</h3>
            <p>Life Story AI shall not be held liable for indirect losses resulting from the use of our Services.</p>
            <h3>8. Revision of Terms</h3>
            <p>We may revise these terms in the future. Changes will not be retroactive.</p>
            <h3>9. Jurisdiction</h3>
            <p>Any dispute related to these Terms or the Services will be governed by the laws of France.</p>
            <h3>10. Contact Us</h3>
            <p>For any questions regarding these Terms, please contact us at <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'privacy-policy': {
      kind: 'rich',
      locale: 'en',
      path: '/privacy-policy',
      alternatePath: '/fr/privacy-policy',
      title: 'Privacy Policy',
      description: 'Privacy practices for Life Story AI.',
      seoTitle: 'Privacy Policy | Life Story AI',
      seoDescription: 'Read how Life Story AI collects, uses, stores, and protects personal information.',
      heroTitle: 'Privacy Policy',
      heroSubtitle: 'Last modified: December 24, 2026',
      sections: [
        {
          html: `
            <p>The Services are provided by Florian Noirbent, sole proprietor (entrepreneur individuel), located at 5 bis rue des Perrais, 41100 Naveil, France.</p>
            <h3>1. Introduction</h3>
            <p>At Life Story AI, we respect your privacy and are committed to protecting it. This Privacy Policy outlines our practices concerning the collection, use, and sharing of your personal information, on our website and in our web and mobile apps. By using them, you accept the practices described in this Policy.</p>
            <h3>2. Information We Collect</h3>
            <p><strong>Directly Provided Information:</strong> When you use our services, such as when you create an account or purchase our product, we may ask for personal information like your name, email address, and payment details.</p>
            <p><strong>Your Stories:</strong> The texts, photos, questions, and answers that you and the people you invite add to a book, and details about the person telling the story, such as their name, gender, and year of birth. When you dictate, the sound from your microphone is turned into text.</p>
            <p><strong>Automatically Collected Information:</strong> We collect information about how you use our services, including the time you spend on our site, the pages you visit, and the links you click on.</p>
            <h3>3. How We Use Your Information</h3>
            <p><strong>Service Provision:</strong> We use your information to provide, maintain, and improve our services, and to process transactions and send transaction notifications.</p>
            <p><strong>Communication:</strong> We may use your information to communicate with you about our services, promotions, and updates.</p>
            <p><strong>Research &amp; Development:</strong> To improve our services and develop new features.</p>
            <h3>4. Data Retention</h3>
            <p>We keep your account and your books for as long as your account is open.</p>
            <p>When you delete your account, it is closed at once: nobody can sign in to it or open your books, and we stop emailing you. We keep its content, closed, so that the account can be given back to you if it was deleted by mistake. To have your data erased, write to us at the address below. We keep the records of paid orders for as long as accounting rules require.</p>
            <h3>5. Information Sharing</h3>
            <p>We do not sell your personal information. We share it only as described in this policy.</p>
            <p><strong>Artificial Intelligence:</strong> Life Story AI relies on artificial intelligence run by other companies. We send OpenAI the text of your stories, the questions and your answers, and the details of the book, to suggest questions, corrections, summaries, titles, and chapters. When you dictate, we send Deepgram the sound from your microphone, to turn your speech into text. We do not send them your photos.</p>
            <p><strong>Service Providers:</strong> These companies process data for us: Cloudinary (storage of photos and covers), Brevo (emails), Twilio (text messages), Stripe, Apple, and Google (payments and sign-in), Cloudprinter (printing and delivery of books), PostHog (usage statistics, including your name and email address), Google Tag Manager and Google Analytics (audience measurement), Sentry (error reports), IP2Location (country of the visitor), tawk.to (support chat), Slack (our internal order notifications), and Trustpilot (review invitations after a purchase).</p>
            <p><strong>With Consent:</strong> We may share information with third parties when we have your explicit consent to do so.</p>
            <p><strong>For Legal Reasons:</strong> If required by law or if we believe in good faith that it is necessary to protect our rights or the rights of others.</p>
            <h3>6. Data Security</h3>
            <p>We implement security measures to protect against unauthorized access, alteration, or destruction of your personal information.</p>
            <h3>7. International Data Transfers</h3>
            <p>Some of these companies, such as OpenAI and Deepgram, are based in the United States or process data there, so your data can leave the European Union.</p>
            <h3>8. Access &amp; Control of Personal Data</h3>
            <p>You can access and update your personal information, and delete your account, at any time from the settings of your account. To ask for a copy of your data or for its erasure, write to us at the address below.</p>
            <h3>9. Changes to This Policy</h3>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
            <h3>10. Contact Us</h3>
            <p>For any questions about this Privacy Policy, please contact us at <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'mentions-legales': {
      kind: 'rich',
      locale: 'en',
      path: '/mentions-legales',
      alternatePath: '/fr/mentions-legales',
      title: 'Legal Notice',
      description: 'Publisher and hosting information for Life Story AI.',
      seoTitle: 'Legal Notice | Life Story AI',
      seoDescription: 'Publisher, contact, and hosting information for the Life Story AI website.',
      heroTitle: 'Legal notice',
      sections: [
        {
          html: `
            <h3>Publisher and Website Identification</h3>
            <ul>
              <li>Publisher: Florian Noirbent, sole proprietor (entrepreneur individuel)</li>
              <li>SIREN: 990 168 957</li>
              <li>SIRET: 990 168 957 00019</li>
              <li>Address: 5 bis rue des Perrais, 41100 Naveil, France</li>
              <li>VAT: VAT not applicable, article 293 B of the French General Tax Code</li>
              <li>Website: <a href="/">Life Story AI</a></li>
            </ul>
            <h3>Contact</h3>
            <p>Contact person: Florian Noirbent<br>Email address: <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Hosting</h3>
            <p>Heroku<br>415 Mission Street<br>Suite 300<br>San Francisco, CA<br>94105</p>
            <h3>Other</h3>
            <p>Terms of service<br>Privacy policy</p>
          `,
        },
      ],
    },
  },
  fr: {
    team: {
      kind: 'team',
      locale: 'fr',
      path: '/fr/team',
      alternatePath: '/team',
      title: 'L’équipe',
      description: 'Rencontrez les humains et l’IA derrière Life Story AI.',
      seoTitle: 'L’équipe | Life Story AI',
      seoDescription: 'Découvrez l’équipe derrière Life Story AI et la vision qui guide le produit.',
      heroTitle: 'L’équipe',
      heroSubtitle: 'Nous travaillons à vous aider à raconter votre histoire',
      members: teamMembers.fr,
      sections: [{ title: 'Vision', subtitle: visionSubtitleFr, html: visionHtmlFr }],
    },
    vision: {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/vision',
      alternatePath: '/vision',
      title: 'Notre vision',
      description: 'Notre vision pour préserver les histoires entre les générations.',
      seoTitle: 'Notre vision | Life Story AI',
      seoDescription: 'Découvrez la vision de Life Story AI et pourquoi nous pensons que chaque vie mérite d’être racontée et transmise.',
      heroTitle: 'Notre vision',
      sections: [{ html: visionHtmlFr }],
    },
    'terms-of-service': {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/terms-of-service',
      alternatePath: '/terms-of-service',
      title: 'Conditions d’utilisation',
      description: 'Conditions qui encadrent l’utilisation des services Life Story AI.',
      seoTitle: 'Conditions d’utilisation | Life Story AI',
      seoDescription: 'Consultez les conditions d’utilisation applicables aux produits et services Life Story AI.',
      heroTitle: 'Conditions d’utilisation',
      heroSubtitle: 'Dernière mise à jour : 31 octobre 2026',
      sections: [
        {
          html: `
            <p>Merci d’utiliser nos produits et services. Les Services sont fournis par Florian Noirbent, entrepreneur individuel, situé au 5 bis rue des Perrais, 41100 Naveil, France.</p>
            <h3>1. Acceptation des conditions</h3>
            <p>En utilisant les services de Life Story AI, vous acceptez de respecter les présentes conditions. Merci de les lire attentivement.</p>
            <h3>2. Utilisation de nos services</h3>
            <p><strong>Respect des règles :</strong> vous devez suivre l’ensemble des règles et politiques associées aux Services.</p>
            <p><strong>Bon usage :</strong> vous ne devez pas détourner nos Services de leur usage, ni tenter d’y accéder autrement que via l’interface et les instructions que nous fournissons.</p>
            <h3>3. Vie privée</h3>
            <p>Votre vie privée est essentielle. Notre politique de confidentialité détaille la manière dont nous traitons vos données personnelles et protégeons votre vie privée lors de l’utilisation de nos Services.</p>
            <h3>4. Vos contenus dans nos services</h3>
            <p><strong>Droits de propriété :</strong> vous conservez l’ensemble des droits de propriété intellectuelle sur les contenus que vous soumettez via nos Services.</p>
            <p><strong>Licence accordée à Life Story AI :</strong> en soumettant du contenu, vous accordez à Life Story AI une licence limitée afin d’utiliser, d’héberger et de stocker ce contenu dans le cadre de la fourniture des Services.</p>
            <h3>5. Modification et interruption des services</h3>
            <p>Nous nous réservons le droit de modifier ou d’interrompre un Service à tout moment. Vous êtes libre d’arrêter d’utiliser nos Services à tout moment.</p>
            <h3>6. Exclusion de garantie</h3>
            <p>Nos Services sont fournis « en l’état ». Dans les limites permises par la loi, nous excluons toute garantie, expresse ou implicite.</p>
            <h3>7. Limitation de responsabilité</h3>
            <p>Life Story AI ne pourra pas être tenu responsable des pertes indirectes résultant de l’utilisation de nos Services.</p>
            <h3>8. Révision des conditions</h3>
            <p>Nous pourrons réviser ces conditions à l’avenir. Les changements ne seront pas rétroactifs.</p>
            <h3>9. Juridiction</h3>
            <p>Tout litige relatif à ces conditions ou aux Services sera régi par le droit français.</p>
            <h3>10. Contact</h3>
            <p>Pour toute question concernant ces conditions, vous pouvez nous contacter à <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'privacy-policy': {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/privacy-policy',
      alternatePath: '/privacy-policy',
      title: 'Politique de confidentialité',
      description: 'Pratiques de confidentialité de Life Story AI.',
      seoTitle: 'Politique de confidentialité | Life Story AI',
      seoDescription: 'Consultez la manière dont Life Story AI collecte, utilise, conserve et protège les données personnelles.',
      heroTitle: 'Politique de confidentialité',
      heroSubtitle: 'Dernière modification : 24 décembre 2026',
      sections: [
        {
          html: `
            <p>Chez Life Story AI, nous respectons votre vie privée et nous nous engageons à la protéger. Cette Politique de Confidentialité décrit nos pratiques concernant la collecte, l’utilisation et le partage de vos informations personnelles, sur notre site et dans nos applications web et mobiles. En les utilisant, vous acceptez les pratiques décrites dans cette Politique.</p>
            <h3>1. Introduction</h3>
            <p>Les Services sont fournis par Florian Noirbent, entrepreneur individuel, situé au 5 bis rue des Perrais, 41100 Naveil, France.</p>
            <h3>2. Informations que nous collectons</h3>
            <p><strong>Informations fournies directement :</strong> lorsque vous utilisez nos services, comme la création d’un compte ou l’achat de notre produit, nous pouvons vous demander des informations personnelles telles que votre nom, votre adresse e-mail et vos détails de paiement.</p>
            <p><strong>Vos histoires :</strong> les textes, les photos, les questions et les réponses que vous et les personnes que vous invitez ajoutez à un livre, et des informations sur la personne qui raconte, comme son nom, son genre et son année de naissance. Quand vous dictez, le son de votre micro est transformé en texte.</p>
            <p><strong>Informations collectées automatiquement :</strong> nous collectons des informations sur la façon dont vous utilisez nos services, y compris le temps passé sur notre site, les pages que vous visitez et les liens sur lesquels vous cliquez.</p>
            <h3>3. Comment nous utilisons vos informations</h3>
            <p><strong>Fourniture de service :</strong> nous utilisons vos informations pour fournir, maintenir et améliorer nos services, et pour traiter les transactions et envoyer des notifications liées à ces transactions.</p>
            <p><strong>Communication :</strong> nous pouvons utiliser vos informations pour communiquer avec vous au sujet de nos services, promotions et mises à jour.</p>
            <p><strong>Recherche et développement :</strong> pour améliorer nos services et développer de nouvelles fonctionnalités.</p>
            <h3>4. Conservation des données</h3>
            <p>Nous conservons votre compte et vos livres tant que votre compte est ouvert.</p>
            <p>Quand vous supprimez votre compte, il est fermé immédiatement : plus personne ne peut s’y connecter ni ouvrir vos livres, et nous ne vous envoyons plus d’e-mails. Nous gardons son contenu, fermé, afin de pouvoir vous rendre le compte s’il a été supprimé par erreur. Pour faire effacer vos données, écrivez-nous à l’adresse ci-dessous. Nous conservons les traces des commandes payées aussi longtemps que les règles comptables l’exigent.</p>
            <h3>5. Partage d’informations</h3>
            <p>Nous ne vendons pas vos informations personnelles et ne les partageons qu’aux conditions décrites dans cette politique.</p>
            <p><strong>Intelligence artificielle :</strong> Life Story AI s’appuie sur l’intelligence artificielle d’autres entreprises. Nous envoyons à OpenAI le texte de vos histoires, les questions et vos réponses, et les informations sur le livre, pour proposer des questions, des corrections, des résumés, des titres et des chapitres. Quand vous dictez, nous envoyons à Deepgram le son de votre micro, pour transformer votre voix en texte. Nous ne leur envoyons pas vos photos.</p>
            <p><strong>Prestataires :</strong> ces entreprises traitent des données pour nous : Cloudinary (stockage des photos et des couvertures), Brevo (e-mails), Twilio (SMS), Stripe, Apple et Google (paiements et connexion), Cloudprinter (impression et livraison des livres), PostHog (statistiques d’utilisation, avec votre nom et votre adresse e-mail), Google Tag Manager et Google Analytics (mesure d’audience), Sentry (rapports d’erreur), IP2Location (pays du visiteur), tawk.to (chat d’assistance), Slack (nos notifications internes de commande) et Trustpilot (invitations à donner un avis après un achat).</p>
            <p><strong>Avec consentement :</strong> nous pouvons partager des informations avec des tiers lorsque nous avons votre consentement explicite.</p>
            <p><strong>Pour des raisons légales :</strong> si la loi l’exige ou si nous pensons de bonne foi que cela est nécessaire pour protéger nos droits ou ceux d’autrui.</p>
            <h3>6. Sécurité des données</h3>
            <p>Nous mettons en œuvre des mesures de sécurité pour protéger vos informations personnelles contre l’accès non autorisé, l’altération ou la destruction.</p>
            <h3>7. Transferts de données internationaux</h3>
            <p>Certaines de ces entreprises, comme OpenAI et Deepgram, sont établies aux États-Unis ou y traitent des données. Vos données peuvent donc quitter l’Union européenne.</p>
            <h3>8. Accès et contrôle des données personnelles</h3>
            <p>Vous pouvez consulter et modifier vos informations personnelles, et supprimer votre compte, à tout moment depuis les réglages de votre compte. Pour demander une copie de vos données ou leur effacement, écrivez-nous à l’adresse ci-dessous.</p>
            <h3>9. Modifications de cette politique</h3>
            <p>Nous pouvons mettre à jour cette Politique de Confidentialité de temps à autre. Nous vous informerons de tout changement en publiant la nouvelle version sur cette page.</p>
            <h3>10. Contact</h3>
            <p>Pour toute question relative à cette Politique de Confidentialité, vous pouvez nous écrire à <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'mentions-legales': {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/mentions-legales',
      // French legal notice only: /mentions-legales redirects here, so no English alternate.
      title: 'Mentions légales',
      description: 'Informations sur l’éditeur et l’hébergement de Life Story AI.',
      seoTitle: 'Mentions légales | Life Story AI',
      seoDescription: 'Informations relatives à l’éditeur, au contact et à l’hébergement du site Life Story AI.',
      heroTitle: 'Mentions légales',
      sections: [
        {
          html: `
            <h3>Identification de l’Éditeur et du Site Web</h3>
            <ul>
              <li>Éditeur : Florian Noirbent, entrepreneur individuel</li>
              <li>SIREN : 990 168 957</li>
              <li>SIRET : 990 168 957 00019</li>
              <li>Adresse : 5 bis rue des Perrais, 41100 Naveil, France</li>
              <li>TVA : TVA non applicable, article 293 B du CGI</li>
              <li>Site Web : <a href="/fr">Life Story AI</a></li>
            </ul>
            <h3>Contact</h3>
            <p>Personne à contacter : Florian Noirbent<br>Adresse e-mail : <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Hébergement</h3>
            <p>Heroku<br>415 Mission Street<br>Suite 300<br>San Francisco, CA<br>94105</p>
            <h3>Autres</h3>
            <p>Conditions d’utilisation du site<br>Politique de confidentialité</p>
          `,
        },
      ],
    },
  },
};

export function getStaticPageContent(locale: Locale, page: string): StaticPageContent {
  if (!staticPageKeys.includes(page as StaticPageKey)) {
    throw new Error(`Static page content is not configured for "${page}".`);
  }

  return staticPages[locale][page as StaticPageKey];
}
