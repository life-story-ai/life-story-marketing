import type { LandingPageContent } from './types';
import { giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'en');
const startHref = registrationHref({ locale: 'en', product: 'standard' });
const giftHref = registrationHref({ locale: 'en', product: 'standard', gift: true });

export const enContent: LandingPageContent = {
  locale: 'en',
  meta: {
    title: 'Life Story AI – AI Biographer & Printed Life Story Book',
    description:
      'Write a life story with an AI biographer: answer one question a week by voice or text, and get a printed book with your photos. A gift for parents.',
  },
  nav: {
    links: [
      { label: 'Gift', href: '/gift' },
      { label: 'Examples', href: '#examples' },
      { label: 'Features', href: '#feature' },
      { label: 'Pricing', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Sign in', href: 'https://app.life-story.ai/sign_in' }],
    buyCta: { label: `Start my book – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Write a life story with an AI biographer, <span class='highlight'>and hold it as a printed book</span>",
    description:
      "Answer one question a week, by voice or text. Lisa, our AI biographer, turns the answers into chapters, and you receive a printed book with your photos. Write your own story or a parent's.",
    cta: { label: `Start my book – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Give it as a gift', href: giftHref },
    info: 'Start writing right after checkout · 30-day money-back guarantee',
    image: 'heroFamilyBook',
    alt: 'Life Story AI keepsake book',
  },
  trustpilot: {
    summary: `Rated ${productFacts.trustpilot.rating} out of 5 on Trustpilot`,
    reviews: `${productFacts.trustpilot.reviewCount} reviews`,
  },
  testimonials: {
    title: 'What our customers say about us',
    description: 'Visit our Trustpilot page to read more reviews.',
    items: [
      {
        rating: '5 / 5',
        quote:
          "I tried Life Story with my parent and it's fantastic. It's incredibly simple. I definitely recommend Lisa if you want to capture your family stories in a fun and easy way.",
        author: "Read Octave's review",
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          "Using Life Story was a delightful experience that brought our family closer through grandpa's precious memories. I highly recommend it to any family that wants to preserve its story in such a special way.",
        author: "Read Julia's review",
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          'I gave Life Story to my mother for her birthday so we could preserve a trace of our family in Italy and France, and so that my little Leo can remember his family and all those small anecdotes too. She loved the gift.',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'How it works',
    steps: [
      {
        title: 'Start it or give it',
        description:
          'Start your own book, or give it: a printable gift card with your message arrives by email right after checkout. You can also have a card or a welcome book sent by post.',
      },
      {
        title: 'Answer one question a week',
        description:
          'By voice or text, in more than 100 languages and variants. Lisa asks follow-up questions and turns the answers into chapters you can edit.',
      },
      {
        title: 'Hold the printed book',
        description:
          'Add photos and choose the cover. When the story is ready, the book included in the Printed book and Family plans ships free worldwide.',
      },
    ],
  },
  roles: {
    titleHtml: "Write the story <span class='highlight'>together</span>",
    description:
      'Invite your loved ones to take part in the book with different roles: write together, or ask the questions you have always wanted to ask.',
    items: [
      {
        title: 'Main author',
        description:
          'Tells the story and can invite other people to participate. This can also be the person who gifted the life story experience and adds the gift recipient as a co-writer.',
        image: 'roleMainAuthor',
        alt: 'Main author illustration',
      },
      {
        title: 'Co-writer(s)',
        description:
          'One or more people who help the main author write. They can add or edit stories and have the same access level as the main author.',
        image: 'roleCoauthor',
        alt: 'Co-writer illustration',
      },
      {
        title: 'Interviewer(s)',
        description:
          'They can ask questions to the book author, who can then answer by creating a story. Example: "Why did you move to France after your studies?" They do not have access to the stories themselves.',
        image: 'roleInterviewer',
        alt: 'Interviewer illustration',
      },
      {
        title: 'Reader(s)',
        description:
          'They read the stories as they are written and can suggest questions, but cannot change anything. When you give Life Story, you become a reader of the book as soon as the gift is activated.',
        image: 'roleSubscriber',
        alt: 'Family of readers illustration',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Let Lisa guide you, your <span class='highlight'>personal biographer</span>",
    description: 'Lisa is our artificial intelligence. She asks the questions, listens to the answers and helps with the book, by voice or in writing.',
    items: [
      {
        icon: 'clipboard',
        title: 'Just answer the questions',
        description:
          'For example: "Where did you grow up?", "How many brothers and sisters did you have?", "What was your childhood home like?", "What did your parents do?"',
      },
      {
        icon: 'profile',
        title: 'Personalized questions',
        description:
          "Lisa asks relevant questions based on your parent's previous answers. For example: \"As an only child, how did you entertain yourself?\"",
      },
      {
        icon: 'list',
        title: 'Choose the questions or add your own',
        description:
          'Your parent can always choose from several questions. They can answer some and skip others. You can also create your own questions with no limit.',
      },
      {
        icon: 'spark',
        title: 'Talk with her as you would with a person',
        description:
          'Lisa knows your book. Ask her what to tell next, ask her to read a story again or to move a chapter. She shows you what she would change, and you decide.',
      },
      {
        icon: 'edit',
        title: 'Old letters and recordings count too',
        description:
          'Send Lisa a photo of a handwritten page, or a recording. She turns it into text, you check it, and it becomes a story in the book once you say yes.',
      },
      {
        icon: 'collaboration',
        title: 'Interviewer mode or full autonomy',
        description:
          'You can sit with your parent and handle the app for them, or show them once how it works and let them continue independently afterward.',
      },
    ],
    checks: ['Personalized questions', 'Fast and easy answers', 'No writing skills needed'],
    image: 'lisa-en',
    alt: 'A conversation with Lisa: the author asks what to tell next, and Lisa suggests a story',
  },
  bookTypes: {
    title: 'Create a book as unique as your story',
    description: 'Here are examples of books you can create on your own or together with others:',
    items: [
      {
        title: 'Life Story',
        description:
          'Tell your story in a book, in your own way and at your own pace. You can organize it chronologically, by theme, or in a completely free form.',
        image: 'bookLifeStory',
        alt: 'Life story book example',
      },
      {
        title: 'Family History',
        description:
          'Tell your family story alone or together in a beautiful book. Add photos and let everyone order their own copy.',
        image: 'bookFamilyHistory',
        alt: 'Family history book example',
      },
      {
        title: 'Birth Book',
        description:
          "Capture your child's birth or early years in a beautiful book while the memories are still fresh. Add unlimited photos.",
        image: 'bookBirthBook',
        alt: 'Birth book example',
      },
      {
        title: 'Free Narrative',
        description:
          'Tell the story of your relationship, a loved one, or preserve your personal reflections, professional journey, and anything else that matters.',
        image: 'bookFreeNarrative',
        alt: 'Free narrative book example',
      },
      {
        title: 'Travel Journal',
        description:
          'Turn a meaningful trip into a book. Invite loved ones to help write during or after the journey and add unlimited photos.',
        image: 'bookTravelBook',
        alt: 'Travel journal book example',
      },
      {
        title: 'Gift Card',
        description:
          'Give Life Story AI to someone you love and let them decide what they want to tell. An original gift for parents, grandparents, and close family.',
        image: 'bookGiftCard',
        alt: 'Life Story AI gift card',
      },
    ],
  },
  weeklyFlow: {
    title: 'It has never been easier to tell your story in a book',
    description: 'Lisa takes care of everything',
    items: [
      {
        title: 'One question from Lisa every week by email',
        description:
          'Lisa sends a new question every week by email. All you have to do is answer it. If you want, you can answer more questions.',
        image: 'weeklyQuestion-en',
        alt: 'Weekly question example',
      },
      {
        titleHtml: "No typing required, <span class='highlight'>just speak</span>",
        title: 'No typing required, just speak',
        description:
          'No need to type anything. You speak, and your words appear on the page. Dictation listens for the language of your book: there are more than 100 languages and variants to choose from.',
        video: 'voiceDemo-en',
        alt: 'Voice response demo',
      },
      {
        title: 'A text that reads well, in your own voice',
        description:
          'Lisa can correct or rewrite a paragraph, in the style you choose. Her version appears under yours, and yours is only replaced if you say so.',
        image: 'rewrite-en',
        alt: 'A paragraph as it was dictated, and the version Lisa suggests under it',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Customize and share your book</span>",
    description: 'Add the finishing touch before receiving the printed copy.',
    items: [
      {
        icon: 'cover',
        title: 'Customize the cover',
        description: 'Choose one of eight covers, add your photo and your title, and turn the book around on the screen.',
      },
      {
        icon: 'photo',
        title: 'Put photos inside the stories',
        description: 'Add as many photos as you like, between the paragraphs where they belong. Old, dark or crooked photos can be repaired in the app.',
      },
      {
        icon: 'edit',
        title: 'Edit, delete, or add content',
        description: 'You can edit or remove any text. You can also add your own questions or stories to the book.',
      },
      {
        icon: 'share',
        title: 'Share your book with friends and family',
        description:
          'Generate custom links so your family and friends can order their own copies directly. They receive the books at their door while you track orders from your dashboard.',
      },
    ],
    image: 'cover-en',
    alt: 'Three printed books with different covers',
  },
  pricing: {
    title: 'The most beautiful legacy you will leave behind',
    description: 'Transform your memories into an unforgettable book. No writing experience required.',
    featuredBadge: 'Most popular',
    plans: [
      {
        name: 'DIGITAL',
        description: 'Secure your memories digitally. Print later.',
        price: planPrice('starter', 'en'),
        cta: { label: 'Choose Digital', href: registrationHref({ locale: 'en', product: 'digital' }) },
      },
      {
        name: 'PRINTED BOOK',
        description: 'Turn your memories into a beautiful printed book.',
        price: authorPrice,
        featured: true,
        cta: { label: 'Choose Printed book', href: startHref, primary: true },
      },
      {
        name: 'FAMILY',
        description: `The ultimate family project. Invite everyone to contribute for ${plans.family.access.en}.`,
        price: planPrice('family', 'en'),
        cta: { label: 'Choose Family', href: registrationHref({ locale: 'en', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Printed book',
        tooltipApplies: [false, true, true],
        tooltip: `Up to ${productFacts.printedBookMaxColorPages} color pages`,
        values: [
          '❌ No printed book',
          `<strong>✅ ${plans.author.includedBooks} color book included</strong>`,
          `<strong>📚 ${plans.family.includedBooks} color books included</strong>`,
        ],
      },
      {
        label: 'Photos',
        tooltip: 'Photos and illustrations in color',
        values: ['♾️ Unlimited photos', '♾️ Unlimited photos', '♾️ Unlimited photos'],
      },
      {
        label: 'Shipping',
        tooltipApplies: [false, true, true],
        tooltip: 'Shipping for the books included in the offer',
        values: ['—', '✈️ Free worldwide shipping', '✈️ Free worldwide shipping'],
      },
      {
        label: 'Participants',
        tooltip: 'The number of people who write in the book, you included. You can invite as many interviewers and readers as you like',
        values: [
          `Solo, ${plans.starter.contributors} author`,
          '👥 <strong>Duo (you + 1 guest)</strong>',
          `<strong>👨‍👩‍👧‍👦 Family (up to ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'AI biographer',
        tooltip: 'Dictation, personalized questions, conversation with Lisa, writing help, and more',
        values: ['Included', 'Included, <strong>double daily AI limit</strong>', 'Included, <strong>double daily AI limit</strong>'],
      },
      {
        label: 'Access duration',
        tooltip: 'Starts when the activation code is used, not on the day of purchase',
        values: [plans.starter.access.en, plans.author.access.en, plans.family.access.en],
      },
      {
        label: 'Additional book',
        values: [
          `$${plans.starter.extraBookUsd} / book`,
          `$${plans.author.extraBookUsd} / book`,
          `<strong>$${plans.family.extraBookUsd} / book</strong> 🔥`,
        ],
      },
      {
        label: 'Digital export',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 ${productFacts.refundDays}-day money-back guarantee`,
    description:
      `If you or your parent are not satisfied, or if the gift is never used, you can request a full refund of your plan within ${productFacts.refundDays} days of purchase, as long as no book has been printed yet.`,
  },
  examples: {
    title: 'Sample books',
    description: 'This is what you will receive at the end.',
    items: [
      { image: 'exampleGift', alt: 'Gift book example' },
      { image: 'exampleAutobiography', alt: 'Printed autobiography example' },
      { image: 'exampleFamilyStory', alt: 'Printed family story example' },
    ],
  },
  privacy: {
    title: 'We respect your privacy',
    descriptionHtml: 'Your data is protected and never sold. The companies that help us run the service are listed in our <a href="/privacy-policy/">privacy policy</a>.',
  },
  finalCta: {
    title: 'Preserve the stories that matter now',
    description: 'An original and deeply personal gift for a parent, a grandmother, or yourself.',
    cta: { label: `Start my book – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Give it as a gift', href: giftHref },
    info: `${plans.author.access.en} of app access, first printed copy included.`,
  },
  faq: {
    title: 'FAQ',
    items: [
      {
        id: 'what-is',
        question: 'What is Life Story AI?',
        answer:
          'Life Story AI is an app that uses artificial intelligence to help you write your autobiography or the biography of a parent.',
      },
      {
        id: 'what-am-i-buying',
        question: 'What exactly am I buying?',
        answer:
          `The final product is a real book of up to ${productFacts.printedBookMaxColorPages} pages, printed and shipped to you. You can choose the style, customize the cover, and edit or remove chapters as you wish. On the Digital plan, you buy the digital version only.`,
      },
      {
        id: 'lisa',
        question: 'Who is Lisa?',
        answer:
          'Lisa is the artificial intelligence that acts as your personal biographer. You can talk with her by voice or in writing. She asks questions, suggests what to tell next, helps with the text and organizes the chapters, and you always have the last word.',
      },
      {
        id: 'for-someone-else',
        question: 'Can I write a biography for someone else, like my mother or grandmother?',
        answer: 'Yes. In that case, you become the interviewer and use the app in the presence of your parent.',
      },
      {
        id: 'participants',
        question: 'How many people can participate in writing a book?',
        answer: 'It depends on your plan: solo on Digital, duo on Printed book, and up to 10 participants on Family. Everyone who writes counts, the owner included. Interviewers and readers do not count.',
      },
      {
        id: 'languages',
        question: 'Which languages can I use?',
        answer:
          'The app is available in English, French, Spanish, German, Italian, Portuguese and Simplified Chinese. The book itself can be written and dictated in more than 100 languages and variants.',
      },
      {
        id: 'several-books',
        question: 'Can I have several books?',
        answer:
          'Yes. All your books, and the books your family shares with you, are in the same account. Each book has its own plan, and anyone who takes part in a paid book gets 30% off the next one. Sign in and press Start a new book: the reduced prices are shown there.',
      },
      {
        id: 'time-to-write',
        question: 'How long does it take to write a complete book?',
        answer:
          'In general, it takes between 10 and 20 hours of recording to write the book. That usually means roughly 3 to 6 afternoons.',
      },
      {
        id: 'gift',
        question: 'Can I gift Life Story to someone?',
        answer:
          `Yes. Right after checkout you receive by email a printable gift card with the recipient's name and your message, and the activation code they will need to start. You can also add a printed card (+ ${giftByPostPrice('card', 'en')}) or a welcome book (+ ${giftByPostPrice('book', 'en')}), sent by post with delivery included.`,
      },
      {
        id: 'gift-day',
        question: 'What does the recipient get on the day of the gift, for example on Christmas Day?',
        answer:
          "The printable gift card with their name and your message, and their activation code. Both reach your inbox right after checkout, so there is no delivery to wait for: print the card or forward it by email. If you add a printed card or a welcome book, it goes by post to the address you choose: allow 1 to 2 weeks for the card and 2 to 3 weeks for the book, longer in distant countries. When they are ready, they create an account at app.life-story.ai, enter the code and start answering Lisa's questions. The printed book comes later, once their story is written.",
      },
      {
        id: 'gift-follow',
        question: 'Can I follow the progress of the book I gave?',
        answer:
          'Yes. When the recipient activates the gift, you receive an email with a link to their book. You can read the stories as they are written and suggest questions, but you cannot change anything. The recipient is told about this before activating the gift, and can remove your access at any time.',
      },
      {
        id: 'devices',
        question: 'Does the recipient need a smartphone or an email address?',
        answer:
          "No smartphone is needed: Life Story works in the web browser of a computer, tablet or phone, and answers can be typed or spoken. An email address is needed to create the account, and Lisa's weekly question arrives by email. If your parent has no email address, you can create the account yourself and use the app with them as the interviewer.",
      },
      {
        id: 'access-start',
        question: 'When does the access period start?',
        answer:
          `When the activation code is used, not on the day of purchase. A gift bought in December and activated in January gives access from January: ${plans.author.access.en} on the Printed book plan, ${plans.starter.access.en} on Digital and ${plans.family.access.en} on Family.`,
      },
      {
        id: 'print-time',
        question: 'How long do printing and delivery take?',
        answer:
          'About 2 weeks from the moment the book is ordered, and about 3 weeks in December. The book is printed once the story is written and you order it from the app.',
      },
      {
        id: 'extra-books',
        question: 'Can I order additional books?',
        answer: 'Yes. If you are happy with the first copy, you can order more at the price associated with your plan.',
      },
      {
        id: 'own-texts',
        question: 'Can I write my own texts or stories?',
        answer: "Yes. Lisa's guidance and questions are optional, so you can tell the story you want to tell.",
      },
      {
        id: 'old-letters',
        question: 'I already have letters, a diary or recordings. Can I use them?',
        answer:
          'Yes. Send Lisa photos of the pages, handwritten or typed, or your sound files. She turns them into text and asks how you want it: one story or several, your words as they are or corrected. Handwriting is hard to read and a few mistakes can remain, so read the text first. Nothing is added to the book before you say yes.',
      },
      { id: 'question-limit', question: 'Is there a limit to the number of questions?', answer: 'No. You can answer as many questions as you like.' },
      {
        id: 'page-limit',
        question: 'Is there a page limit for the book?',
        answer: `Yes. The printed book is limited to a maximum of ${productFacts.printedBookMaxColorPages} pages.`,
      },
      { id: 'questions-per-week', question: 'Can I answer more than one question per week?', answer: 'Yes. You can answer as many questions per week as you want.' },
      { id: 'photo-limit', question: 'Is there a limit to the number of photos?', answer: `No. A story can hold as many photos as you like, as long as the book stays within ${productFacts.printedBookMaxColorPages} pages.` },
      { id: 'photo-color', question: 'Will the photos be printed in color?', answer: 'Yes.' },
      { id: 'support', question: 'Do you offer customer support?', answer: 'Yes. If you run into an issue, you can contact us by email or, once you are signed in, from the Help page of the app.' },
      {
        id: 'refund',
        question: 'What is your return policy?',
        answer:
          `If you are not satisfied with your purchase, simply submit a refund request within ${productFacts.refundDays} days of purchase. You will receive a full refund. We cannot refund books that have already been printed, or gifts sent by post once they have been shipped. For gifts, only the purchaser can request the refund.`,
      },
      { id: 'format', question: 'What is the format of the printed book?', answer: 'The printed book is 5.8 × 8.3 inches (A5, 14.8 × 21 cm).' },
      { id: 'delivery', question: 'Where do you deliver?', answer: 'We deliver printed life story books worldwide. Gifts sent by post go to fewer countries: the purchase page tells you.' },
      {
        id: 'print-location',
        question: 'Where are the books printed?',
        answer:
          'Through our printing partner network, books are printed and shipped from North America, Europe, Australia, or India depending on where you live.',
      },
      { id: 'digital', question: 'Can I get a digital version of my book?', answer: 'Yes. You can export a PDF, ePub, or text version of your book at any time.' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Made in France'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Gift card', href: giftHref },
          { label: 'Features', href: '#feature' },
          { label: 'Pricing', href: '#new-pricing' },
          { label: 'Privacy', href: '/privacy-policy' },
          { label: 'Terms of service', href: '/terms-of-service' },
          { label: 'Legal notice', href: '/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'FAQ', href: '#faq' },
          { label: 'About us', href: '/team' },
          { label: 'Vision', href: '/vision' },
          { label: 'Blog', href: '/blog' },
        ],
      },
      {
        title: 'See also',
        links: [
          { label: 'Gift a biography', href: '/gift' },
          { label: 'Autobiography', href: '/autobiography' },
          { label: 'Mother biography', href: '/mother-biography' },
          { label: 'Grandmother biography', href: '/grandmother-biography' },
          { label: 'Impact', href: '/impact' },
        ],
      },
      {
        links: [
          { label: 'Storyworth vs. Life Story AI', href: '/blog/storyworth' },
          { label: 'How to Write an Autobiography', href: '/blog/how-to-write-an-autobiography' },
          { label: '120 Questions to Ask Your Parents', href: '/blog/questions-to-ask-your-parents-and-grandparents' },
          { label: 'Best Life Story Apps', href: '/blog/best-life-story-apps' },
          { label: 'AI Biography Generator', href: '/blog/ai-biography-generator' },
          { label: 'Life Story Book Template', href: '/blog/life-story-book' },
          { label: 'AI Book Gifts Compared', href: '/blog/ai-book-gift' },
        ],
      },
    ],
  },
};
