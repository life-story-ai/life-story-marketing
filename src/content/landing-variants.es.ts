import type { LandingVariantKey } from './types';
import { productFacts } from './product-facts';
import { card, faqSubset, maxPages, mergeBase, variantLinks, type LandingVariantFactory } from './landing-variants.shared';

const links = variantLinks('es');

const secondaryGift = { label: 'Quiero regalarlo', href: links.gift };

export const esVariants: Record<LandingVariantKey, LandingVariantFactory> = {
  gift: (base) =>
    mergeBase(base, {
      current: 'gift',
      nav: [
        { label: 'Ejemplos', href: '#examples' },
        { label: 'Autobiografía', href: '/es/autobiografia' },
        { label: 'Para mamá', href: '/es/biografia-madre' },
        { label: 'Precios', href: '#new-pricing' },
      ],
      buyCta: { label: `Regalar Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Regalo para padres y abuelos: el libro de su vida',
          description:
            'Regale una biografía: una biógrafa de IA hace una pregunta por semana y convierte las respuestas en un libro impreso. Tarjeta regalo por correo al pagar.',
        },
        hero: {
          titleHtml: "Regale el libro de una vida, un recuerdo <span class='highlight'>para siempre</span>",
          description:
            `Regale a sus padres o abuelos su propia biógrafa de IA. Responden a una pregunta por semana, por voz o por escrito, y reciben el libro impreso de su vida, con sus fotos y hasta ${maxPages} páginas.`,
          cta: { label: `Regalar Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Es para mí', href: links.start },
          info: 'Tarjeta regalo por correo electrónico justo después del pago y, si lo desea, tarjeta impresa o libro de bienvenida por correo postal · El acceso empieza al activarla',
          image: 'exampleGift',
          alt: 'Una familia lee sus libros impresos de Life Story en una cena de fiesta',
        },
        howItWorks: {
          title: 'Cómo funciona el regalo',
          steps: [
            {
              title: 'Usted entrega la tarjeta regalo',
              description:
                'Justo después del pago, recibirá por correo electrónico una tarjeta regalo para imprimir, con el nombre de la persona, su mensaje y el código de activación. Imprímala o reenvíela. También puede hacer que enviemos una tarjeta impresa o un libro de bienvenida por correo postal.',
            },
            {
              title: 'La persona cuenta su historia',
              description:
                'Cuando lo desee, activa el código y responde a una pregunta por semana, por voz o por escrito. Desde ese momento, usted puede seguir sus avances y leer cada historia a medida que se escribe.',
            },
            {
              title: 'Recibe su libro',
              description:
                `Lisa convierte las respuestas en capítulos. Con sus fotos y la portada que elija, el libro (de hasta ${maxPages} páginas) se envía gratis a cualquier país del mundo.`,
            },
          ],
        },
        roles: {
          ...base.roles,
          titleHtml: "Un regalo que puede convertirse en un <span class='highlight'>proyecto familiar</span>",
          description:
            'Puede regalar la experiencia, seguir el libro mientras crece, ayudar con las preguntas o dejar que la persona escriba a su ritmo.',
          items: [
            card('Quien hace el regalo', 'Entregue la tarjeta regalo y siga la aventura: una vez activada, puede leer las historias a medida que se escriben y proponer preguntas.', 'bookGiftCard', 'Tarjeta regalo de Life Story AI para imprimir'),
            card('El autor del libro', 'La persona que recibe el regalo responde a Lisa por voz o por escrito y elige qué recuerdos se convierten en capítulos.', 'roleMainAuthor', 'Ilustración del autor del libro'),
            card('La familia', 'Hijos, hermanos y nietos pueden añadir preguntas, historias y fotos desde su propio punto de vista.', 'roleCoauthor', 'Ilustración de los familiares que colaboran'),
          ],
        },
        bookTypes: {
          title: 'Biografías para regalar a quienes más quiere',
          description: 'Elija el enfoque que mejor encaje con la persona que recibe el regalo.',
          items: [
            card('Biografía de un padre o una madre', 'Reúna en un libro impreso su infancia, su trabajo, sus recuerdos de familia, sus valores y sus historias favoritas.', 'bookLifeStory', 'Ejemplo de biografía de un padre o una madre'),
            card('Recuerdos de los abuelos', 'Ayude a sus abuelos a transmitir historias, recetas, lugares, fotos y la historia de la familia a la siguiente generación.', 'bookFamilyHistory', 'Ejemplo de libro de recuerdos de los abuelos'),
            card('Tarjeta regalo para imprimir', 'Haga el regalo hoy mismo, incluso antes de que el libro esté escrito. La persona lo activa cuando lo desea.', 'bookGiftCard', 'Ejemplo de tarjeta regalo de Life Story AI'),
          ],
        },
        finalCta: {
          title: 'Regale una historia que merece conservarse',
          description: `Una biografía personal para regalar, con libro impreso, fotos ilimitadas y hasta ${maxPages} páginas.`,
          cta: { label: `Regalar Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Es para mí', href: links.start },
          info: `Garantía de devolución de ${productFacts.refundDays} días si el regalo no se usa.`,
        },
        faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
      },
    }),

  autobiography: (base) =>
    mergeBase(base, {
      current: 'autobiography',
      nav: [
        { label: 'Regalar', href: '/es/regalar-biografia' },
        { label: 'Ejemplos', href: '#examples' },
        { label: 'Precios', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Escribir una autobiografía con IA – Life Story AI',
          description:
            `Escriba su autobiografía con una biógrafa de IA. Responda por voz o por escrito, añada fotos sin límite y reciba un libro de hasta ${maxPages} páginas.`,
        },
        hero: {
          titleHtml: "Escriba su autobiografía con una <span class='highlight'>biógrafa personal de IA</span>",
          description:
            'Convierta sus recuerdos en una autobiografía cuidada, sin miedo a la página en blanco. Lisa le hace preguntas, transcribe su voz, le ayuda a ordenar los capítulos y prepara su libro impreso.',
          cta: { label: `Empezar mi autobiografía – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: `Hasta ${maxPages} páginas impresas y fotos ilimitadas`,
          image: 'exampleAutobiography',
          alt: 'Autobiografía impresa creada con Life Story AI',
        },
        assistantFeatures: {
          ...base.assistantFeatures,
          titleHtml: "Del primer recuerdo al libro terminado, <span class='highlight'>Lisa le acompaña</span>",
          description:
            'Responda a su ritmo, omita las preguntas que no encajen con usted y añada sus propios capítulos cuando le llegue la inspiración.',
          checks: ['Respuestas por voz o por escrito', 'Preguntas ilimitadas', 'Fotos ilimitadas'],
        },
        bookTypes: {
          title: 'Dé a su historia la forma que quiera',
          description: 'Su autobiografía puede ser cronológica, temática, reflexiva o un poco de todo.',
          items: [
            card('Historia de vida', 'Cuente su vida entera, desde la infancia y las raíces familiares hasta el trabajo, los viajes, las relaciones y las lecciones aprendidas.', 'bookLifeStory', 'Ejemplo de libro de historia de vida'),
            card('Relato libre', 'Escriba ensayos, recuerdos, reflexiones, cartas o cualquier historia que le importe.', 'bookFreeNarrative', 'Ejemplo de libro de relato libre'),
            card('Viajes y grandes momentos', 'Añada capítulos sobre los lugares, los puntos de inflexión, las fotos y los momentos que han marcado su vida.', 'bookTravelBook', 'Ejemplo de libro con capítulos de viajes'),
          ],
        },
        finalCta: {
          title: 'Empiece hoy a escribir su autobiografía',
          description: 'No hace falta experiencia escribiendo. Hable con naturalidad, edite con libertad y reciba un libro impreso cuando su historia esté lista.',
          cta: { label: `Empezar mi libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Incluye el acceso a la aplicación, fotos ilimitadas y un ejemplar impreso con el plan Libro impreso.',
        },
        faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
      },
    }),

  motherBiography: (base) =>
    mergeBase(base, {
      current: 'motherBiography',
      nav: [
        { label: 'Regalar', href: '/es/regalar-biografia' },
        { label: 'Para la abuela', href: '/es/biografia-abuela' },
        { label: 'Precios', href: '#new-pricing' },
      ],
      buyCta: { label: `Regalar Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Escribir la biografía de su madre – Life Story AI',
          description:
            `Reúna los recuerdos de su madre en una biografía impresa: preguntas bien pensadas, fotos ilimitadas y hasta ${maxPages} páginas para conservar su historia.`,
        },
        hero: {
          titleHtml: "Conserve la historia de su madre en una <span class='highlight'>preciosa biografía</span>",
          description:
            'Life Story AI ayuda a su madre a contar los recuerdos que solo ella conoce: la infancia, la familia, el trabajo, el amor, las tradiciones y esos pequeños detalles que nadie quiere olvidar.',
          cta: { label: `Regalo para mamá – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo escribiré con ella', href: links.start },
          info: 'Un regalo perfecto para un cumpleaños, el Día de la Madre o una ocasión en familia',
          image: 'heroFamilyBook',
          alt: 'Libro de recuerdos con la biografía de una madre',
        },
        roles: {
          ...base.roles,
          titleHtml: "Para su madre, contar su vida <span class='highlight'>será muy fácil</span>",
          description:
            'Puede entrevistarla usted, invitar a sus hermanos a colaborar o dejar que Lisa la guíe con preguntas, a su ritmo.',
          items: [
            card('Su madre', 'Puede responder por voz o por escrito. Cuando aflora un recuerdo, Lisa le hace con delicadeza otras preguntas.', 'roleMainAuthor', 'Ilustración de la madre como autora del libro'),
            card('Usted, para entrevistarla', 'Siéntese con ella, elija las preguntas, grabe las respuestas y ayude a convertir las conversaciones de familia en capítulos.', 'roleInterviewer', 'Ilustración del entrevistador'),
            card('Los hermanos y la familia', 'Invite a sus familiares a añadir fotos, preguntas, fechas que faltan y sus propios recuerdos en torno a su historia.', 'roleCoauthor', 'Ilustración de los coautores de la familia'),
          ],
        },
        bookTypes: {
          title: 'Una biografía a la medida de su vida',
          description: 'Centre el libro en los capítulos que su familia más desea conservar.',
          items: [
            card('Infancia y raíces familiares', 'Recoja dónde creció, cómo era la vida en casa y qué personas la marcaron.', 'bookBirthBook', 'Ejemplo de libro de recuerdos de infancia'),
            card('Amor, trabajo y maternidad', 'Conserve las historias que hay detrás de las decisiones, las dificultades, las celebraciones y el día a día de la familia.', 'bookLifeStory', 'Ejemplo de biografía de una madre'),
            card('Historia familiar', 'Una sus recuerdos a las fotos, los lugares, las recetas, las tradiciones y la historia de toda la familia.', 'bookFamilyHistory', 'Ejemplo de libro de historia familiar'),
          ],
        },
        finalCta: {
          title: 'Un lugar para siempre para los recuerdos de su madre',
          description: `Cree una biografía impresa con fotos ilimitadas y hasta ${maxPages} páginas de historias a las que su familia podrá volver.`,
          cta: { label: `Regalo para mamá – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo escribiré con ella', href: links.start },
          info: 'Puede ayudarla a escribir, entrevistarla o dejar que Lisa la guíe directamente.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit', 'refund']),
      },
    }),

  grandmotherBiography: (base) =>
    mergeBase(base, {
      current: 'grandmotherBiography',
      nav: [
        { label: 'Regalar', href: '/es/regalar-biografia' },
        { label: 'Para mamá', href: '/es/biografia-madre' },
        { label: 'Precios', href: '#new-pricing' },
      ],
      buyCta: { label: `Regalar Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Escribir la biografía de su abuela – Life Story AI',
          description:
            `Conserve los recuerdos de su abuela en una biografía impresa, con fotos ilimitadas, preguntas de IA bien pensadas y hasta ${maxPages} páginas impresas.`,
        },
        hero: {
          titleHtml: "Convierta los recuerdos de su abuela en un <span class='highlight'>tesoro familiar</span>",
          description:
            'Recoja las historias de su infancia, las tradiciones de la familia, las fotos antiguas, sus lugares preferidos y lo que la vida le ha enseñado, antes de que desaparezcan de las conversaciones.',
          cta: { label: `Regalo para la abuela – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo escribiré con ella', href: links.start },
          info: 'Responder hablando es muy fácil, incluso para quien no suele escribir',
          image: 'exampleFamilyStory',
          alt: 'Libro impreso con la biografía de una abuela y la historia de su familia',
        },
        roles: {
          ...base.roles,
          titleHtml: "Reúna los recuerdos de <span class='highlight'>varias generaciones</span>",
          description:
            'Los nietos pueden hacer preguntas, los padres pueden añadir contexto y su abuela puede responder con sus propias palabras.',
          items: [
            card('La abuela', 'Comparte sus recuerdos hablando con naturalidad, mientras Lisa convierte las respuestas en capítulos agradables de leer.', 'roleMainAuthor', 'Ilustración de la abuela como autora'),
            card('Los nietos, para entrevistarla', 'Haga las preguntas que siempre ha tenido en mente y conserve las respuestas para la familia.', 'roleInterviewer', 'Ilustración de un nieto que hace de entrevistador'),
            card('La familia', 'Los familiares pueden añadir fotos, nombres, fechas, recetas, lugares e historias que completan el libro.', 'roleCoauthor', 'Ilustración de los familiares que colaboran'),
          ],
        },
        bookTypes: {
          title: 'Conserve las historias que solo ella puede contar',
          description: 'Cree un libro en torno a sus recuerdos, la historia de la familia y los detalles que unen a las generaciones.',
          items: [
            card('Biografía de la abuela', 'Cuente su infancia, su vida adulta, su familia, su trabajo, sus amores y su legado.', 'bookLifeStory', 'Ejemplo de biografía de una abuela'),
            card('Historia familiar', 'Una sus recuerdos a las personas, los lugares, las fotos y las tradiciones que comparte la familia.', 'bookFamilyHistory', 'Ejemplo de libro de historia familiar'),
            card('Un legado para regalar', 'Cree un recuerdo impreso que hijos y nietos puedan leer, compartir y volver a pedir.', 'bookGiftCard', 'Ejemplo de libro para regalar como legado'),
          ],
        },
        finalCta: {
          title: 'Conserve la historia de la abuela mientras aún puede contarla',
          description: `Una biografía guiada, con respuestas por voz, fotos ilimitadas y hasta ${maxPages} páginas impresas.`,
          cta: { label: `Regalo para la abuela – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Lo escribiré con ella', href: links.start },
          info: 'La familia puede ayudar con las preguntas, las fotos y la revisión de los textos.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery', 'refund']),
      },
    }),

  childhoodBook: (base) =>
    mergeBase(base, {
      current: 'childhoodBook',
      nav: [
        { label: 'Regalar', href: '/es/regalar-biografia' },
        { label: 'Historias de familia', href: '/es/biografia-madre' },
        { label: 'Precios', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Crear un libro de recuerdos de infancia – Life Story AI',
          description:
            `Reúna los primeros años de su hijo o hija en un libro de infancia impreso: grandes momentos, historias de familia, fotos sin límite y hasta ${maxPages} páginas.`,
        },
        hero: {
          titleHtml: "Cree un libro de recuerdos de infancia antes de que <span class='highlight'>se olviden los pequeños detalles</span>",
          description:
            'Guarde los grandes momentos, las frases graciosas, las costumbres de la familia, los primeros viajes, los años de colegio y el día a día. Life Story AI ayuda a los padres a convertir recuerdos dispersos en un libro impreso.',
          cta: { label: `Crear el libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Fotos ilimitadas, notas de voz y capítulos que se pueden editar',
          image: 'bookBirthBook',
          alt: 'Ejemplo de libro de recuerdos de infancia',
        },
        roles: {
          ...base.roles,
          titleHtml: "Cree el libro <span class='highlight'>al ritmo de la vida</span>",
          description:
            'Los padres añaden recuerdos en un momento, los familiares aportan historias y todo se puede editar hasta que el libro impreso esté listo.',
          items: [
            card('El padre o la madre, como autor', 'Recoja los grandes momentos, los recuerdos del día a día, las cartas y las fotos mientras siguen frescos.', 'roleMainAuthor', 'Ilustración del padre o la madre como autor'),
            card('El otro progenitor o la familia', 'Invite a familiares de confianza a añadir historias, fechas y fotos desde su propia mirada.', 'roleCoauthor', 'Ilustración de los coautores de la familia'),
            card('Quien lo leerá mañana', 'Cree un libro que su hijo o hija pueda redescubrir más adelante, lleno de las voces y los detalles de sus primeros años.', 'bookBirthBook', 'Ilustración del libro de infancia'),
          ],
        },
        bookTypes: {
          title: 'Historias de infancia que merecen un libro',
          description: 'Para los primeros meses, los grandes momentos de la infancia, los recuerdos del colegio o un recuerdo para toda la familia.',
          items: [
            card('Libro del nacimiento y del bebé', 'Guarde el embarazo, el nacimiento, las primeras palabras, los primeros pasos y los primeros recuerdos en familia.', 'bookBirthBook', 'Ejemplo de libro del nacimiento y del bebé'),
            card('Los años de infancia', 'Reúna cumpleaños, momentos del colegio, viajes, frases graciosas, tradiciones y sus fotos favoritas.', 'bookLifeStory', 'Ejemplo de libro de los años de infancia'),
            card('Libro de recuerdos familiares', 'Añada historias de padres, abuelos, hermanos y otros familiares que rodean al niño o la niña.', 'bookFamilyHistory', 'Ejemplo de libro de recuerdos familiares'),
          ],
        },
        finalCta: {
          title: 'Empiece el libro de recuerdos de su hijo o hija',
          description: `Convierta los grandes momentos, las fotos y las historias de familia en un libro de infancia impreso de hasta ${maxPages} páginas.`,
          cta: { label: `Empezar el libro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Siga editándolo hasta que quiera imprimirlo.',
        },
        faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
      },
    }),
};
