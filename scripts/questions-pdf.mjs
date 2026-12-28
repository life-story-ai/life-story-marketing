/**
 * Writes the printable question lists in public/downloads from the two articles.
 * Run it after changing the questions: node scripts/questions-pdf.mjs
 * Needs Playwright with Chromium, which is not a dependency of the site.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const lists = [
  {
    lang: 'en',
    format: 'Letter',
    article: 'src/content/blog/en/questions-to-ask-your-parents-and-grandparents.md',
    output: 'public/downloads/120-questions-parents-grandparents.pdf',
    url: 'https://life-story.ai/blog/questions-to-ask-your-parents-and-grandparents/',
    heading: '## The 120 questions',
    title: '120 questions to ask your parents and grandparents',
    fields: ['Interview with', 'Date and place', 'Recorded by'],
    tips: ['Pick five or six questions for one conversation.', 'Ask permission before you record.', 'Bring an old photo.', 'After an answer, wait, then ask “And then?”', 'Stop after 30 to 45 minutes and come back another day.', 'Any question can be skipped.'],
    footer: 'Free to print and share. Latest version and advice:',
  },
  {
    lang: 'fr',
    format: 'A4',
    article: 'src/content/blog/fr/questions-a-poser-a-ses-parents-et-grands-parents.md',
    output: 'public/downloads/120-questions-parents-grands-parents.pdf',
    url: 'https://life-story.ai/fr/blog/questions-a-poser-a-ses-parents-et-grands-parents/',
    heading: '## Les 120 questions',
    title: '120 questions à poser à ses parents et grands-parents',
    fields: ['Entretien avec', 'Date et lieu', 'Enregistré par'],
    tips: ['Choisissez cinq ou six questions par conversation.', "Demandez l'accord de la personne avant d'enregistrer.", 'Apportez une vieille photo.', 'Après une réponse, attendez, puis demandez « Et après ? »', 'Arrêtez au bout de 30 à 45 minutes et revenez un autre jour.', "On peut passer n'importe quelle question."],
    footer: 'À imprimer et partager librement. Dernière version et conseils :',
  },
];

const font = (name) => `data:font/woff2;base64,${readFileSync(`src/assets/fonts/${name}.woff2`).toString('base64')}`;

/** The themes of the article, each with its numbered questions. */
function readThemes({ article, heading }) {
  const section = readFileSync(article, 'utf8').split(`${heading}\n`)[1].split('\n## ')[0];
  const themes = section
    .split('\n### ')
    .slice(1)
    .map((theme) => {
      const [title, ...lines] = theme.split('\n');
      return { title, questions: lines.map((line) => line.match(/^(\d+)\. (.+)$/)).filter(Boolean) };
    });
  const numbers = themes.flatMap(({ questions }) => questions.map(([, number]) => Number(number)));
  if (numbers.length !== 120 || numbers.some((number, index) => number !== index + 1)) {
    throw new Error(`${article} does not have questions 1 to 120 in order.`);
  }
  return themes;
}

/** French puts a space before ? and other marks: it must not break across lines. */
const text = (value) => value.replaceAll('&', '&amp;').replace(/[ \u00a0]([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

function html(list) {
  const themes = readThemes(list)
    .map(
      ({ title, questions }) =>
        `<section><h2>${text(title)}</h2>${questions.map(([, number, question]) => `<p><i></i><b>${number}</b><span>${text(question)}</span></p>`).join('')}</section>`,
    )
    .join('');

  return `<!doctype html><html lang="${list.lang}"><head><meta charset="utf-8"><title>${list.title}</title><style>
    @font-face { font-family: Rubik; src: url(${font('rubik-latin')}); font-weight: 300 900; }
    @font-face { font-family: Montserrat; src: url(${font('montserrat-latin')}); font-weight: 100 900; }
    body { margin: 0; font: 400 10.5pt/1.4 Montserrat, sans-serif; color: #111; }
    h1 { font: 600 24pt/1.15 Rubik, sans-serif; margin: 0 0 14pt; max-width: 14cm; }
    .fields { display: flex; gap: 16pt; margin-bottom: 14pt; font-size: 9pt; }
    .fields div { flex: 1; border-bottom: 1px solid #111; padding-bottom: 20pt; }
    ul { columns: 2; column-gap: 20pt; margin: 0 0 16pt; padding: 10pt 12pt 10pt 24pt; background: #f1f1ef; font-size: 9.5pt; }
    li { break-inside: avoid; margin-bottom: 3pt; }
    main { columns: 2; column-gap: 24pt; }
    section { break-inside: avoid; margin-bottom: 14pt; }
    h2 { font: 600 13pt/1.2 Rubik, sans-serif; margin: 0 0 6pt; color: #006b48; }
    p { display: flex; gap: 6pt; margin: 0 0 5pt; break-inside: avoid; }
    i { flex: none; width: 8pt; height: 8pt; margin-top: 3pt; border: 1px solid #555; }
    b { flex: none; width: 18pt; font-weight: 600; }
  </style></head><body><h1>${text(list.title)}</h1>
  <div class="fields">${list.fields.map((field) => `<div>${field}</div>`).join('')}</div>
  <ul>${list.tips.map((tip) => `<li>${text(tip)}</li>`).join('')}</ul><main>${themes}</main></body></html>`;
}

const browser = await chromium.launch();
for (const list of lists) {
  const page = await browser.newPage();
  await page.setContent(html(list));
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: list.output,
    format: list.format,
    printBackground: true,
    tagged: true,
    margin: { top: '1.5cm', bottom: '1.8cm', left: '1.6cm', right: '1.6cm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: `<div style="font: 7.5px Helvetica, sans-serif; width: 100%; padding: 0 1.6cm; display: flex; justify-content: space-between"><span>${text(list.footer)} <a href="${list.url}">${list.url}</a></span><span class="pageNumber"></span></div>`,
  });
}
await browser.close();
