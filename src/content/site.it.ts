import type { LandingPageContent } from './types';
import { extraBookPrice, giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'it');
const startHref = registrationHref({ locale: 'it', product: 'standard' });
const giftHref = registrationHref({ locale: 'it', product: 'standard', gift: true });

export const itContent: LandingPageContent = {
  locale: 'it',
  meta: {
    title: 'Scrivere un libro sulla propria vita – Life Story AI',
    description:
      'Racconti una vita con una biografa IA: una domanda a settimana, a voce o per iscritto, e un libro stampato con le sue foto. Un regalo per i genitori.',
  },
  nav: {
    links: [
      { label: 'Regala', href: '/it/regalare-biografia' },
      { label: 'Esempi', href: '#examples' },
      { label: 'Funzioni', href: '#feature' },
      { label: 'Prezzi', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Accedi', href: 'https://app.life-story.ai/sign_in?locale=it' }],
    buyCta: { label: `Inizia il mio libro – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Racconti una vita con una biografa IA <span class='highlight'>e tenga tra le mani il libro stampato</span>",
    description:
      'Risponda a una domanda a settimana, a voce o per iscritto. Lisa, la nostra biografa IA, trasforma le risposte in capitoli, e lei riceve un libro stampato con le sue foto. Per raccontare la sua storia o quella di un genitore.',
    cta: { label: `Inizia il mio libro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Regala il libro', href: giftHref },
    info: 'Può iniziare a scrivere subito dopo il pagamento · Soddisfatti o rimborsati entro 30 giorni',
    image: 'heroFamilyBook',
    alt: 'Libro di ricordi Life Story AI',
  },
  trustpilot: {
    summary: `Voto su Trustpilot: ${productFacts.trustpilot.rating.replace('.', ',')} su 5`,
    reviews: `${productFacts.trustpilot.reviewCount} recensioni`,
  },
  testimonials: {
    title: 'Che cosa dicono di noi i nostri clienti',
    description: 'Altre recensioni sono sulla nostra pagina Trustpilot.',
    items: [
      {
        rating: '5 / 5',
        quote:
          'Ho provato Life Story insieme a un mio genitore ed è fantastico. È di una semplicità incredibile. Consiglio senz’altro Lisa a chi vuole raccogliere le storie di famiglia in modo facile e divertente.',
        author: 'Leggi la recensione di Octave',
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          'Usare Life Story è stata un’esperienza bellissima, che ha unito di più la nostra famiglia grazie ai preziosi ricordi del nonno. Lo consiglio vivamente a ogni famiglia che voglia conservare la propria storia in un modo così speciale.',
        author: 'Leggi la recensione di Julia',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          'Ho regalato Life Story a mia madre per il suo compleanno, per conservare una traccia della nostra famiglia in Italia e in Francia, e perché anche il mio piccolo Leo possa ricordarsi della sua famiglia e di tutti quei piccoli aneddoti. Il regalo le è piaciuto tantissimo.',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'Come funziona',
    steps: [
      {
        title: 'Per sé o come regalo',
        description:
          'Inizi il suo libro, oppure lo regali: subito dopo il pagamento riceve via email una carta regalo da stampare, con il suo messaggio. Può anche far spedire per posta un biglietto o un libro di benvenuto.',
      },
      {
        title: 'Una domanda a settimana',
        description:
          'Si risponde a voce o per iscritto, in più di 100 lingue e varianti. Lisa fa altre domande per approfondire e trasforma le risposte in capitoli che si possono modificare.',
      },
      {
        title: 'Il libro stampato tra le mani',
        description:
          'Aggiunga le foto e scelga la copertina. Quando la storia è pronta, il libro incluso nei piani Libro stampato e Famiglia viene spedito gratis in tutto il mondo.',
      },
    ],
  },
  roles: {
    titleHtml: "Una storia da scrivere <span class='highlight'>insieme</span>",
    description:
      'Inviti le persone care a partecipare al libro, ognuna con il suo ruolo: per scrivere insieme, o per fare le domande che hanno sempre voluto fare.',
    items: [
      {
        title: 'Autore principale',
        description:
          'Racconta la storia e può invitare altre persone a partecipare. Può essere anche chi ha regalato Life Story e aggiunge come coautore la persona che ha ricevuto il regalo.',
        image: 'roleMainAuthor',
        alt: 'Illustrazione dell’autore principale',
      },
      {
        title: 'Coautori',
        description:
          'Una o più persone che aiutano l’autore principale a scrivere. Possono aggiungere o modificare storie e hanno lo stesso livello di accesso dell’autore principale.',
        image: 'roleCoauthor',
        alt: 'Illustrazione dei coautori',
      },
      {
        title: 'Intervistatori',
        description:
          'Possono fare domande all’autore del libro, che risponde creando una storia. Per esempio: “Perché hai scelto di vivere in Francia dopo gli studi?” Non hanno accesso alle storie.',
        image: 'roleInterviewer',
        alt: 'Illustrazione degli intervistatori',
      },
      {
        title: 'Lettori',
        description:
          'Leggono le storie man mano che vengono scritte e possono proporre domande, ma non possono modificare nulla. Chi regala Life Story diventa lettore del libro appena il regalo viene attivato.',
        image: 'roleSubscriber',
        alt: 'Illustrazione di una famiglia di lettori',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Si lasci guidare da Lisa, la sua <span class='highlight'>biografa personale</span>",
    description: 'Lisa è la nostra intelligenza artificiale. Fa le domande, ascolta le risposte e aiuta a creare il libro, a voce o per iscritto.',
    items: [
      {
        icon: 'clipboard',
        title: 'Basta rispondere alle domande',
        description:
          'Per esempio: “Dove ha passato l’infanzia?”, “Quanti fratelli e sorelle aveva?”, “Com’era la casa della sua infanzia?”, “Che lavoro facevano i suoi genitori?”',
      },
      {
        icon: 'profile',
        title: 'Domande personalizzate',
        description:
          'Lisa fa domande pertinenti, che partono dalle risposte già date. Per esempio: “Senza fratelli né sorelle, come passava il tempo durante l’infanzia?”',
      },
      {
        icon: 'list',
        title: 'Domande da scegliere, o da aggiungere',
        description:
          'Chi racconta può sempre scegliere tra più domande: rispondere ad alcune e saltarne altre. E lei può aggiungere tutte le domande che vuole, senza limiti.',
      },
      {
        icon: 'spark',
        title: 'Le parli come a una persona',
        description:
          'Lisa conosce il suo libro. Può chiederle che cosa raccontare adesso, farle rileggere una storia o farle spostare un capitolo. Lisa le mostra che cosa cambierebbe, e la decisione resta a lei.',
      },
      {
        icon: 'edit',
        title: 'Contano anche le vecchie lettere e le registrazioni',
        description:
          'Invii a Lisa la foto di una pagina scritta a mano, o una registrazione. Lisa ne ricava il testo, lei lo controlla e, dopo il suo sì, diventa una storia del libro.',
      },
      {
        icon: 'collaboration',
        title: 'Con un intervistatore o in piena autonomia',
        description:
          'Può sedersi accanto a suo padre o a sua madre e usare l’app al suo posto, oppure mostrare una volta come funziona e lasciare che continui per conto proprio.',
      },
    ],
    checks: ['Domande personalizzate', 'Risposte facili e veloci', 'Non serve saper scrivere bene'],
    image: 'lisa-it',
    alt: 'Una conversazione con Lisa: l’autrice chiede che cosa raccontare adesso, e Lisa propone una storia',
  },
  bookTypes: {
    title: 'Un libro unico, come la sua storia',
    description: 'Ecco alcuni esempi di libri che può creare, per conto suo o insieme ad altri:',
    items: [
      {
        title: 'Storia di una vita',
        description:
          'Racconti la sua storia in un libro, a modo suo e con i suoi tempi: in ordine cronologico, per temi o in forma del tutto libera.',
        image: 'bookLifeStory',
        alt: 'Esempio di libro sulla storia di una vita',
      },
      {
        title: 'Storia di famiglia',
        description:
          'Racconti la storia della sua famiglia in un bel libro, per conto suo o insieme agli altri. Aggiunga le foto: ognuno potrà ordinare la propria copia.',
        image: 'bookFamilyHistory',
        alt: 'Esempio di libro sulla storia di famiglia',
      },
      {
        title: 'Libro della nascita',
        description:
          'Racconti in un bel libro la nascita o i primi anni di suo figlio o sua figlia, finché i ricordi sono ancora freschi. Con foto illimitate.',
        image: 'bookBirthBook',
        alt: 'Esempio di libro della nascita',
      },
      {
        title: 'Racconto libero',
        description:
          'Racconti la storia della sua coppia o di una persona cara, oppure conservi le sue riflessioni, il suo percorso professionale e tutto ciò che conta per lei.',
        image: 'bookFreeNarrative',
        alt: 'Esempio di racconto libero',
      },
      {
        title: 'Diario di viaggio',
        description:
          'Trasformi in un libro un viaggio importante. Inviti le persone care a scrivere con lei, durante o dopo il viaggio, e aggiunga foto illimitate.',
        image: 'bookTravelBook',
        alt: 'Esempio di diario di viaggio',
      },
      {
        title: 'Carta regalo',
        description:
          'Regali Life Story AI a una persona cara e lasci che decida che cosa raccontare. Un regalo originale per genitori, nonni e familiari stretti.',
        image: 'bookGiftCard',
        alt: 'Carta regalo Life Story AI',
      },
    ],
  },
  weeklyFlow: {
    title: 'Raccontare la propria storia in un libro non è mai stato così facile',
    description: 'Lisa pensa a tutto',
    items: [
      {
        title: 'Ogni settimana una domanda di Lisa via email',
        description:
          'Ogni settimana Lisa invia una nuova domanda via email. Basta rispondere. E se vuole, può rispondere a più domande.',
        image: 'weeklyQuestion-it',
        alt: 'Esempio di domanda della settimana',
      },
      {
        titleHtml: "Niente da scrivere, <span class='highlight'>basta parlare</span>",
        title: 'Niente da scrivere, basta parlare',
        description:
          'Non serve scrivere nulla: lei parla, e le sue parole appaiono sulla pagina. La dettatura ascolta la lingua del suo libro, da scegliere tra più di 100 lingue e varianti.',
        video: 'voiceDemo-it',
        alt: 'Dimostrazione di una risposta a voce',
      },
      {
        title: 'Un testo piacevole da leggere, con la sua voce',
        description:
          'Lisa può correggere o riscrivere un paragrafo, nello stile che sceglie lei. La nuova versione appare sotto il suo testo, che viene sostituito solo se lo decide lei.',
        image: 'rewrite-it',
        alt: 'Un paragrafo così come è stato dettato e, sotto, la versione proposta da Lisa',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Personalizzi e condivida il suo libro</span>",
    description: 'Dia il tocco finale prima di ricevere la copia stampata.',
    items: [
      {
        icon: 'cover',
        title: 'Personalizzi la copertina',
        description: 'Scelga una delle otto copertine, aggiunga la sua foto e il titolo, e faccia girare il libro sullo schermo.',
      },
      {
        icon: 'photo',
        title: 'Metta le foto dentro le storie',
        description: 'Aggiunga tutte le foto che vuole, tra un paragrafo e l’altro, proprio dove servono. Le vecchie foto scure o storte si possono ritoccare nell’app.',
      },
      {
        icon: 'edit',
        title: 'Modifichi, elimini o aggiunga contenuti',
        description: 'Può modificare o eliminare qualsiasi testo. Può anche aggiungere al libro domande o storie sue.',
      },
      {
        icon: 'share',
        title: 'Condivida il libro con amici e familiari',
        description:
          'Crei link personalizzati con cui familiari e amici possono ordinare direttamente la propria copia. Loro ricevono il libro a casa, lei segue gli ordini dalla sua pagina personale.',
      },
    ],
    image: 'cover-it',
    alt: 'Tre libri stampati con copertine diverse',
  },
  pricing: {
    title: 'L’eredità più bella che lascerà a chi ama',
    description: 'Trasformi i suoi ricordi in un libro indimenticabile. Non serve nessuna esperienza di scrittura.',
    featuredBadge: 'Il più scelto',
    plans: [
      {
        name: 'LIBRO DIGITALE',
        description: 'Metta al sicuro i suoi ricordi in digitale. Potrà stamparli più tardi.',
        price: planPrice('starter', 'it'),
        cta: { label: 'Scegli Libro digitale', href: registrationHref({ locale: 'it', product: 'digital' }) },
      },
      {
        name: 'LIBRO STAMPATO',
        description: 'Trasformi i suoi ricordi in un bellissimo libro stampato.',
        price: authorPrice,
        featured: true,
        cta: { label: 'Scegli Libro stampato', href: startHref, primary: true },
      },
      {
        name: 'FAMIGLIA',
        description: `Il grande progetto di famiglia. Inviti tutti a partecipare per ${plans.family.access.it}.`,
        price: planPrice('family', 'it'),
        cta: { label: 'Scegli Famiglia', href: registrationHref({ locale: 'it', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Libro stampato',
        tooltipApplies: [false, true, true],
        tooltip: `Fino a ${productFacts.printedBookMaxColorPages} pagine a colori`,
        values: [
          '❌ Nessun libro stampato',
          `<strong>✅ ${plans.author.includedBooks} libro a colori incluso</strong>`,
          `<strong>📚 ${plans.family.includedBooks} libri a colori inclusi</strong>`,
        ],
      },
      {
        label: 'Foto',
        tooltip: 'Foto e illustrazioni a colori',
        values: ['♾️ Foto illimitate', '♾️ Foto illimitate', '♾️ Foto illimitate'],
      },
      {
        label: 'Consegna',
        tooltipApplies: [false, true, true],
        tooltip: 'Consegna dei libri inclusi nel piano',
        values: ['—', '✈️ Consegna gratuita in tutto il mondo', '✈️ Consegna gratuita in tutto il mondo'],
      },
      {
        label: 'Partecipanti',
        tooltip: 'Il numero di persone che scrivono nel libro, il proprietario compreso. Può invitare quanti intervistatori e lettori vuole',
        values: [
          `Individuale, ${plans.starter.contributors} autore`,
          '👥 <strong>In due (lei + 1 ospite)</strong>',
          `<strong>👨‍👩‍👧‍👦 Famiglia (fino a ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'Biografa IA',
        tooltip: 'Dettatura, domande personalizzate, conversazione con Lisa, aiuto nella scrittura e altro ancora',
        values: ['Inclusa', 'Inclusa, <strong>limite giornaliero di IA doppio</strong>', 'Inclusa, <strong>limite giornaliero di IA doppio</strong>'],
      },
      {
        label: 'Durata dell’accesso',
        tooltip: 'Inizia quando si usa il codice di attivazione, non il giorno dell’acquisto',
        values: [plans.starter.access.it, plans.author.access.it, plans.family.access.it],
      },
      {
        label: 'Libro in più',
        values: [
          `${extraBookPrice('starter', 'it')} / libro`,
          `${extraBookPrice('author', 'it')} / libro`,
          `<strong>${extraBookPrice('family', 'it')} / libro</strong> 🔥`,
        ],
      },
      {
        label: 'Versione digitale',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 Soddisfatti o rimborsati entro ${productFacts.refundDays} giorni`,
    description:
      `Se il libro non convince lei o la persona a cui l’ha regalato, o se il regalo non viene mai usato, può chiedere il rimborso completo del suo piano entro ${productFacts.refundDays} giorni dall’acquisto, purché nessun libro sia già stato stampato.`,
  },
  examples: {
    title: 'Esempi di libri',
    description: 'Ecco che cosa riceverà alla fine.',
    items: [
      { image: 'exampleGift', alt: 'Esempio di libro regalato' },
      { image: 'exampleAutobiography', alt: 'Esempio di autobiografia stampata' },
      { image: 'exampleFamilyStory', alt: 'Esempio di storia di famiglia stampata' },
    ],
  },
  privacy: {
    title: 'Rispettiamo la sua privacy',
    descriptionHtml: 'I suoi dati sono protetti e non vengono mai venduti. Le aziende che ci aiutano a fornire il servizio sono elencate nella nostra <a href="/it/privacy-policy/">informativa sulla privacy</a>.',
  },
  finalCta: {
    title: 'Metta al sicuro adesso le storie che contano',
    description: 'Un regalo originale e molto personale per un genitore, per una nonna o per sé.',
    cta: { label: `Inizia il mio libro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Regala il libro', href: giftHref },
    info: `${plans.author.access.it} di accesso all’app, prima copia stampata inclusa.`,
  },
  faq: {
    title: 'Domande frequenti',
    items: [
      {
        id: 'what-is',
        question: 'Che cos’è Life Story AI?',
        answer:
          'Life Story AI è un’app che usa l’intelligenza artificiale per aiutarla a scrivere la sua autobiografia o la biografia di un genitore.',
      },
      {
        id: 'what-am-i-buying',
        question: 'Che cosa acquisto esattamente?',
        answer:
          `Il prodotto finale è un vero libro, fino a ${productFacts.printedBookMaxColorPages} pagine, stampato e spedito a casa sua. Può scegliere lo stile, personalizzare la copertina e modificare o eliminare i capitoli come preferisce. Con il piano Libro digitale acquista solo la versione digitale.`,
      },
      {
        id: 'lisa',
        question: 'Chi è Lisa?',
        answer:
          'Lisa è l’intelligenza artificiale che le fa da biografa personale. Può parlarle a voce o scriverle. Lisa fa domande, propone che cosa raccontare dopo, aiuta con il testo e organizza i capitoli, ma l’ultima parola è sempre di chi scrive.',
      },
      {
        id: 'for-someone-else',
        question: 'Posso scrivere la biografia di un’altra persona, per esempio di mia madre o di mia nonna?',
        answer: 'Sì. In questo caso lei diventa l’intervistatore e usa l’app insieme alla persona che racconta.',
      },
      {
        id: 'participants',
        question: 'Quante persone possono partecipare alla scrittura di un libro?',
        answer: 'Dipende dal piano: una sola persona con Libro digitale, due con Libro stampato e fino a 10 partecipanti con Famiglia. Contano tutte le persone che scrivono, compreso il proprietario. Gli intervistatori e i lettori non contano.',
      },
      {
        id: 'languages',
        question: 'Quali lingue posso usare?',
        answer:
          'L’app è disponibile in italiano, inglese, francese, spagnolo, tedesco, portoghese e cinese semplificato. Il libro si può scrivere e dettare in più di 100 lingue e varianti.',
      },
      {
        id: 'several-books',
        question: 'Posso avere più libri?',
        answer:
          'Sì. Tutti i suoi libri, e quelli che i familiari condividono con lei, sono nello stesso account. Ogni libro ha il proprio piano, e chi partecipa a un libro acquistato ha il 30% di sconto sul prossimo. Acceda e prema Inizia un nuovo libro: lì trova i prezzi ridotti.',
      },
      {
        id: 'time-to-write',
        question: 'Quanto tempo ci vuole per scrivere un libro completo?',
        answer:
          'In genere servono tra le 10 e le 20 ore di registrazione, cioè più o meno da 3 a 6 pomeriggi.',
      },
      {
        id: 'gift',
        question: 'Posso regalare Life Story a qualcuno?',
        answer:
          `Sì. Subito dopo il pagamento riceve via email una carta regalo da stampare, con il nome della persona e il messaggio che lei ha scritto, e il codice di attivazione che servirà per iniziare. Può anche aggiungere un biglietto stampato (+ ${giftByPostPrice('card', 'it')}) o un libro di benvenuto (+ ${giftByPostPrice('book', 'it')}), spediti per posta, con la spedizione inclusa.`,
      },
      {
        id: 'gift-day',
        question: 'Che cosa riceve la persona il giorno del regalo, per esempio a Natale?',
        answer:
          'La carta regalo da stampare, con il nome della persona e il messaggio che lei ha scritto, e il codice di attivazione. Entrambi arrivano a lei, nella sua casella email, subito dopo il pagamento, quindi non c’è nessuna consegna da aspettare: stampi la carta o la inoltri via email. Se aggiunge un biglietto stampato o un libro di benvenuto, lo spediamo per posta all’indirizzo che preferisce: calcoli da 1 a 2 settimane per il biglietto e da 2 a 3 per il libro, di più nei paesi lontani. Quando vuole, la persona crea un account su app.life-story.ai, inserisce il codice e inizia a rispondere alle domande di Lisa. Il libro stampato arriva più tardi, quando la storia è scritta.',
      },
      {
        id: 'gift-follow',
        question: 'Posso seguire i progressi del libro che ho regalato?',
        answer:
          'Sì. Quando la persona attiva il regalo, lei riceve un’email con un link al libro. Può leggere le storie man mano che vengono scritte e proporre domande, ma non può modificare nulla. Chi riceve il regalo ne è informato prima di attivarlo e può toglierle l’accesso in qualsiasi momento.',
      },
      {
        id: 'devices',
        question: 'Chi riceve il regalo deve avere uno smartphone o un indirizzo email?',
        answer:
          'Lo smartphone non serve: Life Story funziona nel browser di un computer, di un tablet o di un telefono, e si può rispondere per iscritto o a voce. L’indirizzo email serve per creare l’account, e la domanda della settimana di Lisa arriva via email. Se suo padre o sua madre non ha un indirizzo email, può creare lei l’account e usare l’app insieme, come intervistatore.',
      },
      {
        id: 'access-start',
        question: 'Quando inizia il periodo di accesso?',
        answer:
          `Quando si usa il codice di attivazione, non il giorno dell’acquisto. Un regalo acquistato a dicembre e attivato a gennaio dà accesso a partire da gennaio: ${plans.author.access.it} con il piano Libro stampato, ${plans.starter.access.it} con Libro digitale e ${plans.family.access.it} con Famiglia.`,
      },
      {
        id: 'print-time',
        question: 'Quanto tempo richiedono la stampa e la consegna?',
        answer:
          'Circa 2 settimane dal momento in cui si ordina il libro, e circa 3 settimane a dicembre. Il libro viene stampato quando la storia è scritta e lei lo ordina dall’app.',
      },
      {
        id: 'extra-books',
        question: 'Posso ordinare altre copie?',
        answer: 'Sì. Se la prima copia le piace, può ordinarne altre al prezzo previsto dal suo piano.',
      },
      {
        id: 'own-texts',
        question: 'Posso scrivere testi o storie miei?',
        answer: 'Sì. I consigli e le domande di Lisa sono facoltativi: può raccontare la storia che vuole.',
      },
      {
        id: 'old-letters',
        question: 'Ho già delle lettere, un diario o delle registrazioni. Posso usarli?',
        answer:
          'Sì. Invii a Lisa le foto delle pagine, scritte a mano o a macchina, oppure i file audio. Lisa ne ricava il testo e le chiede come lo desidera: una storia o più di una, le sue parole così come sono o corrette. La scrittura a mano è difficile da leggere e qualche errore può restare, perciò legga prima il testo. Niente viene aggiunto al libro prima del suo sì.',
      },
      { id: 'question-limit', question: 'C’è un limite al numero di domande?', answer: 'No. Può rispondere a tutte le domande che vuole.' },
      {
        id: 'page-limit',
        question: 'C’è un limite di pagine per il libro?',
        answer: `Sì. Il libro stampato può avere al massimo ${productFacts.printedBookMaxColorPages} pagine.`,
      },
      { id: 'questions-per-week', question: 'Posso rispondere a più di una domanda a settimana?', answer: 'Sì. Può rispondere ogni settimana a tutte le domande che vuole.' },
      { id: 'photo-limit', question: 'C’è un limite al numero di foto?', answer: `No. Una storia può contenere tutte le foto che vuole, purché il libro non superi le ${productFacts.printedBookMaxColorPages} pagine.` },
      { id: 'photo-color', question: 'Le foto vengono stampate a colori?', answer: 'Sì.' },
      { id: 'support', question: 'Offrite un’assistenza clienti?', answer: 'Sì. In caso di problemi può contattarci via email o, dopo aver effettuato l’accesso, dalla pagina Aiuto dell’app.' },
      {
        id: 'refund',
        question: 'Qual è la vostra politica di rimborso?',
        answer:
          `Se l’acquisto non la soddisfa, basta inviare una richiesta di rimborso entro ${productFacts.refundDays} giorni dall’acquisto. Riceverà un rimborso completo. Non possiamo rimborsare i libri già stampati né i regali per posta già spediti. Per i regali, solo chi ha effettuato l’acquisto può chiedere il rimborso.`,
      },
      { id: 'format', question: 'Qual è il formato del libro stampato?', answer: 'Il libro stampato è in formato A5 (14,8 × 21 cm).' },
      { id: 'delivery', question: 'Dove consegnate?', answer: 'Consegniamo i libri stampati in tutto il mondo. I regali per posta arrivano in meno paesi: lo indica la pagina di acquisto.' },
      {
        id: 'print-location',
        question: 'Dove vengono stampati i libri?',
        answer:
          'Grazie alla rete di stampatori dei nostri partner, i libri vengono stampati e spediti dal Nord America, dall’Europa, dall’Australia o dall’India, a seconda di dove abita.',
      },
      { id: 'digital', question: 'Posso avere una versione digitale del mio libro?', answer: 'Sì. Può esportare il libro in PDF, ePub o testo in qualsiasi momento.' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Creato in Francia'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Carta regalo', href: giftHref },
          { label: 'Funzioni', href: '#feature' },
          { label: 'Prezzi', href: '#new-pricing' },
          { label: 'Privacy', href: '/it/privacy-policy' },
          { label: 'Condizioni d’uso', href: '/it/terms-of-service' },
          { label: 'Note legali', href: '/it/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'Domande frequenti', href: '#faq' },
          { label: 'Chi siamo', href: '/it/team' },
          { label: 'La nostra visione', href: '/it/vision' },
          { label: 'Blog', href: '/blog' },
        ],
      },
      {
        title: 'Vedi anche',
        links: [
          { label: 'Regalare una biografia', href: '/it/regalare-biografia' },
          { label: 'Autobiografia', href: '/it/autobiografia' },
          { label: 'Biografia della mamma', href: '/it/biografia-madre' },
          { label: 'Biografia della nonna', href: '/it/biografia-nonna' },
          { label: 'Il nostro impatto', href: '/it/impact' },
        ],
      },
    ],
  },
};
