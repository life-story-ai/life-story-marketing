import { productFacts } from './product-facts';
import type { TranslatedPages } from './types';

const maxPages = productFacts.printedBookMaxColorPages;

export const it: TranslatedPages = {
  chrome: {
    seeAlsoTitle: 'Vedi anche',
    variantLinks: {
      gift: { label: 'Regalare una biografia', href: '/it/regalare-biografia' },
      autobiography: { label: 'Autobiografia', href: '/it/autobiografia' },
      motherBiography: { label: 'Biografia della mamma', href: '/it/biografia-madre' },
      grandmotherBiography: { label: 'Biografia della nonna', href: '/it/biografia-nonna' },
      childhoodBook: { label: 'Libro d’infanzia', href: '/it/libro-infanzia' },
    },
    impact: { label: 'Il nostro impatto', href: '/it/impact' },
    productTruth: {
      customizationDescription: `Dia il tocco finale prima di ricevere un libro stampato fino a ${maxPages} pagine.`,
      photoTitle: 'Metta nelle storie tutte le foto che vuole',
      photoDescription: 'Le inserisca tra un paragrafo e l’altro, proprio dove servono. Le vecchie foto scure o storte si possono ritoccare nell’app.',
      printedRowLabel: 'Libro stampato',
      printedTooltip: `Fino a ${maxPages} pagine stampate a colori`,
      photoRowLabel: 'Foto',
      photoValue: 'Foto illimitate',
    },
  },
  impact: {
    title: 'Il nostro impatto',
    description: 'Scrivere la propria storia, che sia un’autobiografia, un libro di memorie familiari, un diario, un racconto di viaggio o la storia di una nascita o di un incontro, ha molti benefici documentati per la salute mentale, i legami sociali e la tutela del patrimonio culturale.',
    seoTitle: 'Il nostro impatto positivo | Life Story AI',
    seoDescription: 'Come Life Story AI sostiene la salute mentale, il dialogo tra generazioni, i legami sociali e il patrimonio culturale attraverso il racconto di sé.',
    heroTitle: 'Siamo una startup che punta all’impatto',
    introHtml: 'Scrivere la propria storia, che sia un’autobiografia, un libro di memorie familiari, un diario, un racconto di viaggio o la storia di una nascita o di un incontro, ha molti benefici documentati: per la <strong>salute mentale</strong>, per i <strong>legami sociali</strong> e per la tutela del <strong>patrimonio culturale</strong>.',
    benefits: [
      {
        title: 'Benessere psicologico',
        description: 'Diversi studi mostrano che la scrittura espressiva (storie di vita, diari e così via) ha effetti concreti sulla salute mentale.',
        alt: 'Illustrazione che rappresenta il benessere psicologico',
      },
      {
        title: 'Comprensione tra generazioni',
        description: 'Scrivere e trasmettere storie di vita ha un ruolo fondamentale nel dialogo tra le generazioni e ne rafforza la solidarietà.',
        alt: 'Illustrazione che rappresenta la comprensione tra generazioni',
      },
      {
        title: 'Legami sociali',
        description: 'Condividere storie personali con altri (familiari, amici o gruppi) crea un terreno comune e una storia condivisa con le persone più vicine.',
        alt: 'Illustrazione che rappresenta i legami sociali',
      },
      {
        title: 'Tutela del patrimonio culturale',
        description: 'Scrivere storie di vita contribuisce alla memoria collettiva e alla tutela del patrimonio culturale immateriale.',
        alt: 'Illustrazione che rappresenta la tutela del patrimonio culturale',
      },
    ],
    bodyHtml: `
      <p>Gli Obiettivi di sviluppo sostenibile (OSS) delle Nazioni Unite sono un piano d’azione mondiale per un futuro più giusto e sostenibile. Noi di Life Story AI siamo orgogliosi che la nostra missione sia in linea con i traguardi specifici di diversi di questi obiettivi, e che ogni storia personale diventi così un contributo al progresso di tutti.</p>
      <p><strong>Ecco come ci inseriamo in questo quadro mondiale</strong>:</p>
      <h3>Obiettivo 3: Salute e benessere</h3>
      <p>Il traguardo 3.4 mira a “ridurre di un terzo, entro il 2030, la mortalità prematura da malattie non trasmissibili attraverso la prevenzione e la cura e promuovere la salute mentale e il benessere”.<br>Il nostro contributo: con uno strumento di scrittura espressiva, Life Story AI partecipa attivamente alla promozione della salute mentale e del benessere. Mettere per iscritto il proprio percorso di vita è un metodo riconosciuto per migliorare la salute emotiva, chiarire i pensieri e attenuare gli effetti dello stress e dell’isolamento.</p>
      <h3>Obiettivo 11: Città e comunità sostenibili</h3>
      <p>Il traguardo 11.4 è esplicito: “Potenziare gli sforzi per proteggere e salvaguardare il patrimonio culturale e naturale del mondo”.<br>Il nostro contributo: rispondiamo direttamente a questo traguardo offrendo un modo moderno e accessibile di conservare il patrimonio culturale immateriale racchiuso nelle storie di vita. Ogni storia registrata è un frammento della nostra memoria collettiva, custodito e protetto per le generazioni future.</p>
      <h3>Obiettivo 10: Ridurre le disuguaglianze</h3>
      <p>Il traguardo 10.2 mira a “potenziare e promuovere, entro il 2030, l’inclusione sociale, economica e politica di tutti, a prescindere da età, sesso, disabilità, razza, etnia, origine, religione, stato economico o altro”.<br>Il nostro contributo: la nostra piattaforma dà voce a tutti, soprattutto alle persone anziane, le cui storie racchiudono una saggezza inestimabile. Favorendo il dialogo tra le generazioni e la condivisione delle esperienze, combattiamo l’isolamento e lavoriamo per una società più inclusiva, in cui ogni persona, a qualsiasi età, sia valorizzata.</p>
      <h3>Obiettivo 4: Istruzione di qualità</h3>
      <p>Il traguardo 4.7 mira a garantire che tutti i discenti acquisiscano le conoscenze e le competenze necessarie a promuovere lo sviluppo sostenibile, anche attraverso “la promozione di una cultura di pace e di non violenza, la cittadinanza globale e la valorizzazione della diversità culturale e del contributo della cultura allo sviluppo sostenibile”.<br>Il nostro contributo: le storie di vita create con la nostra IA diventano risorse educative uniche. Offrono punti di vista autentici sulla storia, sulla cultura e sui valori umani, e favoriscono una comprensione più profonda del mondo e un apprezzamento diretto della diversità culturale.</p>
    `,
    cta: {
      title: 'Siamo una startup con una missione: creare un impatto positivo, sociale e sulla salute, attraverso il racconto',
      subtitle: 'I benefici della scrittura di storie di vita',
      label: 'Leggi l’articolo sul blog (in inglese)',
    },
  },
  team: {
    title: 'Chi siamo',
    description: 'Le persone e l’IA dietro Life Story AI.',
    seoTitle: 'Chi siamo | Life Story AI',
    seoDescription: 'Conosca il team di Life Story AI e la visione che guida il prodotto.',
    heroTitle: 'Chi siamo.',
    heroSubtitle: 'Siamo un gruppo di persone e di IA con un obiettivo comune',
    members: {
      florian: { role: 'Cofondatore', description: 'Sviluppatore senior' },
      chaib: { role: 'Cofondatore', description: 'Cerca di rendere il mondo un posto migliore con la tecnologia digitale' },
      lisa: { role: 'Intelligenza artificiale', description: 'Aiuto le persone a scrivere la propria storia e quella della loro famiglia' },
      noemie: { role: 'UX/UI designer', description: 'Appassionata di arte e soprattutto di design' },
    },
  },
  vision: {
    title: 'La nostra visione',
    description: 'La nostra visione: conservare le storie di generazione in generazione.',
    seoTitle: 'La nostra visione | Life Story AI',
    seoDescription: 'Scopra la visione di Life Story AI e perché crediamo che ogni vita meriti di essere scritta e condivisa.',
    heroTitle: 'La nostra visione',
    subtitle: 'Verba volant, scripta manent: le parole volano, gli scritti restano',
    html: `
      <p>La nostra epoca è segnata dall’immediatezza delle immagini, delle storie e dei video di 6 secondi. Per molti, questo è tutto ciò che resterà alla famiglia, agli amici o al mondo. Noi crediamo che non debba essere per forza così. Per questo vogliamo rendere accessibile a tutti ciò che un tempo era riservato ai re, alle persone famose o ai ricchi: la biografia.</p>
      <p>I progressi tecnologici legati all’intelligenza artificiale (GPT-4, OpenAI Whisper e altri) offrono a tutti la possibilità di scrivere gli eventi importanti della propria vita e di condividerli con le persone care.</p>
      <p>Per farlo, il libro è il mezzo migliore. Scrivere una biografia permette di rallentare e di riflettere su di sé. Mettere in parole il proprio percorso è una forma di terapia per la mente, un modo per vivere meglio.</p>
      <p>È anche un modo per raccontare la storia della propria coppia, della propria famiglia o di una persona cara che purtroppo non c’è più.</p>
      <p>Creiamo un legame tra le generazioni, un racconto della famiglia o della comunità per chi verrà dopo di noi.</p>
      <p>Rendendo leggibile e visibile l’intreccio di tutte queste vite quotidiane, speriamo di raccontare la straordinaria storia ordinaria dell’umanità.<br>Con il desiderio che questo la renda migliore.</p>
    `,
  },
  terms: {
    title: 'Condizioni d’uso',
    description: 'Le condizioni che regolano l’uso dei servizi di Life Story AI.',
    seoTitle: 'Condizioni d’uso | Life Story AI',
    seoDescription: 'Legga le condizioni d’uso che regolano l’utilizzo dei prodotti e dei servizi di Life Story AI.',
    heroTitle: 'Condizioni d’uso',
    heroSubtitle: 'Ultimo aggiornamento: 28 dicembre 2026',
    html: `
            <p>Grazie per aver scelto i nostri prodotti e servizi. I Servizi sono forniti da Florian Noirbent, imprenditore individuale (entrepreneur individuel), con sede in 5 bis rue des Perrais, 41100 Naveil, Francia.</p>
            <h3>1. Accettazione delle condizioni</h3>
            <p>Utilizzando i servizi di Life Story AI, lei accetta di rispettare le presenti condizioni. La invitiamo a leggerle con attenzione.</p>
            <h3>2. Uso dei nostri Servizi</h3>
            <p><strong>Rispetto delle regole:</strong> Deve rispettare tutte le linee guida e le norme relative ai Servizi.</p>
            <p><strong>Uso corretto:</strong> Non faccia un uso improprio dei nostri Servizi. Non deve interferire con i nostri Servizi né tentare di accedervi con modalità diverse dall’interfaccia e dalle istruzioni che forniamo.</p>
            <h3>3. Privacy</h3>
            <p>La sua privacy è di primaria importanza. La nostra Informativa sulla privacy spiega in dettaglio come trattiamo i suoi dati personali e tuteliamo la sua privacy quando utilizza i nostri Servizi.</p>
            <h3>4. I suoi contenuti nei nostri Servizi</h3>
            <p><strong>Diritti di proprietà:</strong> Lei conserva tutti i diritti di proprietà intellettuale sui contenuti che invia tramite i nostri Servizi.</p>
            <p><strong>Licenza concessa a Life Story AI:</strong> Inviando contenuti, lei concede a Life Story AI una licenza limitata per utilizzarli, ospitarli e conservarli nell’ambito della fornitura dei nostri Servizi.</p>
            <h3>5. Modifica e cessazione dei nostri Servizi</h3>
            <p>Ci riserviamo il diritto di modificare o interrompere un Servizio in qualsiasi momento. Lei può liberamente smettere di utilizzare i nostri Servizi in qualsiasi momento.</p>
            <h3>6. Rimborsi</h3>
            <p>Può ottenere il rimborso completo del suo piano se lo chiede entro 30 giorni dall’acquisto, purché nessun libro sia stato stampato. Non possiamo rimborsare un libro già stampato. Se il piano era un regalo, solo chi lo ha acquistato può chiedere il rimborso.</p>
            <p>I regali per posta (il biglietto stampato e il libro di benvenuto) sono esclusi da questa politica di rimborso una volta spediti: il loro prezzo non viene rimborsato. Il piano resta rimborsabile come descritto sopra. Il libro di benvenuto non conta qui come libro stampato.</p>
            <p>Per chiedere un rimborso, ci scriva via email o dalla pagina dei contatti dell’app, indicando l’indirizzo email usato per l’acquisto. Questo diritto al rimborso si aggiunge ai diritti che la legge le riconosce come consumatore.</p>
            <p>Se ha pagato nell’app per iPhone, questo diritto al rimborso entro 30 giorni non si applica: solo Apple può rimborsarla, secondo le proprie regole. Faccia la richiesta su <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Se ha pagato nell’app per Android, questo diritto si applica come descritto sopra: ci scriva.</p>
            <h3>7. Esclusione di garanzie</h3>
            <p>I nostri Servizi sono forniti “così come sono”. Nella misura consentita dalla legge, escludiamo ogni garanzia, espressa o implicita.</p>
            <h3>8. Limitazione di responsabilità</h3>
            <p>Life Story AI non potrà essere ritenuta responsabile di perdite indirette derivanti dall’uso dei nostri Servizi.</p>
            <h3>9. Revisione delle condizioni</h3>
            <p>Potremo modificare le presenti condizioni in futuro. Le modifiche non avranno effetto retroattivo.</p>
            <h3>10. Giurisdizione</h3>
            <p>Qualsiasi controversia relativa alle presenti Condizioni o ai Servizi sarà disciplinata dalle leggi francesi.</p>
            <h3>11. Contatti</h3>
            <p>Per qualsiasi domanda sulle presenti Condizioni, ci scriva a <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
  },
  privacy: {
    title: 'Informativa sulla privacy',
    description: 'Come Life Story AI tratta i dati personali.',
    seoTitle: 'Informativa sulla privacy | Life Story AI',
    seoDescription: 'Legga come Life Story AI raccoglie, utilizza, conserva e protegge i dati personali.',
    heroTitle: 'Informativa sulla privacy',
    heroSubtitle: 'Ultima modifica: 31 dicembre 2026',
    html: `
            <p>Life Story AI è pubblicato da Florian Noirbent, imprenditore individuale (entrepreneur individuel), con sede in 5 bis rue des Perrais, 41100 Naveil, Francia (SIREN 990 168 957). Florian Noirbent è il titolare del trattamento dei dati personali descritti in questa informativa.</p>
            <h3>1. Introduzione</h3>
            <p>Noi di Life Story AI rispettiamo la sua privacy e ci impegniamo a proteggerla. Questa Informativa sulla privacy spiega quali dati personali raccogliamo sul nostro sito (life-story.ai) e nella nostra app (app.life-story.ai e le nostre app per iPhone e Android), perché li raccogliamo, quali aziende li ricevono, per quanto tempo li conserviamo e quali sono i suoi diritti.</p>
            <h3>2. Dati che raccogliamo</h3>
            <p><strong>Il suo account:</strong> Il suo nome, il suo indirizzo email, la sua password se ne imposta una (conservata in forma di hash), la sua lingua e, se lo fornisce, il suo numero di telefono. Se accede con Google, Google ci comunica il suo indirizzo email. Se accede con Apple, Apple ci comunica il suo indirizzo email oppure, se sceglie di nasconderlo, l’indirizzo di inoltro che crea per lei e, la prima volta, il suo nome di battesimo se sceglie di condividerlo.</p>
            <p><strong>I suoi acquisti:</strong> Che cosa ha acquistato, l’importo, la data e il codice di attivazione. Per un regalo: il nome di chi lo riceve, il nome di chi lo regala (cioè il suo) e il messaggio personale che ha scritto. Per un regalo spedito per posta: anche il nome, l’indirizzo postale e il numero di telefono che ci indica per la consegna. Per un libro stampato: il nome, l’indirizzo postale, l’indirizzo email e il numero di telefono per la consegna. I dati della carta vengono inseriti presso il nostro fornitore di servizi di pagamento, Stripe: noi non vediamo né conserviamo mai il numero della sua carta. Se acquista un piano in un’app per telefono, il pagamento va ad Apple o a Google: noi riceviamo una prova dell’acquisto, mai i dati della sua carta. I libri stampati si pagano sempre tramite Stripe.</p>
            <p><strong>Le sue storie:</strong> I testi, le foto, le domande e le risposte che lei e le persone che invita aggiungete a un libro, e i dati della persona che racconta la storia, come il nome, il genere e l’anno di nascita. Una storia di vita parla spesso di altre persone e può contenere informazioni sensibili (salute, convinzioni, vita familiare): è lei a decidere che cosa scrivere.</p>
            <p><strong>La sua voce:</strong> Quando detta, il suono del suo microfono viene trasformato in testo. Non conserviamo la registrazione.</p>
            <p><strong>Le sue conversazioni con Lisa e le note di Lisa:</strong> I messaggi che scambia con Lisa, l’assistente dell’app, e le note che Lisa o lei conservate su un libro. Sono conservati insieme al suo account e al suo libro. Nell’app la sua conversazione è visibile soltanto a lei; le note sono condivise tra le persone che scrivono il libro.</p>
            <p><strong>Il registro delle attività di un libro:</strong> Che cosa è stato fatto in un libro, da chi e quando: per esempio una storia creata o modificata, il numero di parole aggiunte, una foto aggiunta, un capitolo spostato, una persona invitata. Questo registro può contenere il titolo di una storia, mai il suo testo.</p>
            <p><strong>Le persone che invita:</strong> L’indirizzo email delle persone che invita a leggere, a scrivere o a fare domande in un libro. Lo usiamo solo per inviare loro l’invito e per dare loro accesso. La preghiamo di assicurarsi che queste persone siano d’accordo che lei lo condivida.</p>
            <p><strong>Dati raccolti automaticamente:</strong> Le pagine che visita, i link e i pulsanti su cui clicca, il tempo che trascorre, il tipo di dispositivo e di browser, il suo indirizzo IP, il sito da cui proviene e, se arriva da una pubblicità, l’identificativo del clic fornito dalla rete pubblicitaria (Google, Meta o TikTok). Quando accede, registriamo la data, il dispositivo e il luogo approssimativo (paese, regione, città) ricavato dal suo indirizzo IP. Conserviamo inoltre traccia delle email che le inviamo e, se ci scrive, dei suoi messaggi.</p>
            <h3>3. Come utilizziamo i suoi dati</h3>
            <p><strong>Fornitura del servizio:</strong> Per creare il suo account, aiutarla a scrivere il suo libro con l’aiuto dell’intelligenza artificiale, stamparlo e consegnarlo, riscuotere i pagamenti e inviarle le email del servizio (link di accesso, inviti, domande a cui rispondere, conferme di acquisto). Lo facciamo per eseguire il contratto che abbiamo con lei.</p>
            <p><strong>Misurazione, sicurezza e miglioramento:</strong> Per misurare le visite, capire come viene usato il servizio, sapere da dove provengono le nostre vendite, trovare e correggere gli errori, prevenire le frodi, invitare gli acquirenti a lasciare una recensione e sviluppare nuove funzioni. Lo facciamo sulla base del nostro legittimo interesse a gestire e migliorare il servizio.</p>
            <p><strong>Comunicazioni:</strong> Possiamo scriverle a proposito dei nostri servizi, delle promozioni e delle novità. Può opporsi in qualsiasi momento scrivendoci.</p>
            <p><strong>Obblighi di legge:</strong> Conserviamo i documenti richiesti dalle norme contabili e fiscali.</p>
            <p>Quando le chiediamo il consenso, per esempio per usare il microfono o per collegare un assistente di IA, può revocarlo in qualsiasi momento.</p>
            <h3>4. Intelligenza artificiale</h3>
            <p>Life Story AI si affida a un’intelligenza artificiale gestita da altre aziende.</p>
            <p><strong>Aiuto alla scrittura:</strong> Per proporre domande, correzioni, riassunti, titoli e capitoli, inviamo ai modelli di OpenAI il testo delle sue storie, le domande e le sue risposte, e i dati del libro (titolo, argomento, lingua, e nome, genere e anno di nascita della persona che racconta la storia). Non inviamo loro il suo indirizzo email. Il risultato torna nel suo libro, dove può conservarlo, modificarlo o eliminarlo. Un testo scritto da un’IA può contenere errori: la preghiamo di rileggerlo.</p>
            <p><strong>Conversazioni con Lisa:</strong> Quando parla con Lisa, inviamo ai modelli di OpenAI i suoi messaggi e le risposte di Lisa, le note del libro e ciò che serve a Lisa per risponderle: i dati del libro, le storie che Lisa legge, la pagina aperta, un riassunto delle attività recenti del libro, il suo nome, e i nomi e i ruoli delle persone che partecipano al libro. Il nostro team può leggere una conversazione quando è necessario per aiutarla o per risolvere un problema. Se chiede a Lisa di trasmettere una domanda al nostro team, Lisa ce ne invia un breve riassunto.</p>
            <p><strong>Le sue foto:</strong> Perché Lisa e i riassunti delle sue storie tengano conto di ciò che mostrano le sue foto, inviamo ai modelli di OpenAI le foto inserite nelle sue storie e la foto della copertina. L’IA descrive ognuna a parole, e noi conserviamo questa descrizione insieme alla foto. L’IA ha l’istruzione di non dire né ipotizzare mai chi siano le persone. La descrizione può contenere errori. Viene eliminata insieme alla foto.</p>
            <p><strong>Dettatura:</strong> Quando detta, il suo browser invia il suono del microfono direttamente a Deepgram, che restituisce il testo. Noi non riceviamo né conserviamo il suono.</p>
            <p><strong>Foto e registrazioni inviate a Lisa:</strong> OpenAI riceve le foto, per vedere che cosa mostrano e leggere il loro testo, e anche il testo delle registrazioni; Deepgram riceve le registrazioni. I file passano da Cloudinary, che conserva i nostri file. Eliminiamo una registrazione una volta letta, al più tardi dopo una settimana, e una foto dopo una settimana. Conserviamo il loro testo con la sua conversazione. Una foto che Lisa mette in una storia su sua richiesta viene copiata in quella storia e resta con il suo libro.</p>
            <p><strong>Copie che conserviamo:</strong> Conserviamo nel nostro database una copia di ogni richiesta inviata all’IA e della relativa risposta, per controllare la qualità e i costi. Conserviamo inoltre un registro tecnico di queste richieste presso il nostro fornitore di statistiche, PostHog (modello utilizzato, durata, dimensioni). Questo registro può contenere una copia del testo inviato all’IA, compresi passaggi delle sue storie.</p>
            <p>OpenAI e Deepgram trattano questi dati secondo le proprie condizioni e i propri impegni in materia di privacy.</p>
            <h3>5. Assistenti di IA collegati (ChatGPT, Claude)</h3>
            <p>Dove questa opzione è disponibile, può collegare al suo account Life Story AI un assistente di IA come ChatGPT (OpenAI) o Claude (Anthropic). È facoltativo e avviene solo se è lei ad avviarlo: aggiunge Life Story AI nell’assistente, accede al suo account e approva l’accesso.</p>
            <p>Una volta collegato, l’assistente può, quando glielo chiede, leggere i suoi libri: titoli, capitoli, storie, foto con le didascalie e le descrizioni e, nei libri di cui lei è proprietario o coautore, le note, le impostazioni, l’attività recente, gli ordini di copie stampate e i nomi dei partecipanti. Se lo ha autorizzato, può anche aggiungere o modificare capitoli, storie, foto, note, domande e impostazioni del libro. Ciò che l’assistente legge viene inviato all’azienda che lo gestisce ed è poi trattato secondo le condizioni e l’informativa sulla privacy di quell’azienda e le impostazioni del suo account presso di essa, non secondo questa informativa. Da parte nostra, registriamo l’accesso che ha approvato e, per ogni azione dell’assistente, quale è stata richiesta, se è riuscita e quanto tempo ha richiesto.</p>
            <p>Può scollegare un assistente in qualsiasi momento nell’app, nelle Impostazioni, alla voce “App di IA collegate”. Da quel momento l’assistente non ha più accesso ai suoi libri. Ciò che ha già letto resta soggetto all’informativa dell’assistente stesso.</p>
            <h3>6. Chi riceve i suoi dati</h3>
            <p>Non vendiamo i suoi dati personali. Li condividiamo solo come descritto in questa informativa, con le aziende che ci aiutano a gestire il servizio. Ognuna riceve solo ciò di cui ha bisogno:</p>
            <ul>
              <li><strong>OpenAI</strong> (aiuto alla scrittura e conversazioni con Lisa): testo delle sue storie, domande, risposte, dati del libro, le sue conversazioni con Lisa, le note del libro, le foto delle sue storie e della sua copertina e le foto che invia a Lisa.</li>
              <li><strong>Deepgram</strong> (dettatura e registrazioni): il suono del suo microfono e le registrazioni che invia a Lisa.</li>
              <li><strong>OVHcloud</strong> (hosting dell’app e del relativo database, in Francia): tutti i dati dell’app.</li>
              <li><strong>Google</strong>: accesso con Google, se lo sceglie; archiviazione dei nostri backup crittografati (Google Drive); pagamenti nell’app per Android (Google Play), con un identificativo tecnico del suo libro; Google ci segnala anche i rimborsi; Google Tag Manager e Google Analytics sul sito e nell’app aperta in un browser, non nelle app per telefono (pagine visitate, dispositivo, indirizzo IP, identificativi dei cookie). Quando viene acquistato un piano, anche in un’app per telefono, il nostro server segnala la vendita a Google Analytics (numero di vendita, prodotto, data e, se noto, importo), senza il suo nome né il suo indirizzo email. Google Tag Manager può anche caricare tag che misurano i risultati delle nostre campagne pubblicitarie.</li>
              <li><strong>Apple</strong>: accesso con Apple, se lo sceglie; pagamenti nell’app per iPhone (App Store), con un identificativo tecnico del suo libro; Apple ci segnala anche i rimborsi.</li>
              <li><strong>GitHub</strong> (hosting del sito life-story.ai): dati tecnici di connessione, come il suo indirizzo IP.</li>
              <li><strong>Cloudinary</strong> (archiviazione di foto, copertine e file dei libri).</li>
              <li><strong>Stripe</strong> (pagamenti e prevenzione delle frodi): i suoi dati di pagamento, nome, indirizzo email e segnali relativi al suo dispositivo e alla sua navigazione nell’app.</li>
              <li><strong>Cloudprinter o Lulu</strong> (stampa e consegna dei libri e dei regali spediti per posta): ciò che va stampato e il nome, l’indirizzo, l’indirizzo email e il numero di telefono per la consegna. Li trasmettono alla tipografia e al corriere.</li>
              <li><strong>Brevo</strong> (email): il suo nome, il suo indirizzo email, il contenuto delle email che le inviamo e le informazioni sul suo account e sul suo libro usate per inviare le email giuste. Le email inviate alle persone che invita contengono il suo nome e il suo messaggio. L’email che conferma un regalo spedito per posta riporta il nome e l’indirizzo di consegna.</li>
              <li><strong>Twilio e WhatsApp</strong> (promemoria delle domande su WhatsApp, quando questa opzione è attiva e ci ha dato il suo numero di telefono): il suo nome, il suo numero di telefono e la domanda.</li>
              <li><strong>PostHog</strong> (statistiche di utilizzo, segnalazioni di errori e registro tecnico delle richieste all’IA, con hosting nell’Unione europea): pagine visitate e clic, dispositivo, acquisti e, quando ha effettuato l’accesso, l’identificativo del suo account, il nome, l’indirizzo email e la lingua. PostHog può anche registrare lo svolgimento di una visita sullo schermo, in modo che possiamo rivederla per capire un problema; una registrazione di questo tipo può mostrare ciò che appare nella pagina.</li>
              <li><strong>Sentry</strong> (segnalazioni di errori): dettagli tecnici dell’errore, con l’identificativo del suo account e il suo indirizzo email.</li>
              <li><strong>Trustpilot</strong> (inviti a lasciare una recensione): il nome e l’indirizzo email dell’acquirente, dopo un acquisto.</li>
              <li><strong>IP2Location</strong> (luogo approssimativo al momento dell’accesso): il suo indirizzo IP.</li>
              <li><strong>Slack</strong> (le nostre notifiche interne): per un ordine di libri stampati, il nome e l’indirizzo di consegna; per una domanda che Lisa trasmette al nostro team, il relativo riassunto.</li>
            </ul>
            <p>Alcuni file tecnici delle nostre pagine vengono inoltre caricati da altri host (per esempio la libreria jQuery, o immagini ospitate da Umso), che vedono quindi il suo indirizzo IP.</p>
            <p><strong>Le persone che sceglie:</strong> Le persone che invita a un libro possono leggerlo o aggiungervi contenuti, secondo il ruolo che assegna loro.</p>
            <p><strong>Per motivi legali:</strong> Se richiesto dalla legge o se riteniamo in buona fede che sia necessario per proteggere i nostri diritti o i diritti di altri.</p>
            <h3>7. Trasferimenti internazionali di dati</h3>
            <p>La nostra app e il relativo database sono ospitati in Francia. Diverse delle aziende elencate sopra, come OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub e Lulu, hanno sede negli Stati Uniti o trattano dati in quel paese o in altri paesi al di fuori dell’Unione europea; i suoi dati possono quindi uscire dall’Unione europea. Queste aziende agiscono secondo le proprie condizioni e i propri impegni in materia di protezione dei dati; un trasferimento al di fuori dell’Unione europea deve essere coperto dalle garanzie previste dal Regolamento generale sulla protezione dei dati (GDPR), come una decisione di adeguatezza o le clausole contrattuali tipo. Può scriverci per saperne di più.</p>
            <h3>8. Cookie e tecnologie simili</h3>
            <p><strong>Necessari per il servizio:</strong> Un cookie mantiene aperta la sua sessione nell’app. Il suo browser conserva inoltre alcune preferenze (per esempio il fatto che ha già visto un’introduzione) e, sul sito, la provenienza della sua visita per la durata della visita stessa, in modo che sappiamo da dove arriva una vendita.</p>
            <p><strong>Misurazione e altri servizi:</strong> PostHog imposta un cookie, condiviso tra il sito e l’app, per riconoscere il suo browser da una pagina all’altra. Google Tag Manager e gli strumenti che carica, come Google Analytics, possono impostare i propri cookie. Stripe usa cookie per prevenire le frodi.</p>
            <p>Può bloccare o eliminare i cookie nelle impostazioni del suo browser. Senza il cookie di accesso non può usare l’app.</p>
            <h3>9. Conservazione dei dati</h3>
            <p>Conserviamo il suo account e i suoi libri finché il suo account è aperto. Non eliminiamo automaticamente gli account inattivi. Conserviamo anche le versioni precedenti delle sue storie, in modo che un testo possa essere ripristinato. Le sue conversazioni con Lisa, le note e il registro delle attività sono conservati allo stesso modo, finché esistono l’account e il libro.</p>
            <p>Può eliminare il suo account in qualsiasi momento, con il pulsante “Elimina il mio account” dove l’app lo propone, oppure scrivendoci. L’eliminazione chiude subito l’account: nessuno può più accedervi né aprirne i libri. Per 30 giorni possiamo restituirglielo su richiesta. Dopo 30 giorni, il suo profilo e i suoi libri vengono eliminati definitivamente, insieme alle sue conversazioni con Lisa, alle note dei suoi libri e ai relativi registri delle attività.</p>
            <p>Dopo l’eliminazione conserviamo due cose: i dati degli ordini pagati, per tutto il tempo richiesto dalle norme contabili, e i testi, le foto o le note che ha aggiunto a un libro che appartiene a un’altra persona, che restano in quel libro insieme alla traccia di ciò che vi è stato fatto. I dati eliminati scompaiono poi dai nostri backup crittografati man mano che questi scadono, il che richiede fino a circa due mesi.</p>
            <p>I dati tecnici legati al suo account (accessi, email inviate, richieste all’IA) sono conservati finché esiste l’account. Conserviamo i dati degli ordini pagati per tutto il tempo richiesto dalle norme contabili. Le aziende elencate sopra conservano i dati che ricevono per i periodi indicati nelle rispettive informative.</p>
            <p>Cancelliamo il nome, l’indirizzo di consegna e il numero di telefono di un regalo spedito per posta 90 giorni dopo la spedizione, e dopo circa 30 giorni se l’ordine non viene pagato o viene annullato. Degli ordini pagati conserviamo solo la città e il paese.</p>
            <h3>10. Sicurezza dei dati</h3>
            <p>Adottiamo misure di sicurezza per proteggere i suoi dati personali dall’accesso non autorizzato, dall’alterazione o dalla distruzione: connessioni crittografate, password sottoposte a hash, accesso limitato ai dati e backup crittografati. Nessun sistema è perfettamente sicuro; se un incidente riguarda i suoi dati, la informeremo come richiesto dalla legge.</p>
            <h3>11. I suoi diritti</h3>
            <p>Può consultare e modificare i suoi dati personali nelle impostazioni del suo account. Ha inoltre il diritto di chiederci una copia dei suoi dati (diritto di accesso), di farli rettificare o cancellare, di limitarne l’uso o di opporvisi, di riceverli in un formato riutilizzabile (diritto alla portabilità) e di revocare un consenso che ha dato.</p>
            <p>Per esercitare questi diritti, ci scriva all’indirizzo indicato sotto, se possibile dall’indirizzo email del suo account. Rispondiamo entro un mese. Se ritiene che non rispettiamo i suoi diritti, può presentare un reclamo all’autorità francese per la protezione dei dati, la CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>), o all’autorità del suo paese.</p>
            <h3>12. Modifiche a questa informativa</h3>
            <p>Possiamo aggiornare di tanto in tanto questa Informativa sulla privacy. La informeremo di eventuali modifiche pubblicando la nuova Informativa sulla privacy in questa pagina, con la relativa data.</p>
            <h3>13. Contatti</h3>
            <p>Per qualsiasi domanda su questa Informativa sulla privacy o sui suoi dati, contatti Florian Noirbent all’indirizzo <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>, o per posta all’indirizzo indicato all’inizio di questa pagina.</p>
          `,
  },
  legalNotice: {
    title: 'Note legali',
    description: 'Informazioni sull’editore e sull’hosting di Life Story AI.',
    seoTitle: 'Note legali | Life Story AI',
    seoDescription: 'Editore, contatti e hosting del sito web di Life Story AI.',
    heroTitle: 'Note legali',
    html: `
            <h3>Identificazione dell’editore e del sito web</h3>
            <ul>
              <li>Editore: Florian Noirbent, imprenditore individuale (entrepreneur individuel)</li>
              <li>SIREN: 990 168 957</li>
              <li>SIRET: 990 168 957 00019</li>
              <li>Indirizzo: 5 bis rue des Perrais, 41100 Naveil, Francia</li>
              <li>IVA: IVA non applicabile, articolo 293 B del Codice generale delle imposte francese (CGI)</li>
              <li>Sito web: <a href="/it">Life Story AI</a></li>
            </ul>
            <h3>Contatti</h3>
            <p>Persona di contatto: Florian Noirbent<br>Indirizzo email: <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Hosting</h3>
            <p>Applicazione e relativi dati: OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, Francia<br>Sito web: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Stati Uniti</p>
            <h3>Altro</h3>
            <p><a href="/it/terms-of-service/">Condizioni d’uso</a><br><a href="/it/privacy-policy/">Informativa sulla privacy</a></p>
          `,
  },
  structuredData: {
    plans: {
      starter: { name: 'Life Story AI – Libro digitale', description: `Libro digitale, ${productFacts.plans.starter.access.it} di accesso, nessun libro stampato.` },
      author: { name: 'Life Story AI – Libro stampato', description: `Un libro stampato a colori, ${productFacts.plans.author.access.it} di accesso, consegna gratuita in tutto il mondo.` },
      family: { name: 'Life Story AI – Famiglia', description: `Cinque libri stampati a colori, ${productFacts.plans.family.access.it} di accesso, fino a ${productFacts.plans.family.contributors} partecipanti.` },
    },
    product: 'Biografia guidata: si risponde a una domanda a settimana, a voce o per iscritto, una biografa IA trasforma le risposte in capitoli e si riceve un libro stampato.',
  },
  notFound: {
    title: 'Questa pagina non esiste',
    text: 'Il link potrebbe essere vecchio o contenere un errore. Queste pagine possono esserle utili:',
    home: 'Pagina iniziale',
    gift: 'Regala Life Story',
  },
  announcement: 'Annuncio',
};
