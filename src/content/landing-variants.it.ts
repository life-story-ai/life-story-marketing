import type { LandingVariantKey } from './types';
import { productFacts } from './product-facts';
import { card, faqSubset, maxPages, mergeBase, variantLinks, type LandingVariantFactory } from './landing-variants.shared';

const links = variantLinks('it');

const secondaryGift = { label: 'Regala il libro', href: links.gift };

export const itVariants: Record<LandingVariantKey, LandingVariantFactory> = {
  gift: (base) =>
    mergeBase(base, {
      current: 'gift',
      nav: [
        { label: 'Esempi', href: '#examples' },
        { label: 'Autobiografia', href: '/it/autobiografia' },
        { label: 'Per la mamma', href: '/it/biografia-madre' },
        { label: 'Prezzi', href: '#new-pricing' },
      ],
      buyCta: { label: `Regala Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Regalo per genitori e nonni: il libro della loro vita',
          description:
            'Regali una biografia: una biografa IA fa una domanda a settimana e trasforma le risposte in un libro stampato. Carta regalo via email dopo il pagamento.',
        },
        hero: {
          titleHtml: "Regali il libro di una vita, <span class='highlight'>da conservare per sempre</span>",
          description:
            `Regali a un genitore, a un nonno o a una nonna una biografa IA personale. Basta rispondere a una domanda a settimana, a voce o per iscritto, per ricevere il libro stampato della propria vita, con le proprie foto, fino a ${maxPages} pagine.`,
          cta: { label: `Regala Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'È per me', href: links.start },
          info: 'Carta regalo via email subito dopo il pagamento e, se vuole, biglietto stampato o libro di benvenuto per posta · L’accesso inizia con l’attivazione',
          image: 'exampleGift',
          alt: 'Una famiglia legge i suoi libri Life Story stampati durante una cena di festa',
        },
        howItWorks: {
          title: 'Come funziona il regalo',
          steps: [
            {
              title: 'Lei regala la carta',
              description:
                'Subito dopo il pagamento riceve via email una carta regalo da stampare, con il nome della persona, il messaggio che lei ha scritto e il codice di attivazione. La stampi o la inoltri. Può anche far spedire per posta un biglietto stampato o un libro di benvenuto.',
            },
            {
              title: 'La persona racconta la sua storia',
              description:
                'Quando vuole, attiva il codice e risponde a una domanda a settimana, a voce o per iscritto. Da quel momento lei può seguire i progressi e leggere ogni storia man mano che viene scritta.',
            },
            {
              title: 'Il libro arriva a casa',
              description:
                `Lisa trasforma le risposte in capitoli. Con le foto e la copertina scelte da chi racconta, il libro (fino a ${maxPages} pagine) viene spedito gratis in tutto il mondo.`,
            },
          ],
        },
        roles: {
          ...base.roles,
          titleHtml: "Un regalo che può diventare un <span class='highlight'>progetto di famiglia</span>",
          description:
            'Può regalare l’esperienza, seguire il libro mentre cresce, aiutare a fare le domande, o lasciare che la persona scriva con i suoi tempi.',
          items: [
            card('Chi fa il regalo', 'Regali la carta, poi segua il libro: dopo l’attivazione può leggere le storie man mano che vengono scritte e proporre domande.', 'bookGiftCard', 'Carta regalo Life Story AI da stampare'),
            card('L’autore del libro', 'Chi riceve il regalo risponde a Lisa a voce o per iscritto e sceglie quali ricordi diventeranno capitoli.', 'roleMainAuthor', 'Illustrazione dell’autore del libro'),
            card('La famiglia', 'Figli, fratelli, sorelle e nipoti possono aggiungere domande, storie e foto dal loro punto di vista.', 'roleCoauthor', 'Illustrazione dei familiari che collaborano'),
          ],
        },
        bookTypes: {
          title: 'Biografie da regalare alle persone che ama',
          description: 'Scelga il taglio più adatto a chi riceve il regalo.',
          items: [
            card('La biografia di un genitore', 'L’infanzia, il lavoro, i ricordi di famiglia, i valori e le storie preferite di un genitore, raccolti in un libro stampato.', 'bookLifeStory', 'Esempio di biografia di un genitore'),
            card('I ricordi dei nonni', 'Aiuti un nonno o una nonna a trasmettere alla prossima generazione storie, ricette, luoghi, foto e la storia della famiglia.', 'bookFamilyHistory', 'Esempio di libro dei ricordi dei nonni'),
            card('La carta regalo da stampare', 'Faccia il regalo oggi stesso, prima ancora che il libro sia scritto. Chi lo riceve lo attiva quando vuole.', 'bookGiftCard', 'Esempio di carta regalo Life Story AI'),
          ],
        },
        finalCta: {
          title: 'Regali una storia da conservare',
          description: `Una biografia personale in regalo, con un libro stampato, foto illimitate e fino a ${maxPages} pagine.`,
          cta: { label: `Regala Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'È per me', href: links.start },
          info: `Soddisfatti o rimborsati entro ${productFacts.refundDays} giorni se il regalo non viene usato.`,
        },
        faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
      },
    }),

  autobiography: (base) =>
    mergeBase(base, {
      current: 'autobiography',
      nav: [
        { label: 'Regala', href: '/it/regalare-biografia' },
        { label: 'Esempi', href: '#examples' },
        { label: 'Prezzi', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Scrivere un’autobiografia con l’IA – Life Story AI',
          description:
            `Scriva la sua autobiografia con una biografa IA. Risponda a voce o per iscritto, aggiunga foto illimitate e riceva un libro fino a ${maxPages} pagine.`,
        },
        hero: {
          titleHtml: "Scriva la sua autobiografia con una <span class='highlight'>biografa IA personale</span>",
          description:
            'Trasformi i suoi ricordi in un’autobiografia curata, senza il blocco della pagina bianca. Lisa fa le domande, trascrive la sua voce, la aiuta a organizzare i capitoli e prepara il libro stampato.',
          cta: { label: `Inizia il mio libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: `Fino a ${maxPages} pagine stampate e foto illimitate`,
          image: 'exampleAutobiography',
          alt: 'Autobiografia stampata creata con Life Story AI',
        },
        assistantFeatures: {
          ...base.assistantFeatures,
          titleHtml: "Dal primo ricordo al libro finito, <span class='highlight'>Lisa la accompagna</span>",
          description:
            'Risponda con i suoi tempi, salti le domande che non fanno per lei e aggiunga i suoi capitoli quando arriva l’ispirazione.',
          checks: ['Risposte a voce o per iscritto', 'Domande illimitate', 'Foto illimitate'],
        },
        bookTypes: {
          title: 'Racconti la sua vita a modo suo',
          description: 'La sua autobiografia può essere cronologica, per temi, più riflessiva, o un po’ di tutto questo.',
          items: [
            card('Storia di una vita', 'Racconti tutta la sua vita: l’infanzia e le radici familiari, il lavoro, i viaggi, gli affetti e ciò che ha imparato.', 'bookLifeStory', 'Esempio di libro sulla storia di una vita'),
            card('Racconto libero', 'Scriva testi brevi, ricordi, riflessioni, lettere, o qualsiasi storia che conti per lei.', 'bookFreeNarrative', 'Esempio di racconto libero'),
            card('Viaggi e grandi tappe', 'Aggiunga capitoli sui luoghi, le svolte, le foto e i momenti che l’hanno fatta diventare la persona che è.', 'bookTravelBook', 'Esempio di capitolo di viaggio'),
          ],
        },
        finalCta: {
          title: 'Inizi oggi a scrivere la sua autobiografia',
          description: 'Non serve nessuna esperienza di scrittura. Parli con naturalezza, modifichi quello che vuole e riceva un libro stampato quando la sua storia è pronta.',
          cta: { label: `Inizia il mio libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Con il piano Libro stampato: accesso all’app, foto illimitate e una copia stampata.',
        },
        faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
      },
    }),

  motherBiography: (base) =>
    mergeBase(base, {
      current: 'motherBiography',
      nav: [
        { label: 'Regala', href: '/it/regalare-biografia' },
        { label: 'Per la nonna', href: '/it/biografia-nonna' },
        { label: 'Prezzi', href: '#new-pricing' },
      ],
      buyCta: { label: `Regala Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Scrivere la biografia della mamma – Life Story AI',
          description:
            `Raccolga i ricordi di sua madre in una biografia stampata: le domande giuste, foto illimitate e fino a ${maxPages} pagine per conservare la sua storia.`,
        },
        hero: {
          titleHtml: "Conservi la storia di sua madre in una <span class='highlight'>bella biografia stampata</span>",
          description:
            'Life Story AI aiuta sua madre a raccontare i ricordi che solo lei conosce: l’infanzia, la famiglia, il lavoro, l’amore, le tradizioni e i piccoli dettagli che tutti vogliono ricordare.',
          cta: { label: `Regalalo alla mamma – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo scriviamo insieme', href: links.start },
          info: 'Perfetto per un compleanno, per la Festa della mamma o come regalo di famiglia',
          image: 'heroFamilyBook',
          alt: 'Libro di ricordi con la biografia di una madre',
        },
        roles: {
          ...base.roles,
          titleHtml: "La biografia di sua madre, <span class='highlight'>facile da raccontare</span>",
          description:
            'Può intervistarla di persona, invitare fratelli e sorelle a partecipare, o lasciare che Lisa la guidi con le sue domande, senza fretta.',
          items: [
            card('Sua madre', 'Può rispondere a voce o per iscritto. Quando affiora un ricordo, Lisa fa con delicatezza altre domande per approfondirlo.', 'roleMainAuthor', 'Illustrazione di una madre autrice del libro'),
            card('Il ruolo di intervistatore', 'Si sieda accanto a sua madre, scelga le domande, registri le risposte e la aiuti a trasformare le chiacchierate in famiglia in capitoli.', 'roleInterviewer', 'Illustrazione dell’intervistatore'),
            card('Fratelli, sorelle e parenti', 'Inviti i familiari ad aggiungere foto, domande, date mancanti e i loro ricordi legati alla sua storia.', 'roleCoauthor', 'Illustrazione dei familiari coautori'),
          ],
        },
        bookTypes: {
          title: 'Una biografia costruita intorno alla sua vita',
          description: 'Dedichi il libro ai capitoli che la famiglia tiene di più a conservare.',
          items: [
            card('Infanzia e radici familiari', 'I luoghi in cui è cresciuta, l’atmosfera di casa e le persone che l’hanno resa quella che è.', 'bookBirthBook', 'Esempio di libro sui ricordi d’infanzia'),
            card('Amore, lavoro e maternità', 'Le storie dietro le scelte, le difficoltà, le feste e la vita di tutti i giorni in famiglia.', 'bookLifeStory', 'Esempio di biografia di una madre'),
            card('Storia di famiglia', 'I suoi ricordi insieme alle foto, ai luoghi, alle ricette, alle tradizioni e alla storia di tutta la famiglia.', 'bookFamilyHistory', 'Esempio di libro sulla storia di famiglia'),
          ],
        },
        finalCta: {
          title: 'Dia ai ricordi di sua madre un posto dove restare',
          description: `Crei una biografia stampata con foto illimitate e fino a ${maxPages} pagine di storie da rileggere in famiglia.`,
          cta: { label: `Regalalo alla mamma – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo scriviamo insieme', href: links.start },
          info: 'Può aiutarla a scrivere, intervistarla, o lasciare che sia Lisa a guidarla.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit', 'refund']),
      },
    }),

  grandmotherBiography: (base) =>
    mergeBase(base, {
      current: 'grandmotherBiography',
      nav: [
        { label: 'Regala', href: '/it/regalare-biografia' },
        { label: 'Per la mamma', href: '/it/biografia-madre' },
        { label: 'Prezzi', href: '#new-pricing' },
      ],
      buyCta: { label: `Regala Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Scrivere la biografia della nonna – Life Story AI',
          description:
            `Conservi i ricordi della nonna in una biografia stampata, con foto illimitate, le domande attente di una biografa IA e fino a ${maxPages} pagine.`,
        },
        hero: {
          titleHtml: "Trasformi i ricordi di sua nonna in un <span class='highlight'>tesoro di famiglia</span>",
          description:
            'Raccolga le storie della sua infanzia, delle tradizioni di famiglia, delle vecchie foto, dei luoghi del cuore e delle lezioni di vita, prima che nessuno ne parli più.',
          cta: { label: `Regalalo alla nonna – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo scriviamo insieme', href: links.start },
          info: 'Si risponde a voce: è semplice anche per chi non ama scrivere',
          image: 'exampleFamilyStory',
          alt: 'Biografia stampata di una nonna e storia della famiglia',
        },
        roles: {
          ...base.roles,
          titleHtml: "Raccolga i ricordi di <span class='highlight'>più generazioni</span>",
          description:
            'I nipoti possono fare domande, i genitori aggiungere dettagli, e la nonna rispondere con parole sue.',
          items: [
            card('La nonna', 'Racconta i suoi ricordi parlando con naturalezza, mentre Lisa trasforma le risposte in capitoli piacevoli da leggere.', 'roleMainAuthor', 'Illustrazione di una nonna autrice'),
            card('I nipoti intervistatori', 'Faccia le domande che ha sempre avuto in mente e conservi le risposte per la famiglia.', 'roleInterviewer', 'Illustrazione di un nipote intervistatore'),
            card('La famiglia', 'I parenti possono aggiungere foto, nomi, date, ricette, luoghi e storie che completano il libro.', 'roleCoauthor', 'Illustrazione dei familiari che collaborano'),
          ],
        },
        bookTypes: {
          title: 'Conservi le storie che solo la nonna può raccontare',
          description: 'Un libro fatto di ricordi, di storia della famiglia e dei dettagli che uniscono le generazioni.',
          items: [
            card('La biografia della nonna', 'La storia della sua infanzia, della vita adulta, della famiglia, del lavoro, dell’amore e di ciò che lascia agli altri.', 'bookLifeStory', 'Esempio di biografia di una nonna'),
            card('Storia di famiglia', 'I suoi ricordi insieme alle persone, ai luoghi, alle foto e alle tradizioni che la famiglia condivide.', 'bookFamilyHistory', 'Esempio di libro sulla storia di famiglia'),
            card('Un regalo che resta', 'Un ricordo stampato che figli e nipoti possono leggere, condividere e ordinare di nuovo.', 'bookGiftCard', 'Esempio di libro da lasciare in eredità'),
          ],
        },
        finalCta: {
          title: 'Conservi la storia della nonna finché si può ancora raccontare',
          description: `Una biografia guidata, con risposte a voce, foto illimitate e fino a ${maxPages} pagine stampate.`,
          cta: { label: `Regalalo alla nonna – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo scriviamo insieme', href: links.start },
          info: 'I familiari possono aiutare con le domande, le foto e le correzioni.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery', 'refund']),
      },
    }),

  childhoodBook: (base) =>
    mergeBase(base, {
      current: 'childhoodBook',
      nav: [
        { label: 'Regala', href: '/it/regalare-biografia' },
        { label: 'Storie di famiglia', href: '/it/biografia-madre' },
        { label: 'Prezzi', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Libro dei ricordi del bambino – Life Story AI',
          description:
            `I primi anni di suo figlio o sua figlia in un libro stampato: grandi tappe, storie di famiglia, foto illimitate e fino a ${maxPages} pagine.`,
        },
        hero: {
          titleHtml: "Crei un libro dei ricordi d’infanzia prima che <span class='highlight'>i piccoli dettagli svaniscano</span>",
          description:
            'Le grandi tappe, le frasi buffe, i riti di famiglia, i primi viaggi, gli anni di scuola e i momenti di ogni giorno: Life Story AI aiuta i genitori a trasformare i ricordi sparsi in un libro stampato.',
          cta: { label: `Crea il libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Foto illimitate, note vocali e capitoli modificabili',
          image: 'bookBirthBook',
          alt: 'Esempio di libro dei ricordi d’infanzia',
        },
        roles: {
          ...base.roles,
          titleHtml: "Il libro cresce <span class='highlight'>insieme alla vita</span>",
          description:
            'I genitori aggiungono ricordi in pochi istanti, i parenti contribuiscono con le loro storie, e tutto si può modificare finché il libro stampato non è pronto.',
          items: [
            card('Il genitore autore', 'Raccolga le grandi tappe, i ricordi di ogni giorno, le lettere e le foto finché sono ancora freschi.', 'roleMainAuthor', 'Illustrazione di un genitore autore'),
            card('L’altro genitore o i parenti', 'Inviti i familiari di fiducia ad aggiungere storie, date e foto dal loro punto di vista.', 'roleCoauthor', 'Illustrazione dei familiari coautori'),
            card('Il lettore di domani', 'Crei un libro che suo figlio o sua figlia potrà riscoprire da grande, pieno delle voci e dei dettagli dei primi anni.', 'bookBirthBook', 'Illustrazione di un libro d’infanzia'),
          ],
        },
        bookTypes: {
          title: 'Storie d’infanzia che meritano la stampa',
          description: 'Il libro è adatto ai primi mesi, alle tappe dell’infanzia, ai ricordi di scuola o a un ricordo di famiglia.',
          items: [
            card('Libro della nascita', 'La gravidanza, la nascita, le prime parole, i primi passi e i primissimi ricordi in famiglia.', 'bookBirthBook', 'Esempio di libro della nascita e dei primi mesi'),
            card('Gli anni dell’infanzia', 'I compleanni, i momenti di scuola, le gite, le frasi buffe, le tradizioni e le foto preferite.', 'bookLifeStory', 'Esempio di libro sugli anni dell’infanzia'),
            card('Libro dei ricordi di famiglia', 'Le storie di genitori, nonni, fratelli, sorelle e parenti che circondano il bambino o la bambina.', 'bookFamilyHistory', 'Esempio di libro dei ricordi di famiglia'),
          ],
        },
        finalCta: {
          title: 'Inizi il libro dei ricordi di suo figlio o sua figlia',
          description: `Trasformi le grandi tappe, le foto e le storie di famiglia in un libro stampato sull’infanzia, fino a ${maxPages} pagine.`,
          cta: { label: `Inizia il libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Può continuare a modificarlo finché non decide di stamparlo.',
        },
        faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
      },
    }),
};
