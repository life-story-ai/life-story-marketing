import type { LandingVariantKey } from './types';
import { productFacts } from './product-facts';
import { card, faqSubset, maxPages, mergeBase, variantLinks, type LandingVariantFactory } from './landing-variants.shared';

const links = variantLinks('de');

const secondaryGift = { label: 'Als Geschenk', href: links.gift };

export const deVariants: Record<LandingVariantKey, LandingVariantFactory> = {
  gift: (base) =>
    mergeBase(base, {
      current: 'gift',
      nav: [
        { label: 'Beispiele', href: '#examples' },
        { label: 'Autobiografie', href: '/de/autobiografie' },
        { label: 'Für Mama', href: '/de/biografie-mutter' },
        { label: 'Preise', href: '#new-pricing' },
      ],
      buyCta: { label: `Life Story schenken – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Biografie als Geschenk für Eltern & Großeltern – Life Story',
          description:
            'Biografie verschenken: Eine KI-Biografin stellt jede Woche eine Frage und macht aus den Antworten ein gedrucktes Buch. Geschenkkarte sofort per E-Mail.',
        },
        hero: {
          titleHtml: "Schenken Sie das Buch eines Lebens, <span class='highlight'>das für immer bleibt</span>",
          description:
            `Schenken Sie Ihren Eltern oder Großeltern eine eigene KI-Biografin. Jede Woche beantworten sie eine Frage, mündlich oder schriftlich, und am Ende erhalten sie ihre Lebensgeschichte als gedrucktes Buch mit ihren Fotos und bis zu ${maxPages} Seiten.`,
          cta: { label: `Life Story schenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Für mich selbst', href: links.start },
          info: 'Geschenkkarte sofort nach dem Kauf per E-Mail, auf Wunsch Karte oder Willkommensbuch per Post · Zugang erst ab dem Einlösen',
          image: 'exampleGift',
          alt: 'Eine Familie liest beim Festessen in ihren gedruckten Life-Story-Büchern',
        },
        howItWorks: {
          title: 'So funktioniert das Geschenk',
          steps: [
            {
              title: 'Sie schenken die Karte',
              description:
                'Gleich nach dem Kauf kommt per E-Mail eine Geschenkkarte zum Ausdrucken, mit dem Namen der beschenkten Person, Ihrer Nachricht und dem Aktivierungscode. Drucken Sie sie aus, oder leiten Sie sie weiter. Auf Wunsch schicken wir auch eine gedruckte Karte oder ein Willkommensbuch per Post.',
            },
            {
              title: 'Die Geschichte entsteht',
              description:
                'Wenn die beschenkte Person so weit ist, löst sie den Code ein und beantwortet eine Frage pro Woche, mündlich oder schriftlich. Von da an können Sie verfolgen, wie es vorangeht, und jede neue Geschichte lesen.',
            },
            {
              title: 'Das Buch kommt an',
              description:
                `Lisa macht aus den Antworten Kapitel. Mit Fotos und einem selbst gewählten Umschlag wird das Buch (bis zu ${maxPages} Seiten) weltweit kostenlos geliefert.`,
            },
          ],
        },
        roles: {
          ...base.roles,
          titleHtml: "Ein Geschenk, aus dem ein <span class='highlight'>Familienprojekt</span> werden kann",
          description:
            'Sie können das Erlebnis verschenken, das Buch wachsen sehen, selbst Fragen stellen oder die beschenkte Person ganz in ihrem Tempo schreiben lassen.',
          items: [
            card('Wer schenkt', 'Überreichen Sie die Geschenkkarte und bleiben Sie dabei: Sobald sie eingelöst ist, können Sie die Geschichten beim Entstehen lesen und Fragen vorschlagen.', 'bookGiftCard', 'Geschenkkarte von Life Story AI zum Ausdrucken'),
            card('Wer erzählt', 'Die beschenkte Person antwortet Lisa mündlich oder schriftlich und entscheidet, welche Erinnerungen zu Kapiteln werden.', 'roleMainAuthor', 'Illustration der Person, die erzählt'),
            card('Wer mitmacht', 'Kinder, Geschwister und Enkelkinder können Fragen, Geschichten und Fotos aus ihrer eigenen Sicht beisteuern.', 'roleCoauthor', 'Illustration von Angehörigen, die mitmachen'),
          ],
        },
        bookTypes: {
          title: 'Biografien als Geschenk für Ihre Liebsten',
          description: 'Wählen Sie die Art von Geschichte, die zur beschenkten Person passt.',
          items: [
            card('Biografie der Eltern', 'Kindheit, Beruf, Familienerinnerungen, Werte und Lieblingsgeschichten Ihrer Mutter oder Ihres Vaters in einem gedruckten Buch.', 'bookLifeStory', 'Beispiel für eine Biografie der Eltern'),
            card('Erinnerungen der Großeltern', 'Helfen Sie Oma oder Opa, Geschichten, Rezepte, Orte, Fotos und die Familiengeschichte an die nächste Generation weiterzugeben.', 'bookFamilyHistory', 'Beispiel für ein Erinnerungsbuch der Großeltern'),
            card('Karte zum Ausdrucken', 'Schenken Sie heute, noch bevor das Buch geschrieben ist. Eingelöst wird die Karte, wenn der richtige Moment da ist.', 'bookGiftCard', 'Beispiel für eine Geschenkkarte von Life Story AI'),
          ],
        },
        finalCta: {
          title: 'Schenken Sie eine Geschichte, die bleibt',
          description: `Eine persönliche Biografie als Geschenk: mit gedrucktem Buch, unbegrenzt vielen Fotos und bis zu ${maxPages} Seiten.`,
          cta: { label: `Life Story schenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Für mich selbst', href: links.start },
          info: `${productFacts.refundDays} Tage Geld-zurück-Garantie, wenn das Geschenk nicht genutzt wird.`,
        },
        faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
      },
    }),

  autobiography: (base) =>
    mergeBase(base, {
      current: 'autobiography',
      nav: [
        { label: 'Verschenken', href: '/de/biografie-verschenken' },
        { label: 'Beispiele', href: '#examples' },
        { label: 'Preise', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Autobiografie schreiben mit KI – Life Story AI',
          description:
            `Autobiografie schreiben mit einer KI-Biografin: mündlich oder schriftlich antworten, beliebig viele Fotos, ein gedrucktes Buch mit bis zu ${maxPages} Seiten.`,
        },
        hero: {
          titleHtml: "Schreiben Sie Ihre Autobiografie mit einer <span class='highlight'>persönlichen KI-Biografin</span>",
          description:
            'Machen Sie aus Ihren Erinnerungen eine gelungene Autobiografie, ohne vor einem leeren Blatt zu sitzen. Lisa stellt Fragen, schreibt mit, was Sie sagen, hilft beim Ordnen der Kapitel und bereitet Ihr gedrucktes Buch vor.',
          cta: { label: `Autobiografie beginnen – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: `Bis zu ${maxPages} gedruckte Seiten und unbegrenzt viele Fotos`,
          image: 'exampleAutobiography',
          alt: 'Gedruckte Autobiografie, entstanden mit Life Story AI',
        },
        assistantFeatures: {
          ...base.assistantFeatures,
          titleHtml: "Von der ersten Erinnerung bis zum fertigen Buch: <span class='highlight'>Mit Lisa bleiben Sie dran</span>",
          description:
            'Antworten Sie in Ihrem Tempo, überspringen Sie Fragen, die nicht passen, und ergänzen Sie eigene Kapitel, wann immer Ihnen etwas einfällt.',
          checks: ['Mündlich oder schriftlich', 'Unbegrenzt viele Fragen', 'Unbegrenzt viele Fotos'],
        },
        bookTypes: {
          title: 'Ihre Lebensgeschichte, so wie Sie sie erzählen',
          description: 'Ihre Autobiografie kann der Reihe nach erzählen, Themen folgen, nachdenklich sein oder alles zugleich.',
          items: [
            card('Lebensgeschichte', 'Erzählen Sie Ihr ganzes Leben, von der Kindheit und den Wurzeln Ihrer Familie bis zu Beruf, Reisen, Beziehungen und dem, was Sie gelernt haben.', 'bookLifeStory', 'Beispiel für ein Buch mit einer Lebensgeschichte'),
            card('Freie Erzählung', 'Schreiben Sie Essays, Erinnerungen, Gedanken, Briefe oder jede andere Geschichte, die Ihnen wichtig ist.', 'bookFreeNarrative', 'Beispiel für ein Buch mit einer freien Erzählung'),
            card('Reisen und Wendepunkte', 'Ergänzen Sie Kapitel über Orte, Wendepunkte, Fotos und Augenblicke, die Sie geprägt haben.', 'bookTravelBook', 'Beispiel für ein Buch mit Reisekapiteln'),
          ],
        },
        finalCta: {
          title: 'Beginnen Sie heute mit Ihrer Autobiografie',
          description: 'Schreiberfahrung ist nicht nötig. Sprechen Sie, wie Sie es gewohnt sind, ändern Sie, was Sie möchten, und erhalten Sie ein gedrucktes Buch, wenn Ihre Geschichte fertig ist.',
          cta: { label: `Mein Buch beginnen – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Im Paket „Gedrucktes Buch“ enthalten: Zugang zur App, unbegrenzt viele Fotos und ein gedrucktes Exemplar.',
        },
        faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
      },
    }),

  motherBiography: (base) =>
    mergeBase(base, {
      current: 'motherBiography',
      nav: [
        { label: 'Verschenken', href: '/de/biografie-verschenken' },
        { label: 'Für Oma', href: '/de/biografie-grossmutter' },
        { label: 'Preise', href: '#new-pricing' },
      ],
      buyCta: { label: `Life Story schenken – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Biografie der Mutter schreiben – Life Story AI',
          description:
            `Die Biografie Ihrer Mutter als gedrucktes Buch: einfühlsame Fragen, unbegrenzt viele Fotos und bis zu ${maxPages} Seiten für ihre Geschichte.`,
        },
        hero: {
          titleHtml: "Bewahren Sie die Geschichte Ihrer Mutter in einem <span class='highlight'>schönen Buch</span>",
          description:
            'Life Story AI hilft Ihrer Mutter, die Erinnerungen zu erzählen, die nur sie kennt: Kindheit, Familie, Beruf, Liebe, Bräuche und die kleinen Dinge, die niemand vergessen möchte.',
          cta: { label: `Mama beschenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Mit ihr schreiben', href: links.start },
          info: 'Ein schönes Geschenk zum Geburtstag, zum Muttertag oder für die ganze Familie',
          image: 'heroFamilyBook',
          alt: 'Erinnerungsbuch mit der Biografie einer Mutter',
        },
        roles: {
          ...base.roles,
          titleHtml: "So fällt Ihrer Mutter <span class='highlight'>das Erzählen leicht</span>",
          description:
            'Sie können ihr selbst Fragen stellen, Ihre Geschwister zum Mitmachen einladen oder Lisa die Fragen überlassen, ganz im Tempo Ihrer Mutter.',
          items: [
            card('Ihre Mutter', 'Sie antwortet mündlich oder schriftlich, und Lisa fragt behutsam nach, wenn eine Erinnerung wach wird.', 'roleMainAuthor', 'Illustration einer Mutter, die ihre Geschichte erzählt'),
            card('Sie stellen die Fragen', 'Setzen Sie sich zu ihr, wählen Sie Fragen aus, nehmen Sie die Antworten auf und machen Sie mit ihr aus Familiengesprächen Kapitel.', 'roleInterviewer', 'Illustration einer Person, die Fragen stellt'),
            card('Geschwister und Familie', 'Laden Sie Angehörige ein, Fotos, Fragen, fehlende Daten und eigene Erinnerungen zu ihrer Geschichte beizusteuern.', 'roleCoauthor', 'Illustration von Angehörigen beim Mitschreiben'),
          ],
        },
        bookTypes: {
          title: 'Eine Biografie rund um ihr Leben',
          description: 'Widmen Sie das Buch den Kapiteln, die Ihre Familie am liebsten bewahren möchte.',
          items: [
            card('Kindheit und Wurzeln', 'Halten Sie fest, wo sie aufgewachsen ist, wie es zu Hause war und welche Menschen sie geprägt haben.', 'bookBirthBook', 'Beispiel für ein Buch mit Kindheitserinnerungen'),
            card('Liebe, Beruf, Muttersein', 'Bewahren Sie die Geschichten hinter Entscheidungen, schweren Zeiten, Festen und dem Alltag der Familie.', 'bookLifeStory', 'Beispiel für die Biografie einer Mutter'),
            card('Familiengeschichte', 'Verbinden Sie ihre Erinnerungen mit Fotos, Orten, Rezepten, Bräuchen und der Geschichte der ganzen Familie.', 'bookFamilyHistory', 'Beispiel für ein Buch mit einer Familiengeschichte'),
          ],
        },
        finalCta: {
          title: 'Geben Sie den Erinnerungen Ihrer Mutter einen festen Platz',
          description: `Eine gedruckte Biografie mit unbegrenzt vielen Fotos und bis zu ${maxPages} Seiten voller Geschichten, zu denen Ihre Familie immer wieder zurückkehren kann.`,
          cta: { label: `Mama beschenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Mit ihr schreiben', href: links.start },
          info: 'Sie können ihr beim Schreiben helfen, ihr Fragen stellen oder Lisa das Gespräch führen lassen.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit', 'refund']),
      },
    }),

  grandmotherBiography: (base) =>
    mergeBase(base, {
      current: 'grandmotherBiography',
      nav: [
        { label: 'Verschenken', href: '/de/biografie-verschenken' },
        { label: 'Für Mama', href: '/de/biografie-mutter' },
        { label: 'Preise', href: '#new-pricing' },
      ],
      buyCta: { label: `Life Story schenken – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Biografie der Großmutter schreiben – Life Story AI',
          description:
            `Omas Erinnerungen als gedrucktes Buch: eine Biografie mit unbegrenzt vielen Fotos, einfühlsamen Fragen einer KI und bis zu ${maxPages} gedruckten Seiten.`,
        },
        hero: {
          titleHtml: "Machen Sie aus Omas Erinnerungen einen <span class='highlight'>Schatz für die Familie</span>",
          description:
            'Halten Sie die Geschichten hinter ihrer Kindheit, den Bräuchen der Familie, alten Fotos, Lieblingsorten und Lebensweisheiten fest, bevor sie aus den Gesprächen des Alltags verschwinden.',
          cta: { label: `Oma beschenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Mit ihr schreiben', href: links.start },
          info: 'Einfach sprechen: So geht es auch für alle leicht, die nicht gern schreiben',
          image: 'exampleFamilyStory',
          alt: 'Gedrucktes Buch mit der Biografie einer Großmutter und ihrer Familiengeschichte',
        },
        roles: {
          ...base.roles,
          titleHtml: "Erinnerungen sammeln, <span class='highlight'>über Generationen hinweg</span>",
          description:
            'Enkelkinder stellen Fragen, Eltern ergänzen, was dazugehört, und Ihre Großmutter antwortet mit ihren eigenen Worten.',
          items: [
            card('Großmutter', 'Sie erzählt ihre Erinnerungen so, wie sie spricht, und Lisa macht aus den Antworten gut lesbare Kapitel.', 'roleMainAuthor', 'Illustration einer Großmutter, die ihre Geschichte erzählt'),
            card('Enkelkinder fragen', 'Stellen Sie die Fragen, die Sie schon immer beschäftigt haben, und bewahren Sie die Antworten für die Familie.', 'roleInterviewer', 'Illustration eines Enkelkindes, das Fragen stellt'),
            card('Die Familie macht mit', 'Angehörige können Fotos, Namen, Daten, Rezepte, Orte und Geschichten beisteuern, die das Buch vollständig machen.', 'roleCoauthor', 'Illustration von Angehörigen, die mitmachen'),
          ],
        },
        bookTypes: {
          title: 'Bewahren Sie die Geschichten, die nur sie erzählen kann',
          description: 'Ein Buch über Erinnerungen, Familiengeschichte und alles, was die Generationen verbindet.',
          items: [
            card('Biografie der Großmutter', 'Erzählen Sie von ihrer Kindheit, ihrem Leben als Erwachsene, von Familie, Beruf, Liebe und dem, was von ihr bleibt.', 'bookLifeStory', 'Beispiel für die Biografie einer Großmutter'),
            card('Familiengeschichte', 'Verbinden Sie ihre Erinnerungen mit den Menschen, Orten, Fotos und Bräuchen Ihrer Familie.', 'bookFamilyHistory', 'Beispiel für ein Buch mit einer Familiengeschichte'),
            card('Ein Geschenk, das bleibt', 'Schaffen Sie ein gedrucktes Andenken, das Kinder und Enkelkinder lesen, weitergeben und nachbestellen können.', 'bookGiftCard', 'Beispiel für ein Buch als bleibendes Geschenk'),
          ],
        },
        finalCta: {
          title: 'Bewahren Sie Omas Geschichte, solange sie sie noch erzählen kann',
          description: `Eine Biografie mit Begleitung: gesprochene Antworten, unbegrenzt viele Fotos und bis zu ${maxPages} gedruckte Seiten.`,
          cta: { label: `Oma beschenken – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Mit ihr schreiben', href: links.start },
          info: 'Die Familie kann mit Fragen, Fotos und beim Überarbeiten helfen.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery', 'refund']),
      },
    }),

  childhoodBook: (base) =>
    mergeBase(base, {
      current: 'childhoodBook',
      nav: [
        { label: 'Verschenken', href: '/de/biografie-verschenken' },
        { label: 'Familie', href: '/de/biografie-mutter' },
        { label: 'Preise', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Erinnerungsbuch der Kindheit gestalten – Life Story AI',
          description:
            `Die ersten Jahre Ihres Kindes als gedrucktes Erinnerungsbuch: große Momente, Familiengeschichten, unbegrenzt viele Fotos und bis zu ${maxPages} Seiten.`,
        },
        hero: {
          titleHtml: "Ein Buch über die Kindheit, bevor die <span class='highlight'>kleinen Momente verblassen</span>",
          description:
            'Halten Sie große Schritte, lustige Sprüche, Familienrituale, erste Reisen, die Schulzeit und ganz alltägliche Momente fest. Life Story AI hilft Eltern, aus verstreuten Erinnerungen ein gedrucktes Buch zu machen.',
          cta: { label: `Kindheitsbuch beginnen – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Unbegrenzt viele Fotos, gesprochene Notizen und Kapitel, die Sie bearbeiten können',
          image: 'bookBirthBook',
          alt: 'Beispiel für ein Erinnerungsbuch der Kindheit',
        },
        roles: {
          ...base.roles,
          titleHtml: "Das Buch wächst <span class='highlight'>mit dem Leben mit</span>",
          description:
            'Eltern halten Erinnerungen schnell fest, Angehörige steuern Geschichten bei, und alles lässt sich ändern, bis das gedruckte Buch fertig ist.',
          items: [
            card('Eltern erzählen', 'Halten Sie große Momente, Alltagserinnerungen, Briefe und Fotos fest, solange alles noch frisch ist.', 'roleMainAuthor', 'Illustration eines Elternteils, das erzählt'),
            card('Die Familie schreibt mit', 'Laden Sie den anderen Elternteil oder vertraute Angehörige ein, Geschichten, Daten und Fotos aus ihrer eigenen Sicht beizusteuern.', 'roleCoauthor', 'Illustration von Angehörigen beim Mitschreiben'),
            card('Ihr Kind liest es später', 'Schaffen Sie ein Buch, das Ihr Kind später neu entdecken kann, voller Stimmen und Einzelheiten aus seinen ersten Jahren.', 'bookBirthBook', 'Illustration eines Buches über die Kindheit'),
          ],
        },
        bookTypes: {
          title: 'Kindheitsgeschichten, die ein Buch verdienen',
          description: 'Für die Babyzeit, die großen Schritte der Kindheit, die Schulzeit oder als Andenken für die Familie.',
          items: [
            card('Geburt und Babyzeit', 'Halten Sie Schwangerschaft, Geburt, erste Worte, erste Schritte und die frühesten Familienerinnerungen fest.', 'bookBirthBook', 'Beispiel für ein Buch über Geburt und Babyzeit'),
            card('Kinderjahre', 'Sammeln Sie Geburtstage, Schulerlebnisse, Reisen, lustige Sprüche, Bräuche und Lieblingsfotos.', 'bookLifeStory', 'Beispiel für ein Buch über die Kinderjahre'),
            card('Familienerinnerungen', 'Ergänzen Sie Geschichten von Eltern, Großeltern, Geschwistern und Verwandten rund um das Kind.', 'bookFamilyHistory', 'Beispiel für ein Buch mit Familienerinnerungen'),
          ],
        },
        finalCta: {
          title: 'Beginnen Sie das Erinnerungsbuch Ihres Kindes',
          description: `Machen Sie aus großen Momenten, Fotos und Familiengeschichten ein gedrucktes Buch über die Kindheit mit bis zu ${maxPages} Seiten.`,
          cta: { label: `Das Buch beginnen – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Sie können alles ändern, bis Sie es drucken lassen möchten.',
        },
        faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
      },
    }),
};
