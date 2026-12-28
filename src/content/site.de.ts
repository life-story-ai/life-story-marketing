import type { LandingPageContent } from './types';
import { extraBookPrice, giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'de');
const startHref = registrationHref({ locale: 'de', product: 'standard' });
const giftHref = registrationHref({ locale: 'de', product: 'standard', gift: true });

export const deContent: LandingPageContent = {
  locale: 'de',
  meta: {
    title: 'Biografie schreiben & als Buch drucken – Life Story AI',
    description:
      'Biografie schreiben mit einer KI-Biografin: jede Woche eine Frage, am Ende ein gedrucktes Buch mit Ihren Fotos. Auch als Geschenk für Eltern & Großeltern.',
  },
  nav: {
    links: [
      { label: 'Verschenken', href: '/de/biografie-verschenken' },
      { label: 'Beispiele', href: '#examples' },
      { label: 'Funktionen', href: '#feature' },
      { label: 'Preise', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Anmelden', href: 'https://app.life-story.ai/sign_in?locale=de' }],
    buyCta: { label: `Mein Buch beginnen – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Mit einer KI-Biografin ein Leben erzählen <span class='highlight'>und als gedrucktes Buch in den Händen halten</span>",
    description:
      'Beantworten Sie eine Frage pro Woche, mündlich oder schriftlich. Lisa, unsere KI-Biografin, macht aus den Antworten Kapitel, und Sie erhalten ein gedrucktes Buch mit Ihren Fotos. Für Ihre eigene Geschichte oder die Ihrer Eltern.',
    cta: { label: `Mein Buch beginnen – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Als Geschenk', href: giftHref },
    info: 'Gleich nach dem Kauf losschreiben · 30 Tage Geld-zurück-Garantie',
    image: 'heroFamilyBook',
    alt: 'Erinnerungsbuch von Life Story AI',
  },
  trustpilot: {
    summary: `Auf Trustpilot mit ${productFacts.trustpilot.rating.replace('.', ',')} von 5 bewertet`,
    reviews: `${productFacts.trustpilot.reviewCount} Bewertungen`,
  },
  testimonials: {
    title: 'Erfahrungen mit Life Story',
    description: 'Weitere Bewertungen finden Sie auf unserer Trustpilot-Seite.',
    items: [
      {
        rating: '5 / 5',
        quote:
          'Ich habe Life Story mit einem Elternteil ausprobiert, und es ist fantastisch. Es ist unglaublich einfach. Ich kann Lisa wirklich empfehlen, wenn Sie Ihre Familiengeschichten mit Freude und ganz leicht festhalten möchten.',
        author: 'Bewertung von Octave lesen',
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          'Life Story war ein wunderbares Erlebnis, und Opas kostbare Erinnerungen haben unsere Familie einander nähergebracht. Ich empfehle es jeder Familie, die ihre Geschichte auf eine so besondere Weise bewahren möchte.',
        author: 'Bewertung von Julia lesen',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          'Ich habe Life Story meiner Mutter zum Geburtstag geschenkt, damit etwas von unserer Familie in Italien und Frankreich bleibt und damit auch mein kleiner Leo sich an seine Familie und all die kleinen Anekdoten erinnern kann. Sie hat sich sehr über das Geschenk gefreut.',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'So funktioniert es',
    steps: [
      {
        title: 'Für Sie oder als Geschenk',
        description:
          'Beginnen Sie Ihr eigenes Buch, oder verschenken Sie es: Eine Geschenkkarte zum Ausdrucken mit Ihrer Nachricht kommt gleich nach dem Kauf per E-Mail. Auf Wunsch schicken wir auch eine Karte oder ein Willkommensbuch per Post.',
      },
      {
        title: 'Eine Frage pro Woche',
        description:
          'Mündlich oder schriftlich, in mehr als 100 Sprachen und Varianten. Lisa fragt nach und macht aus den Antworten Kapitel, die Sie bearbeiten können.',
      },
      {
        title: 'Das gedruckte Buch',
        description:
          'Fügen Sie Fotos hinzu und wählen Sie den Umschlag. Wenn die Geschichte fertig ist, liefern wir das Buch, das in den Paketen „Gedrucktes Buch“ und „Familie“ enthalten ist, weltweit kostenlos.',
      },
    ],
  },
  roles: {
    titleHtml: "Schreiben Sie die Geschichte <span class='highlight'>gemeinsam</span>",
    description:
      'Laden Sie Ihre Angehörigen ein, mit verschiedenen Rollen am Buch mitzuwirken: Schreiben Sie zusammen, oder stellen Sie die Fragen, die Sie schon immer stellen wollten.',
    items: [
      {
        title: 'Buchleitung',
        description:
          'Erzählt die Geschichte und kann andere Personen zum Mitmachen einladen. Das kann auch die Person sein, die Life Story verschenkt hat und die beschenkte Person zum Mitschreiben hinzufügt.',
        image: 'roleMainAuthor',
        alt: 'Illustration zur Rolle Buchleitung',
      },
      {
        title: 'Mitschreiben',
        description:
          'Eine oder mehrere Personen, die beim Schreiben helfen. Sie können Geschichten hinzufügen oder bearbeiten und haben denselben Zugang wie die Buchleitung.',
        image: 'roleCoauthor',
        alt: 'Illustration zur Rolle Mitschreiben',
      },
      {
        title: 'Fragen stellen',
        description:
          'Diese Personen stellen Fragen, und die Antwort wird zu einer Geschichte im Buch. Zum Beispiel: „Warum sind Sie nach dem Studium nach Frankreich gezogen?“ Die Geschichten selbst können sie nicht sehen.',
        image: 'roleInterviewer',
        alt: 'Illustration zur Rolle Fragen stellen',
      },
      {
        title: 'Mitlesen',
        description:
          'Diese Personen lesen die Geschichten beim Entstehen und können Fragen vorschlagen, aber nichts ändern. Wenn Sie Life Story verschenken, können Sie mitlesen, sobald das Geschenk eingelöst ist.',
        image: 'roleSubscriber',
        alt: 'Illustration einer Familie, die mitliest',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Lassen Sie sich von Lisa begleiten, Ihrer <span class='highlight'>persönlichen Biografin</span>",
    description: 'Lisa ist unsere künstliche Intelligenz. Sie stellt die Fragen, hört sich die Antworten an und hilft beim Buch, mündlich oder schriftlich.',
    items: [
      {
        icon: 'clipboard',
        title: 'Einfach Fragen beantworten',
        description:
          'Zum Beispiel: „Wo sind Sie aufgewachsen?“, „Wie viele Geschwister hatten Sie?“, „Wie sah Ihr Elternhaus aus?“, „Was haben Ihre Eltern beruflich gemacht?“',
      },
      {
        icon: 'profile',
        title: 'Persönliche Fragen',
        description:
          'Lisa stellt passende Fragen, die an frühere Antworten anknüpfen. Zum Beispiel: „Womit haben Sie sich als Einzelkind die Zeit vertrieben?“',
      },
      {
        icon: 'list',
        title: 'Fragen auswählen oder selbst stellen',
        description:
          'Ihre Mutter oder Ihr Vater hat immer mehrere Fragen zur Auswahl, kann einige beantworten und andere überspringen. Sie können auch beliebig viele eigene Fragen stellen.',
      },
      {
        icon: 'spark',
        title: 'Sprechen Sie mit ihr wie mit einem Menschen',
        description:
          'Lisa kennt Ihr Buch. Fragen Sie sie, was Sie als Nächstes erzählen könnten, oder bitten Sie sie, eine Geschichte noch einmal zu lesen oder ein Kapitel zu verschieben. Sie zeigt Ihnen, was sie ändern würde, und Sie entscheiden.',
      },
      {
        icon: 'edit',
        title: 'Auch alte Briefe und Aufnahmen zählen',
        description:
          'Senden Sie Lisa das Foto einer handgeschriebenen Seite oder eine Aufnahme. Sie macht Text daraus, Sie prüfen ihn, und nach Ihrem Ja wird er zu einer Geschichte im Buch.',
      },
      {
        icon: 'collaboration',
        title: 'Gemeinsam oder ganz selbstständig',
        description:
          'Setzen Sie sich mit Ihrer Mutter oder Ihrem Vater zusammen und bedienen Sie die App. Oder zeigen Sie einmal, wie es geht, und alles Weitere klappt dann ohne Sie.',
      },
    ],
    checks: ['Persönliche Fragen', 'Schnell und einfach antworten', 'Kein Schreibtalent nötig'],
    image: 'lisa-de',
    alt: 'Ein Gespräch mit Lisa: Auf die Frage, was als Nächstes erzählt werden kann, schlägt sie eine Geschichte vor',
  },
  bookTypes: {
    title: 'Ein Buch, so einzigartig wie Ihre Geschichte',
    description: 'Diese Bücher können Sie zum Beispiel allein oder gemeinsam mit anderen gestalten:',
    items: [
      {
        title: 'Lebensgeschichte',
        description:
          'Erzählen Sie Ihre Geschichte in einem Buch, auf Ihre Art und in Ihrem Tempo: der Reihe nach, nach Themen geordnet oder ganz frei.',
        image: 'bookLifeStory',
        alt: 'Beispiel für ein Buch mit einer Lebensgeschichte',
      },
      {
        title: 'Familiengeschichte',
        description:
          'Erzählen Sie allein oder gemeinsam die Geschichte Ihrer Familie in einem schönen Buch. Fügen Sie Fotos hinzu, und alle können ihr eigenes Exemplar bestellen.',
        image: 'bookFamilyHistory',
        alt: 'Beispiel für ein Buch mit einer Familiengeschichte',
      },
      {
        title: 'Buch zur Geburt',
        description:
          'Halten Sie die Geburt oder die ersten Jahre Ihres Kindes in einem schönen Buch fest, solange die Erinnerungen noch frisch sind. Mit unbegrenzt vielen Fotos.',
        image: 'bookBirthBook',
        alt: 'Beispiel für ein Buch zur Geburt',
      },
      {
        title: 'Freie Erzählung',
        description:
          'Erzählen Sie die Geschichte Ihrer Beziehung oder eines lieben Menschen, oder bewahren Sie Ihre Gedanken, Ihren Berufsweg und alles, was Ihnen wichtig ist.',
        image: 'bookFreeNarrative',
        alt: 'Beispiel für ein Buch mit einer freien Erzählung',
      },
      {
        title: 'Reisetagebuch',
        description:
          'Machen Sie aus einer besonderen Reise ein Buch. Laden Sie Ihre Angehörigen ein, unterwegs oder danach mitzuschreiben, und fügen Sie unbegrenzt viele Fotos hinzu.',
        image: 'bookTravelBook',
        alt: 'Beispiel für ein Reisetagebuch',
      },
      {
        title: 'Geschenkkarte',
        description:
          'Schenken Sie Life Story AI einem lieben Menschen, der dann selbst entscheidet, was er erzählen möchte. Ein originelles Geschenk für Eltern, Großeltern und andere Angehörige.',
        image: 'bookGiftCard',
        alt: 'Geschenkkarte von Life Story AI',
      },
    ],
  },
  weeklyFlow: {
    title: 'So einfach war es noch nie, die eigene Geschichte als Buch zu erzählen',
    description: 'Lisa kümmert sich um alles',
    items: [
      {
        title: 'Jede Woche eine Frage von Lisa per E-Mail',
        description:
          'Lisa schickt jede Woche eine neue Frage per E-Mail. Sie brauchen nur zu antworten. Wenn Sie möchten, können Sie auch mehr Fragen beantworten.',
        image: 'weeklyQuestion-de',
        alt: 'Beispiel für eine Frage der Woche',
      },
      {
        titleHtml: "Nichts tippen, <span class='highlight'>einfach sprechen</span>",
        title: 'Nichts tippen, einfach sprechen',
        description:
          'Sie müssen nichts tippen. Sie sprechen, und Ihre Worte erscheinen auf der Seite. Das Diktieren richtet sich nach der Sprache Ihres Buches: Mehr als 100 Sprachen und Varianten stehen zur Auswahl.',
        video: 'voiceDemo-de',
        alt: 'Vorführung einer gesprochenen Antwort',
      },
      {
        title: 'Ein Text, der sich gut liest und nach Ihnen klingt',
        description:
          'Lisa kann einen Absatz verbessern oder neu schreiben, in dem Stil, den Sie wählen. Lisas Fassung erscheint unter Ihrem Text. Ersetzt wird Ihr Text nur, wenn Sie es möchten.',
        image: 'rewrite-de',
        alt: 'Ein Absatz, wie er diktiert wurde, und darunter die Fassung, die Lisa vorschlägt',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Gestalten und teilen Sie Ihr Buch</span>",
    description: 'Geben Sie ihm den letzten Schliff, bevor Sie das gedruckte Exemplar erhalten.',
    items: [
      {
        icon: 'cover',
        title: 'Umschlag gestalten',
        description: 'Wählen Sie einen von acht Umschlägen, fügen Sie Ihr Foto und Ihren Titel hinzu, und drehen Sie das Buch auf dem Bildschirm.',
      },
      {
        icon: 'photo',
        title: 'Fotos mitten in den Geschichten',
        description: 'Fügen Sie so viele Fotos hinzu, wie Sie möchten, zwischen den Absätzen, zu denen sie gehören. Alte, dunkle oder schiefe Fotos können Sie in der App ausbessern.',
      },
      {
        icon: 'edit',
        title: 'Inhalte ändern, löschen oder ergänzen',
        description:
          'Sie können jeden Text ändern oder entfernen und auch eigene Fragen oder Geschichten in das Buch aufnehmen.',
      },
      {
        icon: 'share',
        title: 'Ihr Buch mit Angehörigen teilen',
        description:
          'Erstellen Sie eigene Links, über die Ihre Angehörigen ihre Exemplare direkt bestellen. Die Bücher kommen zu ihnen nach Hause, und Sie verfolgen die Bestellungen in Ihrer Übersicht.',
      },
    ],
    image: 'cover-de',
    alt: 'Drei gedruckte Bücher mit verschiedenen Umschlägen',
  },
  pricing: {
    title: 'Das Schönste, was Sie Ihrer Familie hinterlassen können',
    description: 'Machen Sie aus Ihren Erinnerungen ein unvergessliches Buch. Schreiberfahrung ist nicht nötig.',
    featuredBadge: 'Am beliebtesten',
    plans: [
      {
        name: 'DIGITAL',
        description: 'Bewahren Sie Ihre Erinnerungen digital. Drucken können Sie später.',
        price: planPrice('starter', 'de'),
        cta: { label: '„Digital“ wählen', href: registrationHref({ locale: 'de', product: 'digital' }) },
      },
      {
        name: 'GEDRUCKTES BUCH',
        description: 'Machen Sie aus Ihren Erinnerungen ein schönes gedrucktes Buch.',
        price: authorPrice,
        featured: true,
        cta: { label: '„Gedrucktes Buch“ wählen', href: startHref, primary: true },
      },
      {
        name: 'FAMILIE',
        description: `Das große Familienprojekt. Laden Sie alle ein, ${plans.family.access.de} lang mitzumachen.`,
        price: planPrice('family', 'de'),
        cta: { label: '„Familie“ wählen', href: registrationHref({ locale: 'de', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Gedrucktes Buch',
        tooltipApplies: [false, true, true],
        tooltip: `Bis zu ${productFacts.printedBookMaxColorPages} Seiten in Farbe`,
        values: [
          '❌ Kein gedrucktes Buch',
          `<strong>✅ ${plans.author.includedBooks} Buch in Farbe inklusive</strong>`,
          `<strong>📚 ${plans.family.includedBooks} Bücher in Farbe inklusive</strong>`,
        ],
      },
      {
        label: 'Fotos',
        tooltip: 'Fotos und Bilder in Farbe',
        values: ['♾️ Unbegrenzt Fotos', '♾️ Unbegrenzt Fotos', '♾️ Unbegrenzt Fotos'],
      },
      {
        label: 'Lieferung',
        tooltipApplies: [false, true, true],
        tooltip: 'Lieferung der Bücher, die im Paket enthalten sind',
        values: ['—', '✈️ Weltweit kostenlos', '✈️ Weltweit kostenlos'],
      },
      {
        label: 'Beteiligte',
        tooltip: 'Wie viele Personen am Buch schreiben, Sie eingeschlossen. Zum Fragenstellen und Mitlesen können Sie beliebig viele einladen',
        values: [
          `Solo, ${plans.starter.contributors} Person`,
          '👥 <strong>Duo (Sie + 1 Person)</strong>',
          `<strong>👨‍👩‍👧‍👦 Familie (bis zu ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'KI-Biografin',
        tooltip: 'Diktieren, persönliche Fragen, Gespräche mit Lisa, Hilfe beim Schreiben und vieles mehr',
        values: ['Inklusive', 'Inklusive, <strong>doppeltes tägliches KI-Limit</strong>', 'Inklusive, <strong>doppeltes tägliches KI-Limit</strong>'],
      },
      {
        label: 'Zugang zur App',
        tooltip: 'Beginnt, wenn der Aktivierungscode eingelöst wird, nicht am Tag des Kaufs',
        values: [plans.starter.access.de, plans.author.access.de, plans.family.access.de],
      },
      {
        label: 'Weiteres Buch',
        values: [
          `${extraBookPrice('starter', 'de')} / Buch`,
          `${extraBookPrice('author', 'de')} / Buch`,
          `<strong>${extraBookPrice('family', 'de')} / Buch</strong> 🔥`,
        ],
      },
      {
        label: 'Digitaler Export',
        values: ['PDF / EPUB', 'PDF / EPUB', 'PDF / EPUB'],
      },
    ],
  },
  guarantee: {
    title: `🏆 ${productFacts.refundDays} Tage Geld-zurück-Garantie`,
    description:
      `Sie oder Ihre Eltern sind nicht zufrieden, oder das Geschenk wird nie genutzt? Dann können Sie innerhalb von ${productFacts.refundDays} Tagen nach dem Kauf die volle Erstattung Ihres Pakets verlangen, solange noch kein Buch gedruckt wurde.`,
  },
  examples: {
    title: 'Beispiele für Bücher',
    description: 'So sieht aus, was Sie am Ende erhalten.',
    items: [
      { image: 'exampleGift', alt: 'Beispiel für ein verschenktes Buch' },
      { image: 'exampleAutobiography', alt: 'Beispiel für eine gedruckte Autobiografie' },
      { image: 'exampleFamilyStory', alt: 'Beispiel für eine gedruckte Familiengeschichte' },
    ],
  },
  privacy: {
    title: 'Wir achten Ihre Privatsphäre',
    descriptionHtml: 'Ihre Daten sind geschützt und werden niemals verkauft. Welche Unternehmen uns beim Betrieb des Dienstes helfen, steht in unserer <a href="/de/privacy-policy/">Datenschutzerklärung</a>.',
  },
  finalCta: {
    title: 'Bewahren Sie jetzt die Geschichten, die zählen',
    description: 'Ein originelles und sehr persönliches Geschenk für Ihre Mutter, Ihren Vater, Ihre Großmutter oder für Sie selbst.',
    cta: { label: `Mein Buch beginnen – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Als Geschenk', href: giftHref },
    info: `${plans.author.access.de} Zugang zur App, das erste gedruckte Exemplar ist inklusive.`,
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        id: 'what-is',
        question: 'Was ist Life Story AI?',
        answer:
          'Life Story AI ist eine App, die Ihnen mit künstlicher Intelligenz hilft, Ihre Autobiografie oder die Biografie Ihrer Mutter oder Ihres Vaters zu schreiben.',
      },
      {
        id: 'what-am-i-buying',
        question: 'Was genau kaufe ich?',
        answer:
          `Am Ende steht ein echtes Buch mit bis zu ${productFacts.printedBookMaxColorPages} Seiten, das wir drucken und Ihnen zuschicken. Sie können den Stil wählen, den Umschlag gestalten und Kapitel nach Wunsch ändern oder entfernen. Mit dem Paket „Digital“ kaufen Sie nur die digitale Fassung.`,
      },
      {
        id: 'lisa',
        question: 'Wer ist Lisa?',
        answer:
          'Lisa ist die künstliche Intelligenz, die Sie als persönliche Biografin begleitet. Sie können mit ihr sprechen oder ihr schreiben. Sie stellt Fragen, schlägt vor, was Sie als Nächstes erzählen könnten, hilft beim Text und ordnet die Kapitel. Das letzte Wort haben immer Sie.',
      },
      {
        id: 'for-someone-else',
        question: 'Kann ich eine Biografie für jemand anderen schreiben, zum Beispiel für meine Mutter oder Großmutter?',
        answer: 'Ja. Dann stellen Sie die Fragen und nutzen die App gemeinsam mit ihr.',
      },
      {
        id: 'participants',
        question: 'Wie viele Personen können an einem Buch mitschreiben?',
        answer: 'Das hängt von Ihrem Paket ab: allein mit „Digital“, zu zweit mit „Gedrucktes Buch“ und bis zu 10 Beteiligte mit „Familie“. Gezählt werden alle, die schreiben, auch die Person, der das Buch gehört. Wer nur Fragen stellt oder mitliest, zählt nicht.',
      },
      {
        id: 'languages',
        question: 'Welche Sprachen kann ich verwenden?',
        answer:
          'Die App gibt es auf Deutsch, Englisch, Französisch, Spanisch, Italienisch, Portugiesisch und in vereinfachtem Chinesisch. Das Buch selbst können Sie in mehr als 100 Sprachen und Varianten schreiben und diktieren.',
      },
      {
        id: 'several-books',
        question: 'Kann ich mehrere Bücher haben?',
        answer:
          'Ja. Alle Ihre Bücher und die Bücher, die Ihre Familie mit Ihnen teilt, finden Sie in einem einzigen Konto. Jedes Buch hat sein eigenes Paket, und wer an einem bezahlten Buch beteiligt ist, bekommt 30 % Rabatt auf das nächste. Melden Sie sich an, und klicken Sie auf Neues Buch beginnen: Dort sehen Sie die reduzierten Preise.',
      },
      {
        id: 'time-to-write',
        question: 'Wie lange dauert es, ein ganzes Buch zu schreiben?',
        answer:
          'In der Regel sind es 10 bis 20 Stunden Aufnahme. Das entspricht ungefähr 3 bis 6 Nachmittagen.',
      },
      {
        id: 'gift',
        question: 'Kann ich Life Story verschenken?',
        answer:
          `Ja. Gleich nach dem Kauf erhalten Sie per E-Mail eine Geschenkkarte zum Ausdrucken mit dem Namen der beschenkten Person und Ihrer Nachricht sowie den Aktivierungscode, den sie für den Anfang braucht. Dazu können Sie eine gedruckte Karte (+ ${giftByPostPrice('card', 'de')}) oder ein Willkommensbuch (+ ${giftByPostPrice('book', 'de')}) wählen, die wir per Post schicken, Versand inklusive.`,
      },
      {
        id: 'gift-day',
        question: 'Was bekommt die beschenkte Person am Tag des Geschenks, zum Beispiel zu Weihnachten?',
        answer:
          'Die Geschenkkarte zum Ausdrucken mit ihrem Namen und Ihrer Nachricht und ihren Aktivierungscode. Beides kommt gleich nach dem Kauf per E-Mail zu Ihnen, Sie müssen also auf keine Lieferung warten: Drucken Sie die Karte aus, oder leiten Sie sie per E-Mail weiter. Eine gedruckte Karte oder ein Willkommensbuch schicken wir per Post an die Adresse Ihrer Wahl: Rechnen Sie mit 1 bis 2 Wochen für die Karte und 2 bis 3 Wochen für das Buch, in fernen Ländern mit mehr. Wenn die beschenkte Person so weit ist, erstellt sie auf app.life-story.ai ein Konto, gibt den Code ein und beantwortet Lisas erste Fragen. Das gedruckte Buch folgt später, wenn ihre Geschichte geschrieben ist.',
      },
      {
        id: 'gift-follow',
        question: 'Kann ich verfolgen, wie das verschenkte Buch vorankommt?',
        answer:
          'Ja. Wenn die beschenkte Person das Geschenk einlöst, erhalten Sie eine E-Mail mit einem Link zu ihrem Buch. Sie können die Geschichten beim Entstehen lesen und Fragen vorschlagen, aber nichts ändern. Die beschenkte Person erfährt das vor dem Einlösen und kann Ihnen den Zugang jederzeit entziehen.',
      },
      {
        id: 'devices',
        question: 'Braucht die beschenkte Person ein Smartphone oder eine E-Mail-Adresse?',
        answer:
          'Ein Smartphone ist nicht nötig: Life Story läuft im Browser auf Computer, Tablet oder Telefon, und Antworten kann man tippen oder sprechen. Eine E-Mail-Adresse braucht man, um das Konto zu erstellen, und auch Lisas Frage der Woche kommt per E-Mail. Wenn Ihre Mutter oder Ihr Vater keine E-Mail-Adresse hat, können Sie das Konto selbst erstellen, die App gemeinsam nutzen und die Fragen stellen.',
      },
      {
        id: 'access-start',
        question: 'Wann beginnt die Zugangszeit?',
        answer:
          `Wenn der Aktivierungscode eingelöst wird, nicht am Tag des Kaufs. Ein Geschenk, das im Dezember gekauft und im Januar eingelöst wird, gilt ab Januar: ${plans.author.access.de} mit dem Paket „Gedrucktes Buch“, ${plans.starter.access.de} mit „Digital“ und ${plans.family.access.de} mit „Familie“.`,
      },
      {
        id: 'print-time',
        question: 'Wie lange dauern Druck und Lieferung?',
        answer:
          'Etwa 2 Wochen ab der Bestellung des Buches, im Dezember etwa 3 Wochen. Gedruckt wird, wenn die Geschichte geschrieben ist und Sie das Buch in der App bestellen.',
      },
      {
        id: 'extra-books',
        question: 'Kann ich weitere Bücher bestellen?',
        answer: 'Ja. Wenn Ihnen das erste Exemplar gefällt, können Sie weitere zum Preis Ihres Pakets bestellen.',
      },
      {
        id: 'own-texts',
        question: 'Kann ich eigene Texte oder Geschichten schreiben?',
        answer: 'Ja. Lisas Hilfe und ihre Fragen sind freiwillig. Sie erzählen die Geschichte, die Sie erzählen möchten.',
      },
      {
        id: 'old-letters',
        question: 'Ich habe schon Briefe, ein Tagebuch oder Aufnahmen. Kann ich sie verwenden?',
        answer:
          'Ja. Senden Sie Lisa Fotos der Seiten, handgeschrieben oder getippt, oder Ihre Tonaufnahmen. Sie macht Text daraus und fragt, wie Sie ihn möchten: eine Geschichte oder mehrere, Ihre Worte unverändert oder korrigiert. Handschrift ist schwer zu lesen, und ein paar Fehler können bleiben. Lesen Sie den Text deshalb zuerst. Nichts kommt in das Buch, bevor Sie Ja sagen.',
      },
      { id: 'question-limit', question: 'Ist die Zahl der Fragen begrenzt?', answer: 'Nein. Sie können so viele Fragen beantworten, wie Sie möchten.' },
      {
        id: 'page-limit',
        question: 'Ist die Seitenzahl des Buches begrenzt?',
        answer: `Ja. Das gedruckte Buch hat höchstens ${productFacts.printedBookMaxColorPages} Seiten.`,
      },
      { id: 'questions-per-week', question: 'Kann ich mehr als eine Frage pro Woche beantworten?', answer: 'Ja. Sie können pro Woche so viele Fragen beantworten, wie Sie möchten.' },
      { id: 'photo-limit', question: 'Ist die Zahl der Fotos begrenzt?', answer: `Nein. Eine Geschichte kann so viele Fotos enthalten, wie Sie möchten, solange das Buch nicht mehr als ${productFacts.printedBookMaxColorPages} Seiten hat.` },
      { id: 'photo-color', question: 'Werden die Fotos in Farbe gedruckt?', answer: 'Ja.' },
      { id: 'support', question: 'Gibt es einen Kundenservice?', answer: 'Ja. Wenn es ein Problem gibt, erreichen Sie uns per E-Mail oder, wenn Sie angemeldet sind, über die Hilfe-Seite der App.' },
      {
        id: 'refund',
        question: 'Kann ich mein Geld zurückbekommen?',
        answer:
          `Wenn Sie mit Ihrem Kauf nicht zufrieden sind, beantragen Sie einfach innerhalb von ${productFacts.refundDays} Tagen nach dem Kauf eine Erstattung. Sie erhalten den vollen Betrag zurück. Bereits gedruckte Bücher und bereits versandte Geschenke per Post können wir nicht erstatten. Bei Geschenken kann nur die Person, die gekauft hat, die Erstattung beantragen.`,
      },
      { id: 'format', question: 'Welches Format hat das gedruckte Buch?', answer: 'Das gedruckte Buch hat das Format A5 (14,8 × 21 cm, das sind 5,8 × 8,3 Zoll).' },
      { id: 'delivery', question: 'Wohin liefern Sie?', answer: 'Die gedruckten Bücher liefern wir weltweit. Geschenke per Post versenden wir in weniger Länder: Die Kaufseite zeigt es Ihnen.' },
      {
        id: 'print-location',
        question: 'Wo werden die Bücher gedruckt?',
        answer:
          'Unser Netz von Partnerdruckereien druckt und verschickt die Bücher aus Nordamerika, Europa, Australien oder Indien, je nachdem, wo Sie wohnen.',
      },
      { id: 'digital', question: 'Bekomme ich mein Buch auch digital?', answer: 'Ja. Sie können Ihr Buch jederzeit als PDF, EPUB oder Textdatei exportieren.' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Made in France'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Geschenkkarte', href: giftHref },
          { label: 'Funktionen', href: '#feature' },
          { label: 'Preise', href: '#new-pricing' },
          { label: 'Datenschutz', href: '/de/privacy-policy' },
          { label: 'Nutzungsbedingungen', href: '/de/terms-of-service' },
          { label: 'Impressum', href: '/de/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'Häufige Fragen', href: '#faq' },
          { label: 'Über uns', href: '/de/team' },
          { label: 'Vision', href: '/de/vision' },
          { label: 'Blog', href: '/blog' },
        ],
      },
      {
        title: 'Siehe auch',
        links: [
          { label: 'Biografie verschenken', href: '/de/biografie-verschenken' },
          { label: 'Autobiografie', href: '/de/autobiografie' },
          { label: 'Biografie der Mutter', href: '/de/biografie-mutter' },
          { label: 'Biografie der Großmutter', href: '/de/biografie-grossmutter' },
          { label: 'Wirkung', href: '/de/impact' },
        ],
      },
    ],
  },
};
