import type { LandingPageContent } from './types';
import { extraBookPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'es');
const startHref = registrationHref({ locale: 'es', product: 'standard' });
const giftHref = registrationHref({ locale: 'es', product: 'standard', gift: true });

export const esContent: LandingPageContent = {
  locale: 'es',
  meta: {
    title: 'Escriba la historia de su vida en un libro – Life Story AI',
    description:
      'Escriba una biografía con ayuda de la IA: una pregunta por semana, por voz o por escrito, y un libro impreso con sus fotos. Un regalo para sus padres.',
  },
  nav: {
    links: [
      { label: 'Regalar', href: '/es/regalar-biografia' },
      { label: 'Ejemplos', href: '#examples' },
      { label: 'Funciones', href: '#feature' },
      { label: 'Precios', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Iniciar sesión', href: 'https://app.life-story.ai/sign_in?locale=es' }],
    buyCta: { label: `Empezar mi libro – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Cuente una vida con una biógrafa de IA <span class='highlight'>y reciba su historia en un libro impreso</span>",
    description:
      'Responda a una pregunta por semana, por voz o por escrito. Lisa, nuestra biógrafa de IA, convierte las respuestas en capítulos y usted recibe un libro impreso con sus fotos. Escriba su propia historia o la de su padre o su madre.',
    cta: { label: `Empezar mi libro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Quiero regalarlo', href: giftHref },
    info: 'Empiece a escribir justo después del pago · Garantía de devolución de 30 días',
    image: 'heroFamilyBook',
    alt: 'Libro de recuerdos de Life Story AI',
  },
  trustpilot: {
    summary: `Valoración de ${productFacts.trustpilot.rating.replace('.', ',')} sobre 5 en Trustpilot`,
    reviews: `${productFacts.trustpilot.reviewCount} opiniones`,
  },
  testimonials: {
    title: 'Lo que dicen nuestros clientes',
    description: 'Visite nuestra página de Trustpilot para leer más opiniones.',
    items: [
      {
        rating: '5 / 5',
        quote:
          'Probé Life Story con uno de mis padres y es fantástico. Es increíblemente sencillo. Recomiendo Lisa sin dudarlo a quien quiera recoger las historias de su familia de una forma fácil y divertida.',
        author: 'Leer la opinión de Octave',
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          'Usar Life Story fue una experiencia maravillosa que unió más a nuestra familia gracias a los valiosos recuerdos del abuelo. Lo recomiendo de corazón a cualquier familia que quiera conservar su historia de una manera tan especial.',
        author: 'Leer la opinión de Julia',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          'Le regalé Life Story a mi madre por su cumpleaños para conservar una huella de nuestra familia en Italia y en Francia, y para que mi pequeño Leo también pueda recordar a su familia y todas esas pequeñas anécdotas. Le encantó el regalo.',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'Cómo funciona',
    steps: [
      {
        title: 'Para usted o para regalar',
        description:
          'Empiece su propio libro o regálelo: justo después del pago, recibirá por correo electrónico una tarjeta regalo para imprimir con su mensaje.',
      },
      {
        title: 'Una pregunta por semana',
        description:
          'Por voz o por escrito, en 7 idiomas. Lisa hace preguntas para saber más y convierte las respuestas en capítulos que se pueden editar.',
      },
      {
        title: 'El libro impreso, en sus manos',
        description:
          'Añada fotos y elija la portada. Cuando la historia esté lista, el libro incluido en los planes Libro impreso y Familia se envía gratis a cualquier país del mundo.',
      },
    ],
  },
  roles: {
    titleHtml: "Escriban la historia <span class='highlight'>juntos</span>",
    description:
      'Invite a sus seres queridos a participar en el libro con distintos roles: escribir juntos o hacer las preguntas que siempre han querido hacer.',
    items: [
      {
        title: 'Autor principal',
        description:
          'Cuenta la historia y puede invitar a otras personas a participar. También puede ser quien ha regalado Life Story y añade como coautor a la persona que recibe el regalo.',
        image: 'roleMainAuthor',
        alt: 'Ilustración del autor principal',
      },
      {
        title: 'Coautores',
        description:
          'Una o varias personas que ayudan a escribir al autor principal. Pueden añadir o editar historias y tienen el mismo nivel de acceso que el autor principal.',
        image: 'roleCoauthor',
        alt: 'Ilustración de los coautores',
      },
      {
        title: 'Entrevistadores',
        description:
          'Pueden hacer preguntas al autor del libro, que responde creando una historia. Por ejemplo: «¿Por qué se fue a vivir a Francia después de los estudios?». No tienen acceso a las historias.',
        image: 'roleInterviewer',
        alt: 'Ilustración de los entrevistadores',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Déjese guiar por Lisa, su <span class='highlight'>biógrafa personal</span>",
    description: 'Su padre o su madre solo tiene que responder a las preguntas de nuestra inteligencia artificial.',
    items: [
      {
        icon: 'clipboard',
        title: 'Basta con responder a las preguntas',
        description:
          'Por ejemplo: «¿Dónde creció?», «¿Cuántos hermanos tenía?», «¿Cómo era la casa de su infancia?», «¿A qué se dedicaban sus padres?».',
      },
      {
        icon: 'profile',
        title: 'Preguntas personalizadas',
        description:
          'Lisa hace preguntas oportunas a partir de lo que su padre o su madre ya ha contado. Por ejemplo: «Sin hermanos en casa, ¿a qué jugaba?».',
      },
      {
        icon: 'list',
        title: 'Elija las preguntas o añada las suyas',
        description:
          'Su padre o su madre siempre puede elegir entre varias preguntas, responder a unas y omitir otras. Usted también puede crear sus propias preguntas, sin límite.',
      },
      {
        icon: 'spark',
        title: 'Una escucha activa que hace avanzar la historia',
        description:
          'Cuando se quede en blanco o no sepa qué escribir, Lisa le escucha con atención y le hace las preguntas adecuadas para ayudarle a ahondar en sus recuerdos.',
      },
      {
        icon: 'collaboration',
        title: 'En compañía o con total autonomía',
        description:
          'Puede sentarse con su padre o su madre y manejar usted la aplicación como entrevistador, o enseñarle una vez cómo funciona y dejar que después continúe por su cuenta.',
      },
    ],
    checks: ['Preguntas personalizadas', 'Respuestas rápidas y fáciles', 'No hace falta saber escribir bien'],
    image: 'lisaBrowserEn',
    alt: 'Vista previa de la aplicación Life Story AI',
  },
  bookTypes: {
    title: 'Cree un libro tan único como su historia',
    description: 'Estos son algunos de los libros que puede crear por su cuenta o con otras personas:',
    items: [
      {
        title: 'Historia de vida',
        description:
          'Cuente su historia en un libro, a su manera y a su ritmo. Puede organizarla por orden cronológico, por temas o con total libertad.',
        image: 'bookLifeStory',
        alt: 'Ejemplo de libro de historia de vida',
      },
      {
        title: 'Historia familiar',
        description:
          'Cuente la historia de su familia, por su cuenta o entre varios, en un libro precioso. Añada fotos y deje que cada uno pida su propio ejemplar.',
        image: 'bookFamilyHistory',
        alt: 'Ejemplo de libro de historia familiar',
      },
      {
        title: 'Libro de nacimiento',
        description:
          'Reúna en un libro precioso el nacimiento o los primeros años de su hijo o hija, ahora que los recuerdos siguen frescos. Añada fotos sin límite.',
        image: 'bookBirthBook',
        alt: 'Ejemplo de libro de nacimiento',
      },
      {
        title: 'Relato libre',
        description:
          'Cuente su historia de pareja o la de un ser querido, o conserve sus reflexiones, su trayectoria profesional y todo lo que le importa.',
        image: 'bookFreeNarrative',
        alt: 'Ejemplo de libro de relato libre',
      },
      {
        title: 'Diario de viaje',
        description:
          'Convierta un viaje especial en un libro. Invite a sus seres queridos a escribir durante el viaje o a la vuelta, y añada fotos sin límite.',
        image: 'bookTravelBook',
        alt: 'Ejemplo de diario de viaje',
      },
      {
        title: 'Tarjeta regalo',
        description:
          'Regale Life Story AI a alguien a quien quiere y deje que decida qué desea contar. Un regalo original para padres, abuelos y familiares cercanos.',
        image: 'bookGiftCard',
        alt: 'Tarjeta regalo de Life Story AI',
      },
    ],
  },
  weeklyFlow: {
    title: 'Nunca ha sido tan fácil contar su historia en un libro',
    description: 'Lisa se ocupa de todo',
    items: [
      {
        title: 'Cada semana, una pregunta de Lisa por correo',
        description:
          'Lisa envía cada semana una pregunta nueva por correo electrónico. Usted solo tiene que responder. Y si le apetece, puede responder a más preguntas.',
        image: 'weeklyQuestionEn',
        alt: 'Ejemplo de pregunta semanal',
      },
      {
        titleHtml: "Sin teclear nada: <span class='highlight'>basta con hablar</span>",
        title: 'Sin teclear nada: basta con hablar',
        description:
          'No hace falta teclear nada. Lisa graba y transcribe todo lo que se dice en 7 idiomas: francés, inglés, español, alemán, portugués, italiano y neerlandés.',
        video: 'voiceDemo',
        alt: 'Demostración de una respuesta por voz',
      },
      {
        title: 'Un estilo literario y cuidado',
        description:
          'Lisa puede reescribir todo lo que ha recogido con un estilo literario y agradable de leer. No hace falta dedicarse a la escritura.',
        image: 'rewriteExample',
        alt: 'Ejemplo de texto reescrito',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Personalice y comparta su libro</span>",
    description: 'Dele el toque final antes de recibir el ejemplar impreso.',
    items: [
      {
        icon: 'cover',
        title: 'Personalice la portada',
        description: 'Elija el título. Suba una foto o una imagen para la portada.',
      },
      {
        icon: 'photo',
        title: 'Añada fotos a los capítulos',
        description: 'Añada fotos sin límite, en color o en blanco y negro.',
      },
      {
        icon: 'edit',
        title: 'Edite, elimine o añada contenido',
        description: 'Puede editar o quitar cualquier texto. También puede añadir al libro sus propias preguntas o historias.',
      },
      {
        icon: 'share',
        title: 'Comparta su libro con familiares y amigos',
        description:
          'Cree enlaces personalizados para que su familia y sus amistades pidan directamente sus propios ejemplares. Reciben los libros en casa y usted sigue los pedidos desde su panel.',
      },
    ],
    image: 'bookCoverEditor',
    alt: 'Vista previa de la personalización de la portada',
  },
  pricing: {
    title: 'El legado más bonito que puede dejar',
    description: 'Convierta sus recuerdos en un libro inolvidable. No hace falta experiencia escribiendo.',
    featuredBadge: 'El más elegido',
    plans: [
      {
        name: 'DIGITAL',
        description: 'Conserve sus recuerdos en formato digital. Imprímalos más adelante.',
        price: planPrice('starter', 'es'),
        cta: { label: 'Elegir «Digital»', href: registrationHref({ locale: 'es', product: 'digital' }) },
      },
      {
        name: 'LIBRO IMPRESO',
        description: 'Convierta sus recuerdos en un precioso libro impreso.',
        price: authorPrice,
        featured: true,
        cta: { label: 'Elegir «Libro impreso»', href: startHref, primary: true },
      },
      {
        name: 'FAMILIA',
        description: `El gran proyecto familiar. Invite a todos a participar durante ${plans.family.access.es}.`,
        price: planPrice('family', 'es'),
        cta: { label: 'Elegir «Familia»', href: registrationHref({ locale: 'es', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Libro impreso',
        tooltipApplies: [false, true, true],
        tooltip: `Hasta ${productFacts.printedBookMaxColorPages} páginas en color`,
        values: [
          '❌ Sin libro impreso',
          `<strong>✅ ${plans.author.includedBooks} libro en color incluido</strong>`,
          `<strong>📚 ${plans.family.includedBooks} libros en color incluidos</strong>`,
        ],
      },
      {
        label: 'Fotos',
        tooltip: 'Fotos e ilustraciones en color',
        values: ['♾️ Fotos ilimitadas', '♾️ Fotos ilimitadas', '♾️ Fotos ilimitadas'],
      },
      {
        label: 'Envío',
        tooltipApplies: [false, true, true],
        tooltip: 'Envío de los libros incluidos en el plan',
        values: ['—', '✈️ Gratis a todo el mundo', '✈️ Gratis a todo el mundo'],
      },
      {
        label: 'Participantes',
        tooltip: 'Número de personas que escriben en el libro, incluido usted. Puede invitar a tantos entrevistadores y lectores como quiera',
        values: [
          `Individual, ${plans.starter.contributors} autor`,
          '👥 <strong>Dúo (usted + 1 persona)</strong>',
          `<strong>👨‍👩‍👧‍👦 Familia (hasta ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'Biógrafa de IA',
        tooltip: 'Transcripción de audio, preguntas personalizadas, ayuda para escribir y maquetar, y mucho más',
        values: ['Incluida', 'Incluida, <strong>límite diario de IA doble</strong>', 'Incluida, <strong>límite diario de IA doble</strong>'],
      },
      {
        label: 'Duración del acceso',
        tooltip: 'Empieza al usar el código de activación, no el día de la compra',
        values: [plans.starter.access.es, plans.author.access.es, plans.family.access.es],
      },
      {
        label: 'Libro adicional',
        values: [
          `${extraBookPrice('starter', 'es')} / libro`,
          `${extraBookPrice('author', 'es')} / libro`,
          `<strong>${extraBookPrice('family', 'es')} / libro</strong> 🔥`,
        ],
      },
      {
        label: 'Versión digital',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 Garantía de devolución de ${productFacts.refundDays} días`,
    description:
      `Si el resultado no le convence, a usted o a su padre o su madre, o si el regalo no llega a usarse, puede pedir el reembolso íntegro en los ${productFacts.refundDays} días siguientes a la compra, siempre que todavía no se haya impreso ningún libro.`,
  },
  examples: {
    title: 'Ejemplos de libros',
    description: 'Esto es lo que recibirá al final.',
    items: [
      { image: 'exampleGift', alt: 'Ejemplo de libro para regalar' },
      { image: 'exampleAutobiography', alt: 'Ejemplo de autobiografía impresa' },
      { image: 'exampleFamilyStory', alt: 'Ejemplo de historia familiar impresa' },
    ],
  },
  privacy: {
    title: 'Respetamos su privacidad',
    descriptionHtml: 'Sus datos están protegidos y nunca se venden. Las empresas que nos ayudan a prestar el servicio figuran en nuestra <a href="/es/privacy-policy/">política de privacidad</a>.',
  },
  finalCta: {
    title: 'Conserve hoy las historias que importan',
    description: 'Un regalo original y muy personal para su padre, su madre, su abuela o para usted.',
    cta: { label: `Empezar mi libro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Quiero regalarlo', href: giftHref },
    info: `${plans.author.access.es} de acceso a la aplicación, con el primer ejemplar impreso incluido.`,
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        id: 'what-is',
        question: '¿Qué es Life Story AI?',
        answer:
          'Life Story AI es una aplicación que utiliza la inteligencia artificial para ayudarle a escribir su autobiografía o la biografía de su padre o su madre.',
      },
      {
        id: 'what-am-i-buying',
        question: '¿Qué compro exactamente?',
        answer:
          `El producto final es un libro de verdad, de hasta ${productFacts.printedBookMaxColorPages} páginas, que imprimimos y le enviamos. Puede elegir el estilo, personalizar la portada y editar o quitar capítulos a su gusto. Con el plan Digital, compra únicamente la versión digital.`,
      },
      {
        id: 'lisa',
        question: '¿Quién es Lisa?',
        answer:
          'Lisa es la inteligencia artificial que le acompaña como biógrafa personal. Transcribe su voz, da forma a su historia y puede guiarle con preguntas cuando le falte inspiración.',
      },
      {
        id: 'for-someone-else',
        question: '¿Puedo escribir la biografía de otra persona, como mi madre o mi abuela?',
        answer: 'Sí. En ese caso, usted hace las preguntas y utiliza la aplicación en presencia de esa persona.',
      },
      {
        id: 'participants',
        question: '¿Cuántas personas pueden participar en la escritura de un libro?',
        answer: 'Depende del plan: una persona con Digital, dos con Libro impreso y hasta 10 participantes con Familia. Cuentan todas las personas que escriben, incluido el propietario. Los entrevistadores y los lectores no cuentan.',
      },
      {
        id: 'time-to-write',
        question: '¿Cuánto se tarda en escribir un libro completo?',
        answer:
          'En general, hacen falta entre 10 y 20 horas de grabación para escribir el libro. Suelen ser, más o menos, de 3 a 6 tardes.',
      },
      {
        id: 'gift',
        question: '¿Puedo regalar Life Story?',
        answer:
          'Sí. Justo después del pago, recibirá por correo electrónico una tarjeta regalo para imprimir, con el nombre de la persona y el mensaje de usted, y el código de activación que esa persona necesitará para empezar.',
      },
      {
        id: 'gift-day',
        question: '¿Qué recibe la persona el día del regalo, por ejemplo en Navidad?',
        answer:
          'La tarjeta regalo para imprimir, con el nombre de esa persona y el mensaje que usted haya escrito, y el código de activación. Las dos cosas le llegan a usted por correo electrónico justo después del pago, así que no hay que esperar ningún envío: imprima la tarjeta o reenvíela por correo electrónico. Cuando lo desee, la persona crea una cuenta en app.life-story.ai, introduce el código y empieza a responder a las preguntas de Lisa. El libro impreso llega más adelante, una vez escrita su historia.',
      },
      {
        id: 'gift-follow',
        question: '¿Puedo seguir los avances del libro que he regalado?',
        answer:
          'Sí. Cuando la persona activa el regalo, usted recibe un correo con un enlace a su libro. Puede leer las historias a medida que se escriben y proponer preguntas, pero no puede cambiar nada. Se informa de ello a la persona antes de que active el regalo, y ella puede retirarle a usted el acceso en cualquier momento.',
      },
      {
        id: 'devices',
        question: '¿La persona necesita un teléfono inteligente o una dirección de correo electrónico?',
        answer:
          'No hace falta un teléfono inteligente: Life Story funciona en el navegador de un ordenador, una tableta o un teléfono, y se puede responder por escrito o por voz. Sí se necesita una dirección de correo electrónico para crear la cuenta, y la pregunta semanal de Lisa llega por correo. Si su padre o su madre no tiene correo electrónico, usted puede crear la cuenta y utilizar la aplicación en su compañía, como entrevistador.',
      },
      {
        id: 'access-start',
        question: '¿Cuándo empieza el período de acceso?',
        answer:
          `Cuando se utiliza el código de activación, no el día de la compra. Un regalo comprado en diciembre y activado en enero da acceso a partir de enero: ${plans.author.access.es} con el plan Libro impreso, ${plans.starter.access.es} con Digital y ${plans.family.access.es} con Familia.`,
      },
      {
        id: 'print-time',
        question: '¿Cuánto tardan la impresión y la entrega?',
        answer:
          'Unas 2 semanas desde que se pide el libro, y unas 3 semanas en diciembre. El libro se imprime cuando la historia está escrita y usted lo pide desde la aplicación.',
      },
      {
        id: 'extra-books',
        question: '¿Puedo pedir más libros?',
        answer: 'Sí. Si le gusta el primer ejemplar, puede pedir más al precio que corresponde a su plan.',
      },
      {
        id: 'own-texts',
        question: '¿Puedo escribir mis propios textos o historias?',
        answer: 'Sí. Los consejos y las preguntas de Lisa son opcionales: usted cuenta la historia que quiere contar.',
      },
      { id: 'question-limit', question: '¿Hay un límite de preguntas?', answer: 'No. Puede responder a todas las preguntas que quiera.' },
      {
        id: 'page-limit',
        question: '¿El libro tiene un límite de páginas?',
        answer: `Sí. El libro impreso puede tener ${productFacts.printedBookMaxColorPages} páginas como máximo.`,
      },
      { id: 'questions-per-week', question: '¿Puedo responder a más de una pregunta por semana?', answer: 'Sí. Puede responder a todas las preguntas que quiera cada semana.' },
      { id: 'photo-limit', question: '¿Hay un límite de fotos?', answer: 'No.' },
      { id: 'photo-color', question: '¿Las fotos se imprimen en color?', answer: 'Sí.' },
      { id: 'support', question: '¿Ofrecen atención al cliente?', answer: 'Sí. Si tiene algún problema, puede contactarnos por correo electrónico o por chat.' },
      {
        id: 'refund',
        question: '¿Cuál es su política de devoluciones?',
        answer:
          `Si la compra no le convence, solo tiene que enviarnos una solicitud de reembolso en los ${productFacts.refundDays} días siguientes a la compra. Le devolveremos el importe íntegro. No podemos reembolsar los libros que ya se han impreso. En el caso de los regalos, solo puede pedir el reembolso la persona que hizo la compra.`,
      },
      { id: 'format', question: '¿Qué formato tiene el libro impreso?', answer: 'El libro impreso mide 14,8 × 21 cm (A5, 5,8 × 8,3 pulgadas).' },
      { id: 'delivery', question: '¿Dónde hacen entregas?', answer: 'Hacemos entregas en todo el mundo.' },
      {
        id: 'print-location',
        question: '¿Dónde se imprimen los libros?',
        answer:
          'Gracias a nuestra red de imprentas asociadas, los libros se imprimen y se envían desde Norteamérica, Europa, Australia o la India, según el lugar donde viva.',
      },
      { id: 'digital', question: '¿Puedo obtener una versión digital de mi libro?', answer: 'Sí. Puede exportar su libro en PDF, ePub o texto en cualquier momento.' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Hecho en Francia'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Tarjeta regalo', href: giftHref },
          { label: 'Funciones', href: '#feature' },
          { label: 'Precios', href: '#new-pricing' },
          { label: 'Privacidad', href: '/es/privacy-policy' },
          { label: 'Condiciones de uso', href: '/es/terms-of-service' },
          { label: 'Aviso legal', href: '/es/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'Preguntas frecuentes', href: '#faq' },
          { label: 'Quiénes somos', href: '/es/team' },
          { label: 'Nuestra visión', href: '/es/vision' },
          { label: 'Blog (en inglés)', href: '/blog' },
        ],
      },
      {
        title: 'Vea también',
        links: [
          { label: 'Regalar una biografía', href: '/es/regalar-biografia' },
          { label: 'Autobiografía', href: '/es/autobiografia' },
          { label: 'Biografía de una madre', href: '/es/biografia-madre' },
          { label: 'Biografía de una abuela', href: '/es/biografia-abuela' },
          { label: 'Impacto', href: '/es/impact' },
        ],
      },
    ],
  },
};
