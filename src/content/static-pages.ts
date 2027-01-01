import type { SourceLocale, Locale, StaticPageContent, TeamMemberContent } from './types';
import { pathsInEveryLanguage } from '../lib/i18n';
import type { TranslatedLocale } from '../lib/languages';
import { translatedPages } from './translated-pages';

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

const teamMembers: Record<SourceLocale, TeamMemberContent[]> = {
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

const staticPages: Record<SourceLocale, Record<StaticPageKey, StaticPageContent>> = {
  en: {
    team: {
      kind: 'team',
      locale: 'en',
      path: '/team',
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
      title: 'Terms of Service',
      description: 'Terms governing the use of Life Story AI services.',
      seoTitle: 'Terms of Service | Life Story AI',
      seoDescription: 'Read the terms of service governing the use of Life Story AI products and services.',
      heroTitle: 'Terms of Service',
      heroSubtitle: 'Last updated: December 28, 2026',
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
            <h3>6. Refunds</h3>
            <p>You can get a full refund of your plan if you ask for it within 30 days of the purchase, as long as no book has been printed. We cannot refund a book that has already been printed. If the plan was a gift, only the person who bought it can ask for the refund.</p>
            <p>Gifts sent by post (the printed card and the welcome book) are excluded from this refund policy once they have been shipped: we do not refund their price. The plan itself can still be refunded as described above. The welcome book does not count as a printed book here.</p>
            <p>To ask for a refund, write to us by email or from the Contact us page in the app, and tell us the email address used for the purchase. This guarantee is in addition to the rights that the law gives you as a consumer.</p>
            <p>If you paid in the iPhone app, the 30-day guarantee does not apply: only Apple can refund you, under its own rules. Ask for the refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. If you paid in the Android app, the guarantee applies as described above: write to us.</p>
            <h3>7. Warranty Disclaimer</h3>
            <p>Our Services are provided "as is." To the extent permitted by law, we exclude all warranties, express or implied.</p>
            <h3>8. Limitation of Liability</h3>
            <p>Life Story AI shall not be held liable for indirect losses resulting from the use of our Services.</p>
            <h3>9. Revision of Terms</h3>
            <p>We may revise these terms in the future. Changes will not be retroactive.</p>
            <h3>10. Jurisdiction</h3>
            <p>Any dispute related to these Terms or the Services will be governed by the laws of France.</p>
            <h3>11. Contact Us</h3>
            <p>For any questions regarding these Terms, please contact us at <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'privacy-policy': {
      kind: 'rich',
      locale: 'en',
      path: '/privacy-policy',
      title: 'Privacy Policy',
      description: 'Privacy practices for Life Story AI.',
      seoTitle: 'Privacy Policy | Life Story AI',
      seoDescription: 'Read how Life Story AI collects, uses, stores, and protects personal information.',
      heroTitle: 'Privacy Policy',
      heroSubtitle: 'Last modified: December 31, 2026',
      sections: [
        {
          html: `
            <p>Life Story AI is published by Florian Noirbent, sole proprietor (entrepreneur individuel), located at 5 bis rue des Perrais, 41100 Naveil, France (SIREN 990 168 957). He is the controller of the personal data described in this policy.</p>
            <h3>1. Introduction</h3>
            <p>At Life Story AI, we respect your privacy and are committed to protecting it. This Privacy Policy explains which personal data we collect on our website (life-story.ai) and in our app (app.life-story.ai, and our iPhone and Android apps), why we collect it, which companies receive it, how long we keep it, and what your rights are.</p>
            <h3>2. Information We Collect</h3>
            <p><strong>Your Account:</strong> Your name, your email address, your password if you set one (stored in hashed form), your language and, if you give it, your phone number. If you sign in with Google, Google tells us your email address. If you sign in with Apple, Apple tells us your email address, or the relay address it creates if you choose to hide yours, and, the first time, your first name if you share it.</p>
            <p><strong>Your Purchases:</strong> What you bought, the amount, the date, and your activation code. For a gift: the name of the person who receives it, your name, and your personal message. For a gift sent by post: also the name, postal address, and phone number you give us for the delivery. For a printed book: the name, postal address, email address, and phone number for the delivery. Your card details are entered with our payment provider, Stripe: we never see or store your card number. If you buy a plan in a phone app, you pay Apple or Google: we receive proof of the purchase, never your card details. Printed books are always paid through Stripe.</p>
            <p><strong>Your Stories:</strong> The texts, photos, questions, and answers that you and the people you invite add to a book, and details about the person telling the story, such as their name, gender, and year of birth. A life story often speaks about other people, and can contain sensitive information (health, beliefs, family life): you decide what you write.</p>
            <p><strong>Your Voice:</strong> When you dictate, the sound from your microphone is turned into text. We do not keep the recording.</p>
            <p><strong>Your Conversations with Lisa and Her Notes:</strong> The messages you exchange with Lisa, the assistant of the app, and the notes that she or you keep about a book. They are stored with your account and your book. Your conversation is visible to you alone in the app; the notes are shared by the people who write the book.</p>
            <p><strong>The Activity Log of a Book:</strong> What was done in a book, by whom, and when: for example a story created or changed, the number of words added, a photo added, a chapter moved, a person invited. This log can contain the title of a story, never its text.</p>
            <p><strong>People You Invite:</strong> The email address of the people you invite to read, write, or ask questions in a book. We use it only to send them the invitation and to give them access. Please make sure these people are happy for you to share it.</p>
            <p><strong>Automatically Collected Information:</strong> The pages you visit, the links and buttons you click on, the time you spend, your type of device and browser, your IP address, the site you came from and, if you came from an advertisement, the click identifier given by the advertising network (Google, Meta, or TikTok). When you sign in, we record the date, the device, and the approximate place (country, region, city) deduced from your IP address. We also keep a record of the emails we send you and, if you write to us, of your messages.</p>
            <h3>3. How We Use Your Information</h3>
            <p><strong>Service Provision:</strong> To create your account, help you write your book with the help of artificial intelligence, print and deliver it, take payments, and send you the emails of the service (sign-in links, invitations, questions to answer, purchase confirmations). We do this to perform our contract with you.</p>
            <p><strong>Measurement, Security &amp; Improvement:</strong> To measure the audience, understand how the service is used, know where our sales come from, find and fix errors, prevent fraud, invite buyers to leave a review, and develop new features. We do this on the basis of our legitimate interest in running and improving the service.</p>
            <p><strong>Communication:</strong> We may write to you about our services, promotions, and updates. You can object at any time by writing to us.</p>
            <p><strong>Legal Obligations:</strong> We keep the records that accounting and tax rules require.</p>
            <p>When we ask for your consent, for example to use your microphone or to connect an AI assistant, you can withdraw it at any time.</p>
            <h3>4. Artificial Intelligence</h3>
            <p>Life Story AI relies on artificial intelligence run by other companies.</p>
            <p><strong>Writing Help:</strong> To suggest questions, corrections, summaries, titles, and chapters, we send OpenAI's models the text of your stories, the questions and your answers, and the details of the book (title, subject, language, and the name, gender, and year of birth of the person telling the story). We do not send them your email address. The result comes back to your book, where you can keep, change, or delete it. Text written by an AI can contain mistakes: please read it again.</p>
            <p><strong>Conversations with Lisa:</strong> When you talk with Lisa, we send OpenAI's models your messages and her replies, the notes of the book, and what she needs to answer you: the details of the book, the stories she reads, the page that is open, a summary of the recent activity of the book, your name, and the names and roles of the people who take part in the book. Our team can read a conversation when it is needed to help you or to fix a problem. If you ask Lisa to pass a question on to our team, she sends us a short summary of it.</p>
            <p><strong>Your Photos:</strong> So that Lisa and the summaries of your stories know what your photos show, we send OpenAI's models the photos placed in your stories and the photo of your cover. The AI describes each one in words, and we keep this description with the photo. It is told never to say or guess who the people are. The description can contain mistakes. It is deleted with the photo.</p>
            <p><strong>Dictation:</strong> When you dictate, your browser sends the sound from your microphone directly to Deepgram, which sends back the text. We do not receive or keep the sound.</p>
            <p><strong>Photos and recordings you send to Lisa:</strong> OpenAI receives the photos, to see what they show and read their text, and the text of the recordings; Deepgram receives the recordings. The files pass through Cloudinary, which stores our files. We delete a recording once it is read, and after a week at the latest; we delete a photo after a week. We keep their text with your conversation. A photo that Lisa puts in a story at your request is copied to that story and stays with your book.</p>
            <p><strong>Copies We Keep:</strong> We keep a copy of each request sent to the AI and of its answer in our own database, to check quality and costs. We also keep a technical log of these requests with our statistics provider, PostHog (model used, duration, size). This log can contain a copy of the text sent to the AI, including passages of your stories.</p>
            <p>OpenAI and Deepgram process this data under their own terms and privacy commitments.</p>
            <h3>5. Connected AI Assistants (ChatGPT, Claude)</h3>
            <p>Where this option is available, you can connect an AI assistant such as ChatGPT (OpenAI) or Claude (Anthropic) to your Life Story AI account. This is optional and only happens if you start it yourself: you add Life Story AI in the assistant, sign in to your account, and approve the access.</p>
            <p>Once connected, the assistant can, when you ask it, read your books: titles, chapters, stories, photos with their captions and descriptions and, in the books you own or co-write, the notes, the settings, the recent activity, the orders of printed copies, and the names of the people who take part. If you allowed it, it can also add or change chapters, stories, photos, notes, questions, and settings of the book. What the assistant reads is sent to the company that runs it and is then handled under that company's own terms and privacy policy and the settings of your account there, not under this policy. On our side, we record the access you approved and, for each action of the assistant, which one was called, whether it worked, and how long it took.</p>
            <p>You can disconnect an assistant at any time in the app, in Settings, under "Connected AI apps". It then no longer has access to your books. What it has already read stays subject to its own policy.</p>
            <h3>6. Who Receives Your Information</h3>
            <p>We do not sell your personal information. We share it only as described in this policy, with the companies that help us run the service. Each one receives only what it needs:</p>
            <ul>
              <li><strong>OpenAI</strong> (writing help and conversations with Lisa): text of your stories, questions, answers, details of the book, your conversations with Lisa, the notes of the book, the photos of your stories and of your cover, and the photos you send to Lisa.</li>
              <li><strong>Deepgram</strong> (dictation and recordings): the sound from your microphone, and the recordings you send to Lisa.</li>
              <li><strong>OVHcloud</strong> (hosting of the app and its database, in France): all the data of the app.</li>
              <li><strong>Google</strong>: sign-in with Google if you choose it; storage of our encrypted backups (Google Drive); payments in the Android app (Google Play), with a technical identifier of your book; Google also tells us about refunds; Google Tag Manager and Google Analytics on the website and in the app opened in a browser, not in the phone apps (pages visited, device, IP address, cookie identifiers). When a plan is bought, also in a phone app, our server reports the sale to Google Analytics (sale number, product, date and, where known, amount), without your name or email address. Google Tag Manager can also load tags that measure the results of our advertising campaigns.</li>
              <li><strong>Apple</strong>: sign-in with Apple if you choose it; payments in the iPhone app (App Store), with a technical identifier of your book; Apple also tells us about refunds.</li>
              <li><strong>GitHub</strong> (hosting of the life-story.ai website): technical connection data, such as your IP address.</li>
              <li><strong>Cloudinary</strong> (storage of photos, covers, and book files).</li>
              <li><strong>Stripe</strong> (payments and fraud prevention): your payment details, name, email address, and signals about your device and browsing in the app.</li>
              <li><strong>Cloudprinter or Lulu</strong> (printing and delivery of books and of gifts sent by post): what is to be printed and the name, address, email address, and phone number for the delivery. They pass them on to the print shop and the carrier.</li>
              <li><strong>Brevo</strong> (emails): your name, email address, the content of the emails we send you, and information about your account and your book used to send the right emails. The emails sent to the people you invite contain your name and your message. The email that confirms a gift sent by post repeats the name and address for the delivery.</li>
              <li><strong>Twilio and WhatsApp</strong> (question reminders on WhatsApp, when this option is active and you gave us your phone number): your name, phone number, and the question.</li>
              <li><strong>PostHog</strong> (usage statistics, error reports, and the technical log of AI requests, hosted in the European Union): pages visited and clicks, device, purchases and, when you are signed in, your account identifier, name, email address, and language. PostHog can also record how a visit unfolds on screen so that we can replay it to understand a problem; such a recording can show what is displayed on the page.</li>
              <li><strong>Sentry</strong> (error reports): technical details of the error, with your account identifier and email address.</li>
              <li><strong>Trustpilot</strong> (review invitations): the name and email address of the buyer, after a purchase.</li>
              <li><strong>IP2Location</strong> (approximate location at sign-in): your IP address.</li>
              <li><strong>Slack</strong> (our internal notifications): for an order of printed books, the name and address for the delivery; for a question that Lisa passes on to our team, its summary.</li>
            </ul>
            <p>Some technical files of our pages are also loaded from other hosts (for example the jQuery library, or images hosted by Umso), which then see your IP address.</p>
            <p><strong>People You Choose:</strong> The people you invite to a book can read it or add to it, according to the role you give them.</p>
            <p><strong>For Legal Reasons:</strong> If required by law or if we believe in good faith that it is necessary to protect our rights or the rights of others.</p>
            <h3>7. International Data Transfers</h3>
            <p>Our app and its database are hosted in France. Several of the companies listed above, such as OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub, and Lulu, are based in the United States or process data there or in other countries outside the European Union, so your data can leave the European Union. These companies act under their own terms and data protection commitments; a transfer outside the European Union has to be covered by the safeguards provided for by the GDPR, such as an adequacy decision or standard contractual clauses. You can write to us to know more.</p>
            <h3>8. Cookies and Similar Technologies</h3>
            <p><strong>Needed for the Service:</strong> A cookie keeps you signed in to the app. Your browser also stores a few preferences (for example that you have already seen an introduction) and, on the website, the source of your visit for the duration of that visit, so that we know where a sale came from.</p>
            <p><strong>Measurement and Other Services:</strong> PostHog sets a cookie, shared between the website and the app, to recognise your browser from one page to the next. Google Tag Manager and the tools it loads, such as Google Analytics, can set their own cookies. Stripe uses cookies to prevent fraud.</p>
            <p>You can block or delete cookies in the settings of your browser. Without the sign-in cookie, you cannot use the app.</p>
            <h3>9. Data Retention</h3>
            <p>We keep your account and your books for as long as your account is open. We do not delete inactive accounts automatically. We also keep earlier versions of your stories, so that a text can be restored. Your conversations with Lisa, the notes, and the activity log are kept in the same way, for as long as the account and the book.</p>
            <p>You can delete your account at any time, with the "Delete account" button where the app offers it, or by writing to us. Deleting an account closes it at once: nobody can sign in to it or open its books. For 30 days we can give it back to you on request. After 30 days, your profile and your books are permanently deleted, together with your conversations with Lisa, the notes of your books, and their activity logs.</p>
            <p>Two things are kept after that: the records of paid orders, for as long as accounting rules require, and the texts, photos, or notes you added to a book that belongs to someone else, which stay in that book with the record of what was done in it. Deleted data then disappears from our encrypted backups as they expire, which takes up to about two months.</p>
            <p>The technical records linked to your account (sign-ins, emails sent, AI requests) are kept as long as the account. We keep the records of paid orders for as long as accounting rules require. The companies listed above keep the data they receive for the periods set out in their own policies.</p>
            <p>We erase the name, delivery address, and phone number of a gift sent by post 90 days after it is shipped, and after about 30 days if the order is not paid for or is cancelled. For paid orders, we only keep the city and the country.</p>
            <h3>10. Data Security</h3>
            <p>We implement security measures to protect against unauthorized access, alteration, or destruction of your personal information: encrypted connections, hashed passwords, restricted access to the data, and encrypted backups. No system is perfectly secure; if an incident affects your data, we will tell you as the law requires.</p>
            <h3>11. Your Rights</h3>
            <p>You can see and change your personal information in the settings of your account. You also have the right to ask us for a copy of your data, to have it corrected or erased, to limit or object to its use, to receive it in a reusable format, and to withdraw a consent you gave.</p>
            <p>To use these rights, write to us at the address below, from the email address of your account if possible. We answer within one month. If you think we do not respect your rights, you can lodge a complaint with the French data protection authority, the CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>), or with the authority of your country.</p>
            <h3>12. Changes to This Policy</h3>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page, with its date.</p>
            <h3>13. Contact Us</h3>
            <p>For any questions about this Privacy Policy or about your data, please contact Florian Noirbent at <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>, or by post at the address given at the top of this page.</p>
          `,
        },
      ],
    },
    'mentions-legales': {
      kind: 'rich',
      locale: 'en',
      path: '/mentions-legales',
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
            <p>Application and its data: OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, France<br>Website: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States</p>
            <h3>Other</h3>
            <p><a href="/terms-of-service/">Terms of service</a><br><a href="/privacy-policy/">Privacy policy</a></p>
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
      title: 'Conditions d’utilisation',
      description: 'Conditions qui encadrent l’utilisation des services Life Story AI.',
      seoTitle: 'Conditions d’utilisation | Life Story AI',
      seoDescription: 'Consultez les conditions d’utilisation applicables aux produits et services Life Story AI.',
      heroTitle: 'Conditions d’utilisation',
      heroSubtitle: 'Dernière mise à jour : 28 décembre 2026',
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
            <h3>6. Remboursements</h3>
            <p>Vous pouvez obtenir le remboursement intégral de votre formule si vous le demandez dans les 30 jours qui suivent l’achat, tant qu’aucun livre n’a été imprimé. Nous ne pouvons pas rembourser un livre déjà imprimé. Si la formule était un cadeau, seule la personne qui l’a achetée peut demander le remboursement.</p>
            <p>Les cadeaux envoyés par la poste (la carte imprimée et le livre de bienvenue) sont exclus de cette politique de remboursement une fois expédiés : nous ne remboursons pas leur prix. La formule elle-même reste remboursable comme décrit ci-dessus. Le livre de bienvenue ne compte pas ici comme un livre imprimé.</p>
            <p>Pour demander un remboursement, écrivez-nous par e-mail ou depuis la page de contact de l’application, en indiquant l’adresse e-mail utilisée pour l’achat. Ce droit au remboursement s’ajoute aux droits que la loi vous donne en tant que consommateur.</p>
            <p>Si vous avez payé dans l’application iPhone, ce droit au remboursement sous 30 jours ne s’applique pas : seul Apple peut vous rembourser, selon ses propres règles. Faites la demande sur <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Si vous avez payé dans l’application Android, ce droit s’applique comme décrit ci-dessus : écrivez-nous.</p>
            <h3>7. Exclusion de garantie</h3>
            <p>Nos Services sont fournis « en l’état ». Dans les limites permises par la loi, nous excluons toute garantie, expresse ou implicite.</p>
            <h3>8. Limitation de responsabilité</h3>
            <p>Life Story AI ne pourra pas être tenu responsable des pertes indirectes résultant de l’utilisation de nos Services.</p>
            <h3>9. Révision des conditions</h3>
            <p>Nous pourrons réviser ces conditions à l’avenir. Les changements ne seront pas rétroactifs.</p>
            <h3>10. Juridiction</h3>
            <p>Tout litige relatif à ces conditions ou aux Services sera régi par le droit français.</p>
            <h3>11. Contact</h3>
            <p>Pour toute question concernant ces conditions, vous pouvez nous contacter à <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
        },
      ],
    },
    'privacy-policy': {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/privacy-policy',
      title: 'Politique de confidentialité',
      description: 'Pratiques de confidentialité de Life Story AI.',
      seoTitle: 'Politique de confidentialité | Life Story AI',
      seoDescription: 'Consultez la manière dont Life Story AI collecte, utilise, conserve et protège les données personnelles.',
      heroTitle: 'Politique de confidentialité',
      heroSubtitle: 'Dernière modification : 31 décembre 2026',
      sections: [
        {
          html: `
            <p>Life Story AI est édité par Florian Noirbent, entrepreneur individuel, situé au 5 bis rue des Perrais, 41100 Naveil, France (SIREN 990 168 957). Il est le responsable du traitement des données personnelles décrites dans cette politique.</p>
            <h3>1. Introduction</h3>
            <p>Chez Life Story AI, nous respectons votre vie privée et nous nous engageons à la protéger. Cette Politique de Confidentialité explique quelles données personnelles nous collectons sur notre site (life-story.ai) et dans notre application (app.life-story.ai, et nos applications iPhone et Android), pourquoi nous les collectons, quelles entreprises les reçoivent, combien de temps nous les conservons et quels sont vos droits.</p>
            <h3>2. Informations que nous collectons</h3>
            <p><strong>Votre compte :</strong> votre nom, votre adresse e-mail, votre mot de passe si vous en avez défini un (conservé sous forme hachée), votre langue et, si vous le donnez, votre numéro de téléphone. Si vous vous connectez avec Google, Google nous communique votre adresse e-mail. Si vous vous connectez avec Apple, Apple nous communique votre adresse e-mail, ou l’adresse relais qu’Apple crée si vous choisissez de masquer la vôtre, et, la première fois, votre prénom si vous le partagez.</p>
            <p><strong>Vos achats :</strong> ce que vous avez acheté, le montant, la date et votre code d’activation. Pour un cadeau : le nom de la personne qui le reçoit, votre nom et votre message personnel. Pour un cadeau envoyé par la poste : également le nom, l’adresse postale et le numéro de téléphone que vous nous indiquez pour la livraison. Pour un livre imprimé : le nom, l’adresse postale, l’adresse e-mail et le numéro de téléphone pour la livraison. Vos données de carte sont saisies auprès de notre prestataire de paiement, Stripe : nous ne voyons et ne conservons jamais votre numéro de carte. Si vous achetez une formule dans une application mobile, le paiement va à Apple ou à Google : nous recevons une preuve de l’achat, jamais vos données de carte. Les livres imprimés se paient toujours par Stripe.</p>
            <p><strong>Vos histoires :</strong> les textes, les photos, les questions et les réponses que vous et les personnes que vous invitez ajoutez à un livre, et des informations sur la personne qui raconte, comme son nom, son genre et son année de naissance. Un récit de vie parle souvent d’autres personnes et peut contenir des informations sensibles (santé, convictions, vie familiale) : c’est vous qui décidez de ce que vous écrivez.</p>
            <p><strong>Votre voix :</strong> quand vous dictez, le son de votre micro est transformé en texte. Nous ne conservons pas l’enregistrement.</p>
            <p><strong>Vos conversations avec Lisa et ses notes :</strong> les messages que vous échangez avec Lisa, l’assistante de l’application, et les notes qu’elle ou vous gardez à propos d’un livre. Ils sont conservés avec votre compte et votre livre. Dans l’application, votre conversation n’est visible que par vous ; les notes sont partagées entre les personnes qui écrivent le livre.</p>
            <p><strong>Le journal d’activité d’un livre :</strong> ce qui a été fait dans un livre, par qui et quand : par exemple une histoire créée ou modifiée, le nombre de mots ajoutés, une photo ajoutée, un chapitre déplacé, une personne invitée. Ce journal peut contenir le titre d’une histoire, jamais son texte.</p>
            <p><strong>Les personnes que vous invitez :</strong> l’adresse e-mail des personnes que vous invitez à lire, à écrire ou à poser des questions dans un livre. Nous l’utilisons uniquement pour leur envoyer l’invitation et leur donner accès. Assurez-vous que ces personnes sont d’accord pour que vous nous la communiquiez.</p>
            <p><strong>Informations collectées automatiquement :</strong> les pages que vous visitez, les liens et les boutons sur lesquels vous cliquez, le temps que vous y passez, votre type d’appareil et de navigateur, votre adresse IP, le site d’où vous venez et, si vous venez d’une publicité, l’identifiant de clic fourni par la régie publicitaire (Google, Meta ou TikTok). Quand vous vous connectez, nous enregistrons la date, l’appareil et le lieu approximatif (pays, région, ville) déduit de votre adresse IP. Nous gardons aussi une trace des e-mails que nous vous envoyons et, si vous nous écrivez, de vos messages.</p>
            <h3>3. Comment nous utilisons vos informations</h3>
            <p><strong>Fourniture du service :</strong> pour créer votre compte, vous aider à écrire votre livre avec l’aide de l’intelligence artificielle, l’imprimer et le livrer, encaisser les paiements et vous envoyer les e-mails du service (liens de connexion, invitations, questions auxquelles répondre, confirmations d’achat). Nous le faisons pour exécuter le contrat qui nous lie à vous.</p>
            <p><strong>Mesure, sécurité et amélioration :</strong> pour mesurer l’audience, comprendre comment le service est utilisé, savoir d’où viennent nos ventes, trouver et corriger les erreurs, prévenir la fraude, inviter les acheteurs à laisser un avis et développer de nouvelles fonctionnalités. Nous le faisons sur la base de notre intérêt légitime à faire fonctionner et à améliorer le service.</p>
            <p><strong>Communication :</strong> nous pouvons vous écrire au sujet de nos services, promotions et mises à jour. Vous pouvez vous y opposer à tout moment en nous écrivant.</p>
            <p><strong>Obligations légales :</strong> nous conservons les documents que les règles comptables et fiscales exigent.</p>
            <p>Quand nous vous demandons votre consentement, par exemple pour utiliser votre micro ou pour connecter un assistant IA, vous pouvez le retirer à tout moment.</p>
            <h3>4. Intelligence artificielle</h3>
            <p>Life Story AI s’appuie sur l’intelligence artificielle d’autres entreprises.</p>
            <p><strong>Aide à l’écriture :</strong> pour proposer des questions, des corrections, des résumés, des titres et des chapitres, nous envoyons aux modèles d’OpenAI le texte de vos histoires, les questions et vos réponses, et les informations sur le livre (titre, sujet, langue, ainsi que le nom, le genre et l’année de naissance de la personne qui raconte). Nous ne leur envoyons pas votre adresse e-mail. Le résultat revient dans votre livre, où vous pouvez le garder, le modifier ou le supprimer. Un texte écrit par une IA peut contenir des erreurs : relisez-le.</p>
            <p><strong>Conversations avec Lisa :</strong> quand vous discutez avec Lisa, nous envoyons aux modèles d’OpenAI vos messages et ses réponses, les notes du livre, et ce dont elle a besoin pour vous répondre : les informations sur le livre, les histoires qu’elle lit, la page qui est ouverte, un résumé de l’activité récente du livre, votre nom, ainsi que le nom et le rôle des personnes qui participent au livre. Notre équipe peut lire une conversation quand c’est nécessaire pour vous aider ou pour corriger un problème. Si vous demandez à Lisa de transmettre une question à notre équipe, elle nous en envoie un court résumé.</p>
            <p><strong>Vos photos :</strong> pour que Lisa et les résumés de vos histoires sachent ce que montrent vos photos, nous envoyons aux modèles d’OpenAI les photos placées dans vos histoires et la photo de votre couverture. L’IA décrit chacune avec des mots, et nous gardons cette description avec la photo. Elle a pour consigne de ne jamais dire ni deviner qui sont les personnes. La description peut contenir des erreurs. Elle est supprimée avec la photo.</p>
            <p><strong>Dictée :</strong> quand vous dictez, votre navigateur envoie le son de votre micro directement à Deepgram, qui renvoie le texte. Nous ne recevons pas ce son et nous ne le conservons pas.</p>
            <p><strong>Photos et enregistrements envoyés à Lisa :</strong> OpenAI reçoit les photos, pour voir ce qu'elles montrent et lire leur texte, ainsi que le texte des enregistrements ; Deepgram reçoit les enregistrements. Les fichiers passent par Cloudinary, qui stocke nos fichiers. Nous supprimons un enregistrement une fois lu, au plus tard après une semaine, et une photo après une semaine. Nous gardons leur texte avec votre conversation. Une photo que Lisa met dans une histoire à votre demande est copiée dans cette histoire et reste avec votre livre.</p>
            <p><strong>Les copies que nous gardons :</strong> nous gardons une copie de chaque demande envoyée à l’IA et de sa réponse dans notre propre base de données, pour contrôler la qualité et les coûts. Nous tenons aussi un journal technique de ces demandes chez notre prestataire de statistiques, PostHog (modèle utilisé, durée, taille). Ce journal peut contenir une copie du texte envoyé à l’IA, y compris des passages de vos histoires.</p>
            <p>OpenAI et Deepgram traitent ces données selon leurs propres conditions et leurs propres engagements de confidentialité.</p>
            <h3>5. Assistants IA connectés (ChatGPT, Claude)</h3>
            <p>Lorsque cette option est disponible, vous pouvez connecter un assistant IA comme ChatGPT (OpenAI) ou Claude (Anthropic) à votre compte Life Story AI. C’est facultatif, et cela n’arrive que si vous le lancez vous-même : vous ajoutez Life Story AI dans l’assistant, vous vous connectez à votre compte et vous approuvez l’accès.</p>
            <p>Une fois connecté, l’assistant peut, quand vous le lui demandez, lire vos livres : titres, chapitres, histoires, photos avec leurs légendes et leurs descriptions et, dans vos propres livres et ceux dont vous êtes co-auteur, les notes, les paramètres, l’activité récente, les commandes d’exemplaires imprimés et les noms des participants. Si vous l’avez autorisé, il peut aussi ajouter ou modifier des chapitres, des histoires, des photos, des notes, des questions et des paramètres du livre. Ce que l’assistant lit est envoyé à l’entreprise qui l’exploite, et relève alors des conditions et de la politique de confidentialité de cette entreprise, ainsi que des réglages de votre compte chez elle, et non de la présente politique. De notre côté, nous enregistrons l’accès que vous avez approuvé et, pour chaque action de l’assistant, laquelle a été appelée, si elle a réussi et combien de temps elle a pris.</p>
            <p>Vous pouvez déconnecter un assistant à tout moment dans l’application, dans les Paramètres, rubrique « Applications IA connectées ». Il n’a alors plus accès à vos livres. Ce qu’il a déjà lu reste soumis à sa propre politique.</p>
            <h3>6. Qui reçoit vos informations</h3>
            <p>Nous ne vendons pas vos informations personnelles. Nous ne les partageons qu’aux conditions décrites dans cette politique, avec les entreprises qui nous aident à faire fonctionner le service. Chacune ne reçoit que ce dont elle a besoin :</p>
            <ul>
              <li><strong>OpenAI</strong> (aide à l’écriture et conversations avec Lisa) : le texte de vos histoires, les questions, les réponses, les informations sur le livre, vos conversations avec Lisa, les notes du livre, les photos de vos histoires et de votre couverture, ainsi que les photos que vous envoyez à Lisa.</li>
              <li><strong>Deepgram</strong> (dictée et enregistrements) : le son de votre micro, et les enregistrements que vous envoyez à Lisa.</li>
              <li><strong>OVHcloud</strong> (hébergement de l’application et de sa base de données, en France) : toutes les données de l’application.</li>
              <li><strong>Google</strong> : la connexion avec Google si vous la choisissez ; le stockage de nos sauvegardes chiffrées (Google Drive) ; les paiements dans l’application Android (Google Play), avec un identifiant technique de votre livre ; Google nous signale aussi les remboursements ; Google Tag Manager et Google Analytics sur le site et dans l’application ouverte dans un navigateur, pas dans les applications mobiles (pages visitées, appareil, adresse IP, identifiants de cookies). Quand une formule est achetée, y compris dans une application mobile, notre serveur signale la vente à Google Analytics (numéro de vente, produit, date et, s’il est connu, montant), sans votre nom ni votre adresse e-mail. Google Tag Manager peut aussi charger des balises qui mesurent les résultats de nos campagnes publicitaires.</li>
              <li><strong>Apple</strong> : la connexion avec Apple si vous la choisissez ; les paiements dans l’application iPhone (App Store), avec un identifiant technique de votre livre ; Apple nous signale aussi les remboursements.</li>
              <li><strong>GitHub</strong> (hébergement du site life-story.ai) : des données techniques de connexion, comme votre adresse IP.</li>
              <li><strong>Cloudinary</strong> (stockage des photos, des couvertures et des fichiers des livres).</li>
              <li><strong>Stripe</strong> (paiements et prévention de la fraude) : vos données de paiement, votre nom, votre adresse e-mail et des signaux sur votre appareil et votre navigation dans l’application.</li>
              <li><strong>Cloudprinter ou Lulu</strong> (impression et livraison des livres et des cadeaux envoyés par la poste) : ce qui est à imprimer, ainsi que le nom, l’adresse, l’adresse e-mail et le numéro de téléphone pour la livraison. Ils les transmettent à l’imprimeur et au transporteur.</li>
              <li><strong>Brevo</strong> (e-mails) : votre nom, votre adresse e-mail, le contenu des e-mails que nous vous envoyons, et des informations sur votre compte et votre livre qui servent à envoyer les bons e-mails. Les e-mails envoyés aux personnes que vous invitez contiennent votre nom et votre message. L’e-mail qui confirme un cadeau envoyé par la poste reprend le nom et l’adresse de livraison.</li>
              <li><strong>Twilio et WhatsApp</strong> (rappels de questions sur WhatsApp, lorsque cette option est active et que vous nous avez donné votre numéro de téléphone) : votre nom, votre numéro de téléphone et la question.</li>
              <li><strong>PostHog</strong> (statistiques d’utilisation, rapports d’erreur et journal technique des demandes à l’IA, hébergé dans l’Union européenne) : les pages visitées et les clics, l’appareil, les achats et, quand vous êtes connecté, l’identifiant de votre compte, votre nom, votre adresse e-mail et votre langue. PostHog peut aussi enregistrer le déroulement d’une visite à l’écran, pour que nous puissions la revoir et comprendre un problème ; un tel enregistrement peut montrer ce qui est affiché sur la page.</li>
              <li><strong>Sentry</strong> (rapports d’erreur) : les détails techniques de l’erreur, avec l’identifiant de votre compte et votre adresse e-mail.</li>
              <li><strong>Trustpilot</strong> (invitations à donner un avis) : le nom et l’adresse e-mail de l’acheteur, après un achat.</li>
              <li><strong>IP2Location</strong> (lieu approximatif lors de la connexion) : votre adresse IP.</li>
              <li><strong>Slack</strong> (nos notifications internes) : pour une commande de livres imprimés, le nom et l’adresse de livraison ; pour une question que Lisa transmet à notre équipe, son résumé.</li>
            </ul>
            <p>Quelques fichiers techniques de nos pages sont aussi chargés depuis d’autres hébergeurs (par exemple la bibliothèque jQuery, ou des images hébergées par Umso), qui voient alors votre adresse IP.</p>
            <p><strong>Les personnes que vous choisissez :</strong> les personnes que vous invitez dans un livre peuvent le lire ou y contribuer, selon le rôle que vous leur donnez.</p>
            <p><strong>Pour des raisons légales :</strong> si la loi l’exige ou si nous pensons de bonne foi que cela est nécessaire pour protéger nos droits ou ceux d’autrui.</p>
            <h3>7. Transferts de données internationaux</h3>
            <p>Notre application et sa base de données sont hébergées en France. Plusieurs des entreprises citées ci-dessus, comme OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub et Lulu, sont établies aux États-Unis ou y traitent des données, ou en traitent dans d’autres pays hors de l’Union européenne. Vos données peuvent donc quitter l’Union européenne. Ces entreprises agissent selon leurs propres conditions et leurs propres engagements de protection des données ; un transfert hors de l’Union européenne doit être encadré par les garanties prévues par le RGPD, comme une décision d’adéquation ou des clauses contractuelles types. Vous pouvez nous écrire pour en savoir plus.</p>
            <h3>8. Cookies et technologies similaires</h3>
            <p><strong>Nécessaires au service :</strong> un cookie vous garde connecté à l’application. Votre navigateur conserve aussi quelques préférences (par exemple le fait que vous avez déjà vu une introduction) et, sur le site, la provenance de votre visite pendant la durée de cette visite, pour que nous sachions d’où vient une vente.</p>
            <p><strong>Mesure et autres services :</strong> PostHog dépose un cookie, commun au site et à l’application, pour reconnaître votre navigateur d’une page à l’autre. Google Tag Manager et les outils qu’il charge, comme Google Analytics, peuvent déposer leurs propres cookies. Stripe utilise des cookies pour prévenir la fraude.</p>
            <p>Vous pouvez bloquer ou supprimer les cookies dans les réglages de votre navigateur. Sans le cookie de connexion, vous ne pouvez pas utiliser l’application.</p>
            <h3>9. Conservation des données</h3>
            <p>Nous conservons votre compte et vos livres tant que votre compte est ouvert. Nous ne supprimons pas automatiquement les comptes inactifs. Nous gardons aussi les versions précédentes de vos histoires, afin de pouvoir rétablir un texte. Vos conversations avec Lisa, les notes et le journal d’activité sont conservés de la même façon, tant que le compte et le livre existent.</p>
            <p>Vous pouvez supprimer votre compte à tout moment, avec le bouton « Supprimer mon compte » là où l’application le propose, ou en nous écrivant. La suppression ferme le compte immédiatement : plus personne ne peut s’y connecter ni ouvrir ses livres. Pendant 30 jours, nous pouvons vous le rendre sur demande. Après 30 jours, votre profil et vos livres sont définitivement supprimés, ainsi que vos conversations avec Lisa, les notes de vos livres et leurs journaux d’activité.</p>
            <p>Deux éléments sont conservés ensuite : les justificatifs des commandes payées, aussi longtemps que les règles comptables l’exigent, et les textes, photos ou notes que vous avez ajoutés à un livre appartenant à quelqu’un d’autre, qui restent dans ce livre avec la trace de ce qui y a été fait. Les données supprimées disparaissent ensuite de nos sauvegardes chiffrées à mesure que celles-ci expirent, ce qui prend jusqu’à deux mois environ.</p>
            <p>Les traces techniques liées à votre compte (connexions, e-mails envoyés, demandes à l’IA) sont conservées aussi longtemps que le compte. Nous conservons les traces des commandes payées aussi longtemps que les règles comptables l’exigent. Les entreprises citées ci-dessus conservent les données qu’elles reçoivent pendant les durées prévues par leurs propres politiques.</p>
            <p>Nous effaçons le nom, l’adresse de livraison et le numéro de téléphone d’un cadeau envoyé par la poste 90 jours après son expédition, et au bout d’environ 30 jours si la commande n’est pas payée ou si elle est annulée. Pour les commandes payées, nous ne gardons que la ville et le pays.</p>
            <h3>10. Sécurité des données</h3>
            <p>Nous mettons en œuvre des mesures de sécurité pour protéger vos informations personnelles contre l’accès non autorisé, l’altération ou la destruction : connexions chiffrées, mots de passe hachés, accès restreint aux données et sauvegardes chiffrées. Aucun système n’est parfaitement sûr ; si un incident touche vos données, nous vous en informerons comme la loi l’exige.</p>
            <h3>11. Vos droits</h3>
            <p>Vous pouvez consulter et modifier vos informations personnelles dans les paramètres de votre compte. Vous avez aussi le droit de nous demander une copie de vos données, de les faire rectifier ou effacer, d’en limiter l’utilisation ou de vous y opposer, de les recevoir dans un format réutilisable et de retirer un consentement que vous avez donné.</p>
            <p>Pour exercer ces droits, écrivez-nous à l’adresse ci-dessous, si possible depuis l’adresse e-mail de votre compte. Nous répondons dans un délai d’un mois. Si vous estimez que nous ne respectons pas vos droits, vous pouvez adresser une réclamation à la CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>) ou à l’autorité de protection des données de votre pays.</p>
            <h3>12. Modifications de cette politique</h3>
            <p>Nous pouvons mettre à jour cette Politique de Confidentialité de temps à autre. Nous vous informerons de tout changement en publiant la nouvelle version sur cette page, avec sa date.</p>
            <h3>13. Contact</h3>
            <p>Pour toute question relative à cette Politique de Confidentialité ou à vos données, vous pouvez écrire à Florian Noirbent à <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>, ou par courrier à l’adresse indiquée en haut de cette page.</p>
          `,
        },
      ],
    },
    'mentions-legales': {
      kind: 'rich',
      locale: 'fr',
      path: '/fr/mentions-legales',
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
            <p>Application et ses données : OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, France<br>Site Web : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis</p>
            <h3>Autres</h3>
            <p><a href="/fr/terms-of-service/">Conditions d’utilisation du site</a><br><a href="/fr/privacy-policy/">Politique de confidentialité</a></p>
          `,
        },
      ],
    },
  },
};

/** The pages of a language written in pages.<locale>.ts. */
function translatedStaticPages(locale: TranslatedLocale): Record<StaticPageKey, StaticPageContent> {
  const pages = translatedPages[locale];
  const base = (page: StaticPageKey) => ({ locale, path: `/${locale}/${page}` });
  const { members, ...team } = pages.team;
  const { subtitle, html, ...vision } = pages.vision;
  const { html: termsHtml, ...terms } = pages.terms;
  const { html: privacyHtml, ...privacy } = pages.privacy;
  const { html: legalHtml, ...legal } = pages.legalNotice;
  const texts = [members.florian, members.chaib, members.lisa, members.noemie];

  return {
    team: {
      ...team,
      ...base('team'),
      kind: 'team',
      members: teamMembers.en.map((member, index) => ({ ...member, ...texts[index] })),
      sections: [{ title: vision.title, subtitle, html }],
    },
    vision: { ...vision, ...base('vision'), kind: 'rich', sections: [{ html }] },
    'terms-of-service': { ...terms, ...base('terms-of-service'), kind: 'rich', sections: [{ html: termsHtml }] },
    'privacy-policy': { ...privacy, ...base('privacy-policy'), kind: 'rich', sections: [{ html: privacyHtml }] },
    'mentions-legales': { ...legal, ...base('mentions-legales'), kind: 'rich', sections: [{ html: legalHtml }] },
  };
}

export function getStaticPageContent(locale: Locale, page: StaticPageKey): StaticPageContent {
  const pages = locale === 'en' || locale === 'fr' ? staticPages[locale] : translatedStaticPages(locale);
  const content = pages[page];
  if (!content) {
    throw new Error(`Static page content is not configured for "${page}" in ${locale}.`);
  }

  return { ...content, languagePaths: pathsInEveryLanguage(`/${page}`) };
}
