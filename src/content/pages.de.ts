import { productFacts } from './product-facts';
import type { TranslatedPages } from './types';

const maxPages = productFacts.printedBookMaxColorPages;

export const de: TranslatedPages = {
  chrome: {
    seeAlsoTitle: 'Siehe auch',
    variantLinks: {
      gift: { label: 'Biografie verschenken', href: '/de/biografie-verschenken' },
      autobiography: { label: 'Autobiografie', href: '/de/autobiografie' },
      motherBiography: { label: 'Biografie der Mutter', href: '/de/biografie-mutter' },
      grandmotherBiography: { label: 'Biografie der Großmutter', href: '/de/biografie-grossmutter' },
      childhoodBook: { label: 'Kindheitsbuch', href: '/de/kindheitsbuch' },
    },
    impact: { label: 'Wirkung', href: '/de/impact' },
    productTruth: {
      customizationDescription: `Geben Sie Ihrem Buch den letzten Schliff, bevor Sie es gedruckt erhalten, mit bis zu ${maxPages} Seiten.`,
      photoTitle: 'So viele Fotos in den Geschichten, wie Sie möchten',
      photoDescription: 'Setzen Sie sie zwischen die Absätze, zu denen sie gehören. Alte, dunkle oder schiefe Fotos können Sie in der App ausbessern.',
      printedRowLabel: 'Gedrucktes Buch',
      printedTooltip: `Bis zu ${maxPages} gedruckte Seiten in Farbe`,
      photoRowLabel: 'Fotos',
      photoValue: 'Unbegrenzt Fotos',
    },
  },
  impact: {
    title: 'Wirkung',
    description: 'Die eigene Geschichte aufzuschreiben, ob als Autobiografie, Familienchronik, Tagebuch, Reisebericht oder Erzählung einer Geburt oder Begegnung, tut nachweislich gut: der psychischen Gesundheit, den Beziehungen und dem Erhalt des Kulturerbes.',
    seoTitle: 'Was wir bewirken | Life Story AI',
    seoDescription: 'Wie Life Story AI durch das Erzählen die psychische Gesundheit, das Verständnis der Generationen, den Zusammenhalt und das Kulturerbe fördert.',
    heroTitle: 'Wir sind ein Start-up, das etwas bewirken will',
    introHtml: 'Die eigene Geschichte aufzuschreiben, ob als Autobiografie, Familienchronik, Tagebuch, Reisebericht oder Erzählung einer Geburt oder Begegnung, tut nachweislich gut: der <strong>psychischen Gesundheit</strong>, den <strong>Beziehungen</strong> und dem Erhalt des <strong>Kulturerbes</strong>.',
    benefits: [
      {
        title: 'Seelisches Wohlbefinden',
        description: 'Mehrere Studien zeigen, dass expressives Schreiben (Lebensgeschichten, Tagebücher usw.) spürbar auf die psychische Gesundheit wirkt.',
        alt: 'Illustration zum seelischen Wohlbefinden',
      },
      {
        title: 'Verständnis der Generationen',
        description: 'Lebensgeschichten aufzuschreiben und weiterzugeben ist für das Gespräch zwischen den Generationen besonders wichtig und stärkt ihren Zusammenhalt.',
        alt: 'Illustration zum Verständnis zwischen den Generationen',
      },
      {
        title: 'Soziale Bindungen',
        description: 'Wer persönliche Geschichten mit anderen teilt (Familie, Freundeskreis oder Gruppen), schafft Gemeinsamkeiten und eine gemeinsame Geschichte mit den Menschen, die ihm am nächsten sind.',
        alt: 'Illustration zu sozialen Bindungen',
      },
      {
        title: 'Erhalt des Kulturerbes',
        description: 'Aufgeschriebene Lebensgeschichten tragen zum kollektiven Gedächtnis und zum Erhalt des immateriellen Kulturerbes bei.',
        alt: 'Illustration zum Erhalt des Kulturerbes',
      },
    ],
    bodyHtml: `
      <p>Die Ziele für nachhaltige Entwicklung der Vereinten Nationen (Sustainable Development Goals, SDGs) sind ein weltweiter Plan für eine gerechtere und nachhaltigere Zukunft. Wir bei Life Story AI sind stolz darauf, dass unser Kernanliegen genau zu den Vorgaben mehrerer dieser Ziele passt: So wird jede persönliche Geschichte zu einem Beitrag zum gemeinsamen Fortschritt.</p>
      <p><strong>Das ist unser Platz in diesem weltweiten Rahmen</strong>:</p>
      <h3>SDG 3: Gesundheit und Wohlergehen</h3>
      <p>Zielvorgabe 3.4 lautet: „Bis 2030 die Frühsterblichkeit aufgrund von nichtübertragbaren Krankheiten durch Prävention und Behandlung um ein Drittel senken und die psychische Gesundheit und das Wohlergehen fördern.“<br>Unser Beitrag: Mit einem Werkzeug für expressives Schreiben fördert Life Story AI aktiv die psychische Gesundheit und das Wohlergehen. Den eigenen Lebensweg festzuhalten ist ein anerkannter Weg, das seelische Befinden zu verbessern, Gedanken zu klären und die Folgen von Stress und Einsamkeit zu mildern.</p>
      <h3>SDG 11: Nachhaltige Städte und Gemeinden</h3>
      <p>Zielvorgabe 11.4 ist eindeutig: „Die Anstrengungen zum Schutz und zur Wahrung des Weltkultur- und -naturerbes verstärken.“<br>Unser Beitrag: Wir tragen direkt zu dieser Vorgabe bei, denn wir bieten einen modernen und einfachen Weg, das immaterielle Kulturerbe zu bewahren, das in Lebensgeschichten steckt. Jede aufgezeichnete Geschichte ist ein Teil unseres kollektiven Gedächtnisses, bewahrt und geschützt für künftige Generationen.</p>
      <h3>SDG 10: Weniger Ungleichheiten</h3>
      <p>Zielvorgabe 10.2 lautet: „Bis 2030 alle Menschen unabhängig von Alter, Geschlecht, Behinderung, Rasse, Ethnizität, Herkunft, Religion oder wirtschaftlichem oder sonstigem Status zu Selbstbestimmung befähigen und ihre soziale, wirtschaftliche und politische Inklusion fördern.“<br>Unser Beitrag: Unsere Plattform gibt allen eine Stimme, vor allem älteren Menschen, deren Geschichten einen unschätzbaren Reichtum an Weisheit bergen. Indem wir das Gespräch zwischen den Generationen und den Austausch von Erfahrungen erleichtern, wirken wir der Einsamkeit entgegen und arbeiten an einer inklusiveren Gesellschaft, in der jeder Mensch in jedem Alter geschätzt wird.</p>
      <h3>SDG 4: Hochwertige Bildung</h3>
      <p>Zielvorgabe 4.7 soll sicherstellen, dass alle Lernenden die Kenntnisse und Fähigkeiten erwerben, die sie zur Förderung nachhaltiger Entwicklung brauchen, unter anderem durch „die Förderung einer Kultur des Friedens und der Gewaltlosigkeit, Weltbürgerschaft und die Wertschätzung kultureller Vielfalt und des Beitrags der Kultur zu nachhaltiger Entwicklung“.<br>Unser Beitrag: Die Lebensgeschichten, die mit unserer KI entstehen, werden zu einzigartigen Quellen für die Bildung. Sie zeigen Geschichte, Kultur und menschliche Werte aus echter, persönlicher Sicht und fördern so ein tieferes Verständnis der Welt und die Wertschätzung kultureller Vielfalt.</p>
    `,
    cta: {
      title: 'Wir sind ein Start-up mit einer Mission: durch Erzählen Gutes für Gesellschaft und Gesundheit bewirken',
      subtitle: 'Warum es guttut, Lebensgeschichten zu schreiben',
      label: 'Ganzen Artikel lesen (auf Englisch)',
    },
  },
  team: {
    title: 'Team',
    description: 'Lernen Sie die Menschen und die KI hinter Life Story AI kennen.',
    seoTitle: 'Team | Life Story AI',
    seoDescription: 'Lernen Sie das Team hinter Life Story AI kennen und erfahren Sie, welche Vision uns antreibt.',
    heroTitle: 'Wer wir sind',
    heroSubtitle: 'Wir sind Menschen und eine KI mit einem gemeinsamen Ziel',
    members: {
      florian: { role: 'Mitgründer', description: 'Senior-Entwickler' },
      chaib: { role: 'Mitgründer', description: 'Möchte die Welt mit digitaler Technik ein wenig besser machen' },
      lisa: { role: 'Künstliche Intelligenz', description: 'Ich helfe Menschen, ihre eigene Geschichte und die ihrer Familie zu schreiben' },
      noemie: { role: 'UX/UI-Designerin', description: 'Begeistert von Kunst und vor allem von Design' },
    },
  },
  vision: {
    title: 'Vision',
    description: 'Unsere Vision: Geschichten über Generationen hinweg bewahren.',
    seoTitle: 'Vision | Life Story AI',
    seoDescription: 'Die Vision hinter Life Story AI, und warum wir glauben, dass jedes Leben es verdient, aufgeschrieben und geteilt zu werden.',
    heroTitle: 'Vision',
    subtitle: 'Verba volant, scripta manent: Worte verfliegen, Geschriebenes bleibt',
    html: `
      <p>Unsere Zeit ist geprägt von schnellen Bildern, Storys und Videos von 6 Sekunden. Für viele wird das alles sein, was sie ihrer Familie, ihrem Freundeskreis oder der Welt hinterlassen. Wir glauben, dass es auch anders geht. Deshalb möchten wir allen zugänglich machen, was früher Königen, Berühmten und Reichen vorbehalten war: die Biografie.</p>
      <p>Die Fortschritte der künstlichen Intelligenz (GPT-4, OpenAI Whisper usw.) geben allen die Möglichkeit, die wichtigen Ereignisse ihres Lebens aufzuschreiben und mit ihren Angehörigen zu teilen.</p>
      <p>Das Buch ist dafür die beste Form. Eine Biografie zu schreiben lässt uns innehalten und über uns selbst nachdenken. Den eigenen Weg in Worte zu fassen ist eine Art Therapie für den Geist, ein Weg zu einem besseren Leben.</p>
      <p>Es ist auch eine Möglichkeit, die Geschichte einer Beziehung, der eigenen Familie oder eines lieben Menschen zu erzählen, der leider nicht mehr da ist.</p>
      <p>Wir schaffen eine Verbindung zwischen den Generationen, eine Erzählung der Familie oder der Gemeinschaft für alle, die nach uns kommen.</p>
      <p>Indem wir lesbar und sichtbar machen, wie sich all diese Alltagsleben kreuzen, hoffen wir, die außergewöhnliche, gewöhnliche Geschichte der Menschheit zu erzählen.<br>Mit dem Wunsch, dass sie dadurch besser wird.</p>
    `,
  },
  terms: {
    title: 'Nutzungsbedingungen',
    description: 'Bedingungen für die Nutzung der Dienste von Life Story AI.',
    seoTitle: 'Nutzungsbedingungen | Life Story AI',
    seoDescription: 'Lesen Sie die Bedingungen, die für die Nutzung der Produkte und Dienste von Life Story AI gelten.',
    heroTitle: 'Nutzungsbedingungen',
    heroSubtitle: 'Zuletzt aktualisiert: 28. Dezember 2026',
    html: `
            <p>Vielen Dank, dass Sie unsere Produkte und Dienste nutzen. Die Dienste werden angeboten von Florian Noirbent, Einzelunternehmer (entrepreneur individuel), 5 bis rue des Perrais, 41100 Naveil, Frankreich.</p>
            <h3>1. Annahme der Bedingungen</h3>
            <p>Durch die Nutzung der Dienste von Life Story AI erklären Sie sich damit einverstanden, diese Bedingungen einzuhalten. Bitte lesen Sie sie aufmerksam.</p>
            <h3>2. Nutzung unserer Dienste</h3>
            <p><strong>Einhaltung der Richtlinien:</strong> Sie müssen alle Richtlinien und Regeln einhalten, die für die Dienste gelten.</p>
            <p><strong>Ordnungsgemäße Nutzung:</strong> Verwenden Sie unsere Dienste nicht missbräuchlich. Sie dürfen unsere Dienste nicht stören und nicht versuchen, auf andere Weise als über die von uns bereitgestellte Oberfläche und nach unseren Anweisungen auf sie zuzugreifen.</p>
            <h3>3. Datenschutz</h3>
            <p>Der Schutz Ihrer Privatsphäre hat für uns höchste Bedeutung. In unserer Datenschutzerklärung steht im Einzelnen, wie wir mit Ihren personenbezogenen Daten umgehen und Ihre Privatsphäre schützen, wenn Sie unsere Dienste nutzen.</p>
            <h3>4. Ihre Inhalte in unseren Diensten</h3>
            <p><strong>Eigentumsrechte:</strong> Sie behalten alle Rechte des geistigen Eigentums an den Inhalten, die Sie über unsere Dienste übermitteln.</p>
            <p><strong>Lizenz für Life Story AI:</strong> Wenn Sie Inhalte übermitteln, räumen Sie Life Story AI eine beschränkte Lizenz ein, diese Inhalte im Rahmen der Erbringung unserer Dienste zu nutzen, zu hosten und zu speichern.</p>
            <h3>5. Änderung und Einstellung unserer Dienste</h3>
            <p>Wir behalten uns das Recht vor, einen Dienst jederzeit zu ändern oder einzustellen. Es steht Ihnen frei, die Nutzung unserer Dienste jederzeit zu beenden.</p>
            <h3>6. Erstattungen</h3>
            <p>Wir erstatten Ihnen den vollen Preis Ihres Pakets, wenn Sie dies innerhalb von 30 Tagen nach dem Kauf verlangen und noch kein Buch gedruckt wurde. Ein Buch, das bereits gedruckt wurde, können wir nicht erstatten. War das Paket ein Geschenk, kann nur die Person die Erstattung verlangen, die es gekauft hat.</p>
            <p>Geschenke per Post (die gedruckte Karte und das Willkommensbuch) sind nach dem Versand von dieser Erstattung ausgeschlossen: Deren Preis erstatten wir nicht. Das Paket selbst können wir weiterhin wie oben beschrieben erstatten. Das Willkommensbuch zählt hierbei nicht als gedrucktes Buch.</p>
            <p>Um eine Erstattung zu verlangen, schreiben Sie uns per E-Mail oder über die Kontaktseite der App und nennen Sie uns die E-Mail-Adresse, die beim Kauf verwendet wurde. Diese Garantie gilt zusätzlich zu Ihren gesetzlichen Rechten als Verbraucher.</p>
            <p>Wenn Sie in der iPhone-App bezahlt haben, gilt die 30-Tage-Garantie nicht: Nur Apple kann Ihnen das Geld erstatten, nach eigenen Regeln. Beantragen Sie die Erstattung auf <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Wenn Sie in der Android-App bezahlt haben, gilt die Garantie wie oben beschrieben: Schreiben Sie uns.</p>
            <h3>7. Gewährleistungsausschluss</h3>
            <p>Unsere Dienste werden in ihrer jeweils vorliegenden Form („as is“) bereitgestellt. Soweit gesetzlich zulässig, schließen wir jede ausdrückliche oder stillschweigende Gewährleistung aus.</p>
            <h3>8. Haftungsbeschränkung</h3>
            <p>Life Story AI haftet nicht für mittelbare Schäden, die sich aus der Nutzung unserer Dienste ergeben.</p>
            <h3>9. Änderung der Bedingungen</h3>
            <p>Wir können diese Bedingungen künftig überarbeiten. Änderungen gelten nicht rückwirkend.</p>
            <h3>10. Anwendbares Recht</h3>
            <p>Für alle Streitigkeiten im Zusammenhang mit diesen Bedingungen oder den Diensten gilt französisches Recht.</p>
            <h3>11. Kontakt</h3>
            <p>Bei Fragen zu diesen Bedingungen schreiben Sie uns bitte an <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
  },
  privacy: {
    title: 'Datenschutzerklärung',
    description: 'Wie Life Story AI mit Ihren Daten umgeht.',
    seoTitle: 'Datenschutzerklärung | Life Story AI',
    seoDescription: 'Lesen Sie, wie Life Story AI personenbezogene Daten erhebt, verwendet, speichert und schützt.',
    heroTitle: 'Datenschutzerklärung',
    heroSubtitle: 'Zuletzt geändert: 31. Dezember 2026',
    html: `
            <p>Life Story AI wird angeboten von Florian Noirbent, Einzelunternehmer (entrepreneur individuel), 5 bis rue des Perrais, 41100 Naveil, Frankreich (SIREN 990 168 957). Er ist der Verantwortliche für die Verarbeitung der personenbezogenen Daten, die in dieser Erklärung beschrieben sind.</p>
            <h3>1. Einleitung</h3>
            <p>Wir bei Life Story AI achten Ihre Privatsphäre und verpflichten uns, sie zu schützen. Diese Datenschutzerklärung erläutert, welche personenbezogenen Daten wir auf unserer Website (life-story.ai) und in unserer App (app.life-story.ai sowie unsere Apps für iPhone und Android) erheben, warum wir sie erheben, welche Unternehmen sie erhalten, wie lange wir sie aufbewahren und welche Rechte Sie haben.</p>
            <h3>2. Daten, die wir erheben</h3>
            <p><strong>Ihr Konto:</strong> Ihr Name, Ihre E-Mail-Adresse, Ihr Passwort, falls Sie eines festgelegt haben (als Hashwert gespeichert), Ihre Sprache und, falls Sie sie angeben, Ihre Telefonnummer. Wenn Sie sich mit Google anmelden, teilt uns Google Ihre E-Mail-Adresse mit. Wenn Sie sich mit Apple anmelden, teilt uns Apple Ihre E-Mail-Adresse mit oder, falls Sie sie verbergen, die Weiterleitungsadresse, die Apple dafür erstellt, sowie beim ersten Mal Ihren Vornamen, wenn Sie ihn freigeben.</p>
            <p><strong>Ihre Käufe:</strong> Was Sie gekauft haben, der Betrag, das Datum und Ihr Aktivierungscode. Bei einem Geschenk: der Name der beschenkten Person, Ihr Name und Ihre persönliche Nachricht. Bei einem Geschenk per Post: außerdem der Name, die Postanschrift und die Telefonnummer, die Sie uns für die Lieferung angeben. Bei einem gedruckten Buch: Name, Postanschrift, E-Mail-Adresse und Telefonnummer für die Lieferung. Ihre Kartendaten geben Sie bei unserem Zahlungsdienstleister Stripe ein: Wir sehen oder speichern Ihre Kartennummer nie. Wenn Sie ein Paket in einer unserer mobilen Apps kaufen, zahlen Sie an Apple oder Google: Wir erhalten einen Nachweis des Kaufs, nie Ihre Kartendaten. Gedruckte Bücher werden immer über Stripe bezahlt.</p>
            <p><strong>Ihre Geschichten:</strong> Die Texte, Fotos, Fragen und Antworten, die Sie und die von Ihnen eingeladenen Personen in ein Buch einfügen, sowie Angaben zu der Person, die erzählt, zum Beispiel Name, Geschlecht und Geburtsjahr. Eine Lebensgeschichte handelt oft auch von anderen Menschen und kann sensible Informationen enthalten (Gesundheit, Überzeugungen, Familienleben): Sie entscheiden, was Sie schreiben.</p>
            <p><strong>Ihre Stimme:</strong> Wenn Sie diktieren, wird der Ton Ihres Mikrofons in Text umgewandelt. Wir bewahren die Aufnahme nicht auf.</p>
            <p><strong>Ihre Gespräche mit Lisa und Lisas Notizen:</strong> Die Nachrichten, die Sie mit Lisa, der Assistentin der App, austauschen, und die Notizen, die sie oder Sie zu einem Buch festhalten. Beides wird mit Ihrem Konto und Ihrem Buch gespeichert. Ihr Gespräch können in der App nur Sie sehen; die Notizen teilen sich die Personen, die das Buch schreiben.</p>
            <p><strong>Das Protokoll eines Buches:</strong> Was in einem Buch getan wurde, von wem und wann: zum Beispiel eine neue oder geänderte Geschichte, die Zahl der hinzugefügten Wörter, ein hinzugefügtes Foto, ein verschobenes Kapitel, eine eingeladene Person. Dieses Protokoll kann den Titel einer Geschichte enthalten, nie ihren Text.</p>
            <p><strong>Personen, die Sie einladen:</strong> Die E-Mail-Adresse der Personen, die Sie einladen, in einem Buch zu lesen, zu schreiben oder Fragen zu stellen. Wir verwenden sie nur, um ihnen die Einladung zu senden und ihnen Zugang zu geben. Bitte vergewissern Sie sich, dass diese Personen mit der Weitergabe einverstanden sind.</p>
            <p><strong>Automatisch erhobene Daten:</strong> Die Seiten, die Sie besuchen, die Links und Schaltflächen, auf die Sie klicken, die Dauer Ihres Besuchs, die Art Ihres Geräts und Browsers, Ihre IP-Adresse, die Website, von der Sie kamen, und, falls Sie über eine Anzeige kamen, die Klick-Kennung des Werbenetzwerks (Google, Meta oder TikTok). Wenn Sie sich anmelden, erfassen wir das Datum, das Gerät und den ungefähren Ort (Land, Region, Stadt), der aus Ihrer IP-Adresse abgeleitet wird. Wir speichern auch, welche E-Mails wir Ihnen senden, und, wenn Sie uns schreiben, Ihre Nachrichten.</p>
            <h3>3. Wie wir Ihre Daten verwenden</h3>
            <p><strong>Erbringung des Dienstes:</strong> Um Ihr Konto zu erstellen, Ihnen mithilfe künstlicher Intelligenz beim Schreiben Ihres Buches zu helfen, es zu drucken und zu liefern, Zahlungen anzunehmen und Ihnen die E-Mails des Dienstes zu senden (Anmeldelinks, Einladungen, Fragen zum Beantworten, Kaufbestätigungen). Wir tun dies, um unseren Vertrag mit Ihnen zu erfüllen.</p>
            <p><strong>Messung, Sicherheit und Verbesserung:</strong> Um die Besucherzahlen zu messen, zu verstehen, wie der Dienst genutzt wird, zu wissen, woher unsere Verkäufe kommen, Fehler zu finden und zu beheben, Betrug zu verhindern, nach einem Kauf um eine Bewertung zu bitten und neue Funktionen zu entwickeln. Wir tun dies auf der Grundlage unseres berechtigten Interesses, den Dienst zu betreiben und zu verbessern.</p>
            <p><strong>Kommunikation:</strong> Wir können Ihnen zu unseren Diensten, Angeboten und Neuigkeiten schreiben. Sie können dem jederzeit widersprechen, indem Sie uns schreiben.</p>
            <p><strong>Gesetzliche Pflichten:</strong> Wir bewahren die Unterlagen auf, die das Buchhaltungs- und Steuerrecht verlangt.</p>
            <p>Wenn wir Sie um Ihre Einwilligung bitten, zum Beispiel um Ihr Mikrofon zu verwenden oder einen KI-Assistenten zu verbinden, können Sie sie jederzeit widerrufen.</p>
            <h3>4. Künstliche Intelligenz</h3>
            <p>Life Story AI stützt sich auf künstliche Intelligenz, die von anderen Unternehmen betrieben wird.</p>
            <p><strong>Hilfe beim Schreiben:</strong> Um Fragen, Korrekturen, Zusammenfassungen, Titel und Kapitel vorzuschlagen, senden wir den Modellen von OpenAI den Text Ihrer Geschichten, die Fragen und Ihre Antworten sowie die Angaben zum Buch (Titel, Thema, Sprache sowie Name, Geschlecht und Geburtsjahr der Person, die erzählt). Ihre E-Mail-Adresse senden wir ihnen nicht. Das Ergebnis kommt in Ihr Buch zurück, wo Sie es behalten, ändern oder löschen können. Von einer KI geschriebener Text kann Fehler enthalten: Bitte lesen Sie ihn noch einmal durch.</p>
            <p><strong>Gespräche mit Lisa:</strong> Wenn Sie mit Lisa sprechen, senden wir den Modellen von OpenAI Ihre Nachrichten und Lisas Antworten, die Notizen zum Buch und das, was sie braucht, um Ihnen zu antworten: die Angaben zum Buch, die Geschichten, die sie liest, die geöffnete Seite, eine Zusammenfassung dessen, was zuletzt im Buch geschehen ist, Ihren Namen sowie die Namen und Rollen der Personen, die am Buch beteiligt sind. Unser Team kann ein Gespräch lesen, wenn das nötig ist, um Ihnen zu helfen oder ein Problem zu beheben. Wenn Sie Lisa bitten, eine Frage an unser Team weiterzugeben, sendet sie uns eine kurze Zusammenfassung davon.</p>
            <p><strong>Ihre Fotos:</strong> Damit Lisa und die Zusammenfassungen Ihrer Geschichten wissen, was auf Ihren Fotos zu sehen ist, senden wir den Modellen von OpenAI die Fotos in Ihren Geschichten und das Foto auf Ihrem Umschlag. Die KI beschreibt jedes Foto in Worten, und wir bewahren diese Beschreibung mit dem Foto auf. Die KI ist angewiesen, niemals zu sagen oder zu erraten, wer die Personen sind. Die Beschreibung kann Fehler enthalten. Sie wird zusammen mit dem Foto gelöscht.</p>
            <p><strong>Diktieren:</strong> Wenn Sie diktieren, sendet Ihr Browser den Ton Ihres Mikrofons direkt an Deepgram, das den Text zurücksendet. Wir erhalten den Ton nicht und bewahren ihn nicht auf.</p>
            <p><strong>Fotos und Aufnahmen, die Sie Lisa senden:</strong> OpenAI bekommt die Fotos, um zu sehen, was sie zeigen, und um ihren Text zu lesen, sowie den Text der Aufnahmen; Deepgram bekommt die Aufnahmen. Die Dateien laufen über Cloudinary, das unsere Dateien speichert. Wir löschen eine Aufnahme, sobald sie gelesen ist, spätestens nach einer Woche, und ein Foto nach einer Woche. Ihren Text behalten wir bei Ihrem Gespräch. Ein Foto, das Lisa auf Ihren Wunsch in eine Geschichte einfügt, wird in diese Geschichte kopiert und bleibt bei Ihrem Buch.</p>
            <p><strong>Kopien, die wir aufbewahren:</strong> Wir bewahren eine Kopie jeder Anfrage an die KI und ihrer Antwort in unserer eigenen Datenbank auf, um Qualität und Kosten zu prüfen. Außerdem führen wir bei unserem Statistikanbieter PostHog ein technisches Protokoll dieser Anfragen (verwendetes Modell, Dauer, Größe). Dieses Protokoll kann eine Kopie des an die KI gesendeten Textes enthalten, einschließlich Passagen aus Ihren Geschichten.</p>
            <p>OpenAI und Deepgram verarbeiten diese Daten nach ihren eigenen Bedingungen und Datenschutzzusagen.</p>
            <h3>5. Verbundene KI-Assistenten (ChatGPT, Claude)</h3>
            <p>Wo diese Möglichkeit angeboten wird, können Sie einen KI-Assistenten wie ChatGPT (OpenAI) oder Claude (Anthropic) mit Ihrem Konto bei Life Story AI verbinden. Das ist freiwillig und geschieht nur, wenn Sie es selbst veranlassen: Sie fügen Life Story AI im Assistenten hinzu, melden sich bei Ihrem Konto an und erlauben den Zugang.</p>
            <p>Ist der Assistent verbunden, kann er auf Ihre Bitte hin Ihre Bücher lesen: Titel, Kapitel, Geschichten, Fotos mit Bildtexten und Beschreibungen sowie, in Ihren eigenen Büchern und denen, an denen Sie mitschreiben, die Notizen, die Einstellungen, die letzten Aktivitäten, die Bestellungen gedruckter Exemplare und die Namen der Beteiligten. Wenn Sie es erlaubt haben, kann er auch Kapitel, Geschichten, Fotos, Notizen, Fragen und Einstellungen des Buches hinzufügen oder ändern. Was der Assistent liest, wird an das Unternehmen gesendet, das ihn betreibt, und dort nach den Bedingungen und der Datenschutzerklärung dieses Unternehmens und den Einstellungen Ihres dortigen Kontos behandelt, nicht nach dieser Erklärung. Wir unsererseits speichern den Zugang, den Sie erlaubt haben, und zu jeder Aktion des Assistenten, welche aufgerufen wurde, ob sie funktioniert hat und wie lange sie gedauert hat.</p>
            <p>Sie können einen Assistenten jederzeit in der App trennen, in den Einstellungen unter „Verbundene KI-Apps“. Er hat dann keinen Zugang mehr zu Ihren Büchern. Für das, was er bereits gelesen hat, gilt weiterhin seine eigene Datenschutzerklärung.</p>
            <h3>6. Wer Ihre Daten erhält</h3>
            <p>Wir verkaufen Ihre personenbezogenen Daten nicht. Wir geben sie nur so weiter, wie es in dieser Erklärung beschrieben ist, an die Unternehmen, die uns beim Betrieb des Dienstes helfen. Jedes erhält nur, was es braucht:</p>
            <ul>
              <li><strong>OpenAI</strong> (Hilfe beim Schreiben und Gespräche mit Lisa): Text Ihrer Geschichten, Fragen, Antworten, Angaben zum Buch, Ihre Gespräche mit Lisa, die Notizen zum Buch, die Fotos Ihrer Geschichten und Ihres Umschlags sowie die Fotos, die Sie Lisa senden.</li>
              <li><strong>Deepgram</strong> (Diktieren und Aufnahmen): der Ton Ihres Mikrofons und die Aufnahmen, die Sie Lisa senden.</li>
              <li><strong>OVHcloud</strong> (Hosting der App und ihrer Datenbank, in Frankreich): alle Daten der App.</li>
              <li><strong>Google</strong>: Anmeldung mit Google, wenn Sie diese wählen; Speicherung unserer verschlüsselten Sicherungskopien (Google Drive); Zahlungen in der Android-App (Google Play), mit einer technischen Kennung Ihres Buches; Google meldet uns auch Erstattungen; Google Tag Manager und Google Analytics auf der Website und in der im Browser geöffneten App, nicht in den mobilen Apps (besuchte Seiten, Gerät, IP-Adresse, Cookie-Kennungen). Wird ein Paket gekauft, auch in einer mobilen App, meldet unser Server den Verkauf an Google Analytics (Verkaufsnummer, Produkt, Datum und, sofern bekannt, Betrag), ohne Ihren Namen oder Ihre E-Mail-Adresse. Der Google Tag Manager kann auch Tags laden, die den Erfolg unserer Werbekampagnen messen.</li>
              <li><strong>Apple</strong>: Anmeldung mit Apple, wenn Sie diese wählen; Zahlungen in der iPhone-App (App Store), mit einer technischen Kennung Ihres Buches; Apple meldet uns auch Erstattungen.</li>
              <li><strong>GitHub</strong> (Hosting der Website life-story.ai): technische Verbindungsdaten, zum Beispiel Ihre IP-Adresse.</li>
              <li><strong>Cloudinary</strong> (Speicherung von Fotos, Umschlägen und Buchdateien).</li>
              <li><strong>Stripe</strong> (Zahlungen und Betrugsprävention): Ihre Zahlungsdaten, Ihr Name, Ihre E-Mail-Adresse und Signale zu Ihrem Gerät und Ihrem Surfverhalten in der App.</li>
              <li><strong>Cloudprinter oder Lulu</strong> (Druck und Lieferung der Bücher und der Geschenke per Post): das, was gedruckt wird, sowie Name, Anschrift, E-Mail-Adresse und Telefonnummer für die Lieferung. Diese Unternehmen geben die Daten an die Druckerei und den Zustelldienst weiter.</li>
              <li><strong>Brevo</strong> (E-Mails): Ihr Name, Ihre E-Mail-Adresse, der Inhalt der E-Mails, die wir Ihnen senden, und Informationen über Ihr Konto und Ihr Buch, mit denen wir die richtigen E-Mails versenden. Die E-Mails an die Personen, die Sie einladen, enthalten Ihren Namen und Ihre Nachricht. Die E-Mail, die ein Geschenk per Post bestätigt, wiederholt Name und Lieferanschrift.</li>
              <li><strong>Twilio und WhatsApp</strong> (Erinnerungen an Fragen per WhatsApp, wenn diese Option aktiv ist und Sie uns Ihre Telefonnummer gegeben haben): Ihr Name, Ihre Telefonnummer und die Frage.</li>
              <li><strong>PostHog</strong> (Nutzungsstatistik, Fehlerberichte und das technische Protokoll der KI-Anfragen, gehostet in der Europäischen Union): besuchte Seiten und Klicks, Gerät, Käufe und, wenn Sie angemeldet sind, Ihre Kontokennung, Ihr Name, Ihre E-Mail-Adresse und Ihre Sprache. PostHog kann auch aufzeichnen, wie ein Besuch auf dem Bildschirm abläuft, damit wir ihn noch einmal abspielen und ein Problem verstehen können; eine solche Aufzeichnung kann zeigen, was auf der Seite zu sehen ist.</li>
              <li><strong>Sentry</strong> (Fehlerberichte): technische Einzelheiten des Fehlers, mit Ihrer Kontokennung und Ihrer E-Mail-Adresse.</li>
              <li><strong>Trustpilot</strong> (Einladungen zur Bewertung): Name und E-Mail-Adresse der Person, die gekauft hat, nach einem Kauf.</li>
              <li><strong>IP2Location</strong> (ungefährer Ort bei der Anmeldung): Ihre IP-Adresse.</li>
              <li><strong>Slack</strong> (unsere internen Benachrichtigungen): bei einer Bestellung gedruckter Bücher Name und Anschrift für die Lieferung; bei einer Frage, die Lisa an unser Team weitergibt, deren Zusammenfassung.</li>
            </ul>
            <p>Einige technische Dateien unserer Seiten werden auch von anderen Hosts geladen (zum Beispiel die Bibliothek jQuery oder Bilder, die bei Umso gehostet sind), die dann Ihre IP-Adresse sehen.</p>
            <p><strong>Personen, die Sie auswählen:</strong> Die Personen, die Sie zu einem Buch einladen, können es lesen oder ergänzen, je nach der Rolle, die Sie ihnen geben.</p>
            <p><strong>Aus rechtlichen Gründen:</strong> Wenn das Gesetz es verlangt oder wenn wir nach Treu und Glauben der Ansicht sind, dass es zum Schutz unserer Rechte oder der Rechte anderer notwendig ist.</p>
            <h3>7. Internationale Datenübermittlungen</h3>
            <p>Unsere App und ihre Datenbank werden in Frankreich gehostet. Mehrere der oben genannten Unternehmen, zum Beispiel OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub und Lulu, haben ihren Sitz in den Vereinigten Staaten oder verarbeiten Daten dort oder in anderen Ländern außerhalb der Europäischen Union; Ihre Daten können die Europäische Union also verlassen. Diese Unternehmen handeln nach ihren eigenen Bedingungen und Datenschutzzusagen; eine Übermittlung außerhalb der Europäischen Union muss durch die Garantien abgesichert sein, die die Datenschutz-Grundverordnung (DSGVO) vorsieht, zum Beispiel einen Angemessenheitsbeschluss oder Standardvertragsklauseln. Wenn Sie mehr wissen möchten, können Sie uns schreiben.</p>
            <h3>8. Cookies und ähnliche Technologien</h3>
            <p><strong>Für den Dienst erforderlich:</strong> Ein Cookie sorgt dafür, dass Sie in der App angemeldet bleiben. Ihr Browser speichert außerdem einige Einstellungen (zum Beispiel, dass Sie eine Einführung bereits gesehen haben) und auf der Website die Herkunft Ihres Besuchs für dessen Dauer, damit wir wissen, woher ein Verkauf kam.</p>
            <p><strong>Messung und andere Dienste:</strong> PostHog setzt ein Cookie, das Website und App gemeinsam nutzen, um Ihren Browser von einer Seite zur nächsten wiederzuerkennen. Der Google Tag Manager und die Werkzeuge, die er lädt, zum Beispiel Google Analytics, können eigene Cookies setzen. Stripe verwendet Cookies zur Betrugsprävention.</p>
            <p>Sie können Cookies in den Einstellungen Ihres Browsers blockieren oder löschen. Ohne das Anmelde-Cookie können Sie die App nicht nutzen.</p>
            <h3>9. Aufbewahrung der Daten</h3>
            <p>Wir bewahren Ihr Konto und Ihre Bücher auf, solange Ihr Konto besteht. Inaktive Konten löschen wir nicht automatisch. Wir bewahren auch frühere Fassungen Ihrer Geschichten auf, damit ein Text wiederhergestellt werden kann. Ihre Gespräche mit Lisa, die Notizen und das Protokoll werden auf dieselbe Weise aufbewahrt, solange das Konto und das Buch bestehen.</p>
            <p>Sie können Ihr Konto jederzeit löschen, über die Schaltfläche „Konto löschen“, wo die App sie anbietet, oder indem Sie uns schreiben. Mit dem Löschen wird ein Konto sofort geschlossen: Niemand kann sich mehr anmelden oder die Bücher des Kontos öffnen. 30 Tage lang können wir es Ihnen auf Wunsch zurückgeben. Nach 30 Tagen werden Ihr Profil und Ihre Bücher endgültig gelöscht, zusammen mit Ihren Gesprächen mit Lisa, den Notizen Ihrer Bücher und deren Protokollen.</p>
            <p>Zweierlei bleibt danach erhalten: die Unterlagen zu bezahlten Bestellungen, solange die Buchhaltungsvorschriften es verlangen, und die Texte, Fotos oder Notizen, die Sie in ein Buch eingefügt haben, das jemand anderem gehört; sie bleiben in diesem Buch, zusammen mit dem Protokoll dessen, was darin getan wurde. Gelöschte Daten verschwinden dann aus unseren verschlüsselten Sicherungskopien, sobald diese ablaufen, was bis zu etwa zwei Monate dauert.</p>
            <p>Die technischen Aufzeichnungen zu Ihrem Konto (Anmeldungen, gesendete E-Mails, KI-Anfragen) werden so lange aufbewahrt wie das Konto. Die Unterlagen zu bezahlten Bestellungen bewahren wir auf, solange die Buchhaltungsvorschriften es verlangen. Die oben genannten Unternehmen bewahren die Daten, die sie erhalten, für die Zeiträume auf, die in ihren eigenen Datenschutzerklärungen stehen.</p>
            <p>Den Namen, die Lieferanschrift und die Telefonnummer eines Geschenks per Post löschen wir 90 Tage nach dem Versand, und nach etwa 30 Tagen, wenn die Bestellung nicht bezahlt wird oder storniert wird. Bei bezahlten Bestellungen bewahren wir nur Ort und Land auf.</p>
            <h3>10. Datensicherheit</h3>
            <p>Wir treffen Sicherheitsmaßnahmen, um Ihre personenbezogenen Daten vor unbefugtem Zugriff, Veränderung oder Zerstörung zu schützen: verschlüsselte Verbindungen, als Hashwert gespeicherte Passwörter, beschränkter Zugriff auf die Daten und verschlüsselte Sicherungskopien. Kein System ist vollkommen sicher; wenn ein Vorfall Ihre Daten betrifft, informieren wir Sie, wie es das Gesetz verlangt.</p>
            <h3>11. Ihre Rechte</h3>
            <p>Sie können Ihre personenbezogenen Daten in den Einstellungen Ihres Kontos einsehen und ändern. Sie haben außerdem das Recht, von uns eine Kopie Ihrer Daten zu verlangen (Auskunft), sie berichtigen oder löschen zu lassen, ihre Verarbeitung einschränken zu lassen oder ihr zu widersprechen, sie in einem wiederverwendbaren Format zu erhalten (Datenübertragbarkeit) und eine erteilte Einwilligung zu widerrufen.</p>
            <p>Um diese Rechte auszuüben, schreiben Sie uns an die unten genannte Adresse, wenn möglich von der E-Mail-Adresse Ihres Kontos aus. Wir antworten innerhalb eines Monats. Wenn Sie der Ansicht sind, dass wir Ihre Rechte nicht achten, können Sie Beschwerde bei der französischen Datenschutzbehörde CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>) oder bei der Behörde Ihres Landes einlegen.</p>
            <h3>12. Änderungen dieser Erklärung</h3>
            <p>Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. Über Änderungen informieren wir Sie, indem wir die neue Datenschutzerklärung mit ihrem Datum auf dieser Seite veröffentlichen.</p>
            <h3>13. Kontakt</h3>
            <p>Bei Fragen zu dieser Datenschutzerklärung oder zu Ihren Daten wenden Sie sich bitte an Florian Noirbent unter <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a> oder per Post an die oben auf dieser Seite genannte Anschrift.</p>
          `,
  },
  legalNotice: {
    title: 'Impressum',
    description: 'Angaben zum Anbieter und zum Hosting von Life Story AI.',
    seoTitle: 'Impressum | Life Story AI',
    seoDescription: 'Anbieter, Kontakt und Hosting der Website von Life Story AI.',
    heroTitle: 'Impressum',
    html: `
            <h3>Angaben zum Anbieter und zur Website</h3>
            <ul>
              <li>Anbieter: Florian Noirbent, Einzelunternehmer (entrepreneur individuel)</li>
              <li>SIREN: 990 168 957</li>
              <li>SIRET: 990 168 957 00019</li>
              <li>Anschrift: 5 bis rue des Perrais, 41100 Naveil, Frankreich</li>
              <li>Umsatzsteuer: Es wird keine Umsatzsteuer berechnet (TVA non applicable, Artikel 293 B des französischen Steuergesetzbuchs, CGI)</li>
              <li>Website: <a href="/de">Life Story AI</a></li>
            </ul>
            <h3>Kontakt</h3>
            <p>Kontaktperson: Florian Noirbent<br>E-Mail-Adresse: <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Hosting</h3>
            <p>App und ihre Daten: OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, Frankreich<br>Website: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA</p>
            <h3>Weiteres</h3>
            <p><a href="/de/terms-of-service/">Nutzungsbedingungen</a><br><a href="/de/privacy-policy/">Datenschutzerklärung</a></p>
          `,
  },
  structuredData: {
    plans: {
      starter: { name: 'Life Story AI – Digital', description: `Digitales Buch, ${productFacts.plans.starter.access.de} Zugang, ohne gedrucktes Buch.` },
      author: { name: 'Life Story AI – Gedrucktes Buch', description: `Ein gedrucktes Buch in Farbe, ${productFacts.plans.author.access.de} Zugang, weltweit kostenlose Lieferung.` },
      family: { name: 'Life Story AI – Familie', description: `Fünf gedruckte Bücher in Farbe, ${productFacts.plans.family.access.de} Zugang, bis zu ${productFacts.plans.family.contributors} Beteiligte.` },
    },
    product: 'Biografie mit Begleitung: Beantworten Sie eine Frage pro Woche, mündlich oder schriftlich. Eine KI-Biografin macht aus den Antworten Kapitel, und Sie erhalten ein gedrucktes Buch.',
  },
  notFound: {
    title: 'Diese Seite gibt es nicht',
    text: 'Vielleicht ist der Link veraltet oder falsch geschrieben. Diese Seiten helfen Ihnen weiter:',
    home: 'Startseite',
    gift: 'Life Story verschenken',
  },
  announcement: 'Ankündigung',
};
