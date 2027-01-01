import { productFacts } from './product-facts';
import type { TranslatedPages } from './types';

const maxPages = productFacts.printedBookMaxColorPages;

export const es: TranslatedPages = {
  chrome: {
    seeAlsoTitle: 'Vea también',
    variantLinks: {
      gift: { label: 'Regalar una biografía', href: '/es/regalar-biografia' },
      autobiography: { label: 'Autobiografía', href: '/es/autobiografia' },
      motherBiography: { label: 'Biografía de una madre', href: '/es/biografia-madre' },
      grandmotherBiography: { label: 'Biografía de una abuela', href: '/es/biografia-abuela' },
      childhoodBook: { label: 'Libro de infancia', href: '/es/libro-infancia' },
    },
    impact: { label: 'Impacto', href: '/es/impact' },
    productTruth: {
      customizationDescription: `Dele el toque final antes de recibir un libro impreso de hasta ${maxPages} páginas.`,
      photoTitle: 'Ponga en las historias todas las fotos que quiera',
      photoDescription: 'Colóquelas entre los párrafos, justo donde corresponden. Las fotos antiguas, oscuras o torcidas se pueden reparar en la aplicación.',
      printedRowLabel: 'Libro impreso',
      printedTooltip: `Hasta ${maxPages} páginas impresas en color`,
      photoRowLabel: 'Fotos',
      photoValue: 'Fotos ilimitadas',
    },
  },
  impact: {
    title: 'Impacto',
    description: 'Escribir la propia historia, ya sea una autobiografía, unas memorias familiares, un diario, un relato de viaje o la historia de un nacimiento o de un encuentro, tiene muchos beneficios documentados para la salud mental, los vínculos sociales y la conservación del patrimonio cultural.',
    seoTitle: 'Tenemos un impacto positivo | Life Story AI',
    seoDescription: 'Descubra cómo Life Story AI favorece la salud mental, el entendimiento entre generaciones, los vínculos sociales y el patrimonio cultural.',
    heroTitle: 'Somos una startup con vocación de impacto',
    introHtml: 'Escribir la propia historia, ya sea una autobiografía, unas memorias familiares, un diario, un relato de viaje o la historia de un nacimiento o de un encuentro, tiene muchos beneficios documentados, tanto para la <strong>salud mental</strong> como para los <strong>vínculos sociales</strong> o la conservación del <strong>patrimonio cultural</strong>.',
    benefits: [
      {
        title: 'Bienestar psicológico',
        description: 'Varios estudios demuestran que la escritura expresiva (relatos de vida, diarios, etc.) tiene efectos tangibles en la salud mental.',
        alt: 'Ilustración que representa el bienestar psicológico',
      },
      {
        title: 'Entendimiento entre generaciones',
        description: 'Escribir y transmitir historias de vida desempeña un papel fundamental en el diálogo entre generaciones y refuerza la solidaridad entre ellas.',
        alt: 'Ilustración que representa el entendimiento entre generaciones',
      },
      {
        title: 'Vínculos sociales',
        description: 'Compartir historias personales con los demás (familia, amistades o grupos) crea puntos en común y una historia compartida con las personas más cercanas.',
        alt: 'Ilustración que representa los vínculos sociales',
      },
      {
        title: 'Conservación del patrimonio cultural',
        description: 'Escribir historias de vida contribuye a la memoria colectiva y a la conservación del patrimonio cultural inmaterial.',
        alt: 'Ilustración que representa la conservación del patrimonio cultural',
      },
    ],
    bodyHtml: `
      <p>Los Objetivos de Desarrollo Sostenible (ODS) de las Naciones Unidas son una hoja de ruta mundial hacia un futuro más justo y sostenible. En Life Story AI nos enorgullece que nuestra misión principal coincida directamente con metas concretas de varios de estos objetivos y que cada historia personal se convierta en una contribución al progreso colectivo.</p>
      <p><strong>Así encajamos en este marco mundial</strong>:</p>
      <h3>ODS 3: Salud y bienestar</h3>
      <p>La meta 3.4 se propone, «de aquí a 2030, reducir en un tercio la mortalidad prematura por enfermedades no transmisibles mediante su prevención y tratamiento, y promover la salud mental y el bienestar».<br>Nuestra contribución: al ofrecer una herramienta de escritura expresiva, Life Story AI participa activamente en la promoción de la salud mental y el bienestar. Dejar constancia de la propia trayectoria de vida es un método reconocido para mejorar la salud emocional, aclarar las ideas y mitigar los efectos del estrés y el aislamiento.</p>
      <h3>ODS 11: Ciudades y comunidades sostenibles</h3>
      <p>La meta 11.4 es explícita: «Redoblar los esfuerzos para proteger y salvaguardar el patrimonio cultural y natural del mundo».<br>Nuestra contribución: respondemos directamente a esta meta con una forma moderna y accesible de conservar el patrimonio cultural inmaterial que encierran las historias de vida. Cada historia recogida es una faceta de nuestra memoria colectiva, protegida y a salvo para las generaciones futuras.</p>
      <h3>ODS 10: Reducción de las desigualdades</h3>
      <p>La meta 10.2 se propone, «de aquí a 2030, potenciar y promover la inclusión social, económica y política de todas las personas, independientemente de su edad, sexo, discapacidad, raza, etnia, origen, religión o situación económica u otra condición».<br>Nuestra contribución: nuestra plataforma da voz a todo el mundo, en especial a las personas mayores, cuyas historias guardan una sabiduría de valor incalculable. Al facilitar el diálogo entre generaciones y el intercambio de experiencias, combatimos el aislamiento y trabajamos por una sociedad más inclusiva, en la que se valore a cada persona, sea cual sea su edad.</p>
      <h3>ODS 4: Educación de calidad</h3>
      <p>La meta 4.7 se propone asegurar que todos los alumnos adquieran los conocimientos teóricos y prácticos necesarios para promover el desarrollo sostenible, en particular mediante «la promoción de una cultura de paz y no violencia, la ciudadanía mundial y la valoración de la diversidad cultural y la contribución de la cultura al desarrollo sostenible».<br>Nuestra contribución: las historias de vida creadas con nuestra IA se convierten en recursos educativos únicos. Ofrecen miradas auténticas sobre la historia, la cultura y los valores humanos, y favorecen una comprensión más profunda del mundo y un aprecio directo de la diversidad cultural.</p>
    `,
    cta: {
      title: 'Somos una startup con una misión: generar un impacto positivo en la sociedad y en la salud a través de las historias',
      subtitle: 'Los beneficios de escribir historias de vida',
      label: 'Leer el artículo completo en el blog (en inglés)',
    },
  },
  team: {
    title: 'Equipo',
    description: 'Conozca a los humanos y a la IA que hay detrás de Life Story AI.',
    seoTitle: 'Equipo | Life Story AI',
    seoDescription: 'Conozca al equipo que hay detrás de Life Story AI y la visión que da sentido al producto.',
    heroTitle: 'Quiénes somos',
    heroSubtitle: 'Somos un grupo de humanos y una IA con un objetivo común',
    members: {
      florian: { role: 'Cofundador', description: 'Desarrollador sénior' },
      chaib: { role: 'Cofundador', description: 'Intenta hacer del mundo un lugar mejor con la tecnología digital' },
      lisa: { role: 'Inteligencia artificial', description: 'Ayudo a las personas a escribir su historia y la de su familia' },
      noemie: { role: 'Diseñadora UX/UI', description: 'Apasionada del arte y, sobre todo, del diseño' },
    },
  },
  vision: {
    title: 'Nuestra visión',
    description: 'Nuestra visión para conservar las historias de generación en generación.',
    seoTitle: 'Nuestra visión | Life Story AI',
    seoDescription: 'Descubra la visión de Life Story AI y por qué creemos que toda vida merece ser escrita y compartida.',
    heroTitle: 'Nuestra visión',
    subtitle: 'Verba volant, scripta manent: las palabras vuelan, lo escrito permanece',
    html: `
      <p>Nuestra época está marcada por la inmediatez de las imágenes, las stories y los vídeos de 6 segundos. Para muchas personas, eso será todo lo que dejen a su familia, a sus amistades o al mundo. Creemos que no tiene por qué ser así. Por eso queremos poner al alcance de todos lo que antes estaba reservado a los reyes y a las personas famosas o adineradas: la biografía.</p>
      <p>Los avances tecnológicos de la inteligencia artificial (GPT-4, OpenAI Whisper, etc.) ofrecen a cada persona la oportunidad de escribir los acontecimientos importantes de su vida y compartirlos con sus seres queridos.</p>
      <p>Para ello, el libro es el mejor soporte. Escribir una biografía nos permite ir más despacio y reflexionar sobre nosotros mismos. Poner en palabras el camino recorrido es una forma de terapia para la mente, una manera de vivir mejor.</p>
      <p>También es una forma de contar la historia de una pareja, de una familia o de un ser querido que, por desgracia, ya no está.</p>
      <p>Creamos un vínculo entre generaciones, un relato familiar o comunitario para las generaciones futuras.</p>
      <p>Al hacer legible y visible el cruce de todas estas vidas cotidianas, esperamos contar la extraordinaria historia ordinaria de la humanidad.<br>Con el deseo de que eso la haga mejor.</p>
    `,
  },
  terms: {
    title: 'Condiciones de uso',
    description: 'Condiciones que rigen el uso de los servicios de Life Story AI.',
    seoTitle: 'Condiciones de uso | Life Story AI',
    seoDescription: 'Lea las condiciones que rigen el uso de los productos y servicios de Life Story AI.',
    heroTitle: 'Condiciones de uso',
    heroSubtitle: 'Última actualización: 28 de diciembre de 2026',
    html: `
            <p>Gracias por utilizar nuestros productos y servicios. Los Servicios los presta Florian Noirbent, empresario individual (entrepreneur individuel), con domicilio en 5 bis rue des Perrais, 41100 Naveil, Francia.</p>
            <h3>1. Aceptación de las condiciones</h3>
            <p>Al utilizar los servicios de Life Story AI, usted acepta cumplir estas condiciones. Le rogamos que las lea atentamente.</p>
            <h3>2. Uso de nuestros Servicios</h3>
            <p><strong>Cumplimiento de las normas:</strong> Debe respetar todas las normas y políticas asociadas a los Servicios.</p>
            <p><strong>Uso adecuado:</strong> No haga un uso indebido de nuestros Servicios. No debe interferir en nuestros Servicios ni intentar acceder a ellos por un medio distinto de la interfaz y las instrucciones que proporcionamos.</p>
            <h3>3. Privacidad</h3>
            <p>Su privacidad es primordial. Nuestra Política de privacidad detalla cómo tratamos sus datos personales y protegemos su privacidad cuando utiliza nuestros Servicios.</p>
            <h3>4. Su contenido en nuestros Servicios</h3>
            <p><strong>Derechos de propiedad:</strong> Usted conserva todos los derechos de propiedad intelectual sobre el contenido que envía a través de nuestros Servicios.</p>
            <p><strong>Licencia concedida a Life Story AI:</strong> Al enviar contenido, usted concede a Life Story AI una licencia limitada para utilizar, alojar y almacenar ese contenido en el marco de la prestación de nuestros Servicios.</p>
            <h3>5. Modificación y cese de nuestros Servicios</h3>
            <p>Nos reservamos el derecho de modificar o interrumpir un Servicio en cualquier momento. Usted es libre de dejar de utilizar nuestros Servicios en cualquier momento.</p>
            <h3>6. Reembolsos</h3>
            <p>Puede obtener el reembolso íntegro de su plan si lo solicita en los 30 días siguientes a la compra, siempre que no se haya impreso ningún libro. No podemos reembolsar un libro que ya se ha impreso. Si el plan era un regalo, solo la persona que lo compró puede pedir el reembolso.</p>
            <p>Los regalos por correo postal (la tarjeta impresa y el libro de bienvenida) quedan excluidos de esta política de reembolso una vez enviados: no reembolsamos su precio. El plan en sí se puede seguir reembolsando como se describe arriba. El libro de bienvenida no cuenta aquí como libro impreso.</p>
            <p>Para pedir un reembolso, escríbanos por correo electrónico o desde la página de contacto de la aplicación e indíquenos la dirección de correo electrónico que usó para la compra. Este derecho de reembolso se suma a los derechos que la ley le reconoce como consumidor.</p>
            <p>Si pagó en la aplicación para iPhone, este derecho de reembolso de 30 días no se aplica: solo Apple puede hacerle el reembolso, según sus propias reglas. Pídalo en <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Si pagó en la aplicación para Android, este derecho se aplica tal como se describe más arriba: escríbanos.</p>
            <h3>7. Exclusión de garantías</h3>
            <p>Nuestros Servicios se prestan «tal cual». En la medida en que lo permita la ley, excluimos toda garantía, expresa o implícita.</p>
            <h3>8. Limitación de responsabilidad</h3>
            <p>Life Story AI no será responsable de las pérdidas indirectas derivadas del uso de nuestros Servicios.</p>
            <h3>9. Revisión de las condiciones</h3>
            <p>Podremos revisar estas condiciones en el futuro. Los cambios no tendrán carácter retroactivo.</p>
            <h3>10. Jurisdicción</h3>
            <p>Toda controversia relacionada con estas Condiciones o con los Servicios se regirá por las leyes de Francia.</p>
            <h3>11. Contacto</h3>
            <p>Para cualquier pregunta sobre estas Condiciones, escríbanos a <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
  },
  privacy: {
    title: 'Política de privacidad',
    description: 'Prácticas de privacidad de Life Story AI.',
    seoTitle: 'Política de privacidad | Life Story AI',
    seoDescription: 'Lea cómo Life Story AI recoge, utiliza, conserva y protege la información personal.',
    heroTitle: 'Política de privacidad',
    heroSubtitle: 'Última modificación: 31 de diciembre de 2026',
    html: `
            <p>Life Story AI está editado por Florian Noirbent, empresario individual (entrepreneur individuel), con domicilio en 5 bis rue des Perrais, 41100 Naveil, Francia (SIREN 990 168 957). Es el responsable del tratamiento de los datos personales que se describen en esta política.</p>
            <h3>1. Introducción</h3>
            <p>En Life Story AI respetamos su privacidad y nos comprometemos a protegerla. Esta Política de privacidad explica qué datos personales recogemos en nuestro sitio web (life-story.ai) y en nuestra aplicación (app.life-story.ai, y nuestras aplicaciones para iPhone y Android), por qué los recogemos, qué empresas los reciben, cuánto tiempo los conservamos y cuáles son sus derechos.</p>
            <h3>2. Información que recogemos</h3>
            <p><strong>Su cuenta:</strong> Su nombre, su dirección de correo electrónico, su contraseña si ha definido una (guardada en forma de hash), su idioma y, si nos lo facilita, su número de teléfono. Si inicia sesión con Google, Google nos comunica su dirección de correo electrónico. Si inicia sesión con Apple, Apple nos comunica su dirección de correo electrónico o, si decide ocultarla, la dirección de reenvío que crea para usted, y, la primera vez, su nombre de pila si lo comparte.</p>
            <p><strong>Sus compras:</strong> Lo que ha comprado, el importe, la fecha y su código de activación. En el caso de un regalo: el nombre de la persona que lo recibe, el nombre de usted y su mensaje personal. Si el regalo se envía por correo postal: también el nombre, la dirección postal y el número de teléfono que nos indica para la entrega. En el caso de un libro impreso: el nombre, la dirección postal, la dirección de correo electrónico y el número de teléfono para la entrega. Los datos de su tarjeta se introducen en la página de nuestro proveedor de pagos, Stripe: nunca vemos ni guardamos el número de su tarjeta. Si compra un plan en una aplicación móvil, paga a Apple o a Google: recibimos una prueba de la compra, nunca los datos de su tarjeta. Los libros impresos se pagan siempre a través de Stripe.</p>
            <p><strong>Sus historias:</strong> Los textos, las fotos, las preguntas y las respuestas que usted y las personas a las que invita añaden a un libro, así como datos sobre la persona que cuenta la historia, como su nombre, su género y su año de nacimiento. Una historia de vida habla a menudo de otras personas y puede contener información sensible (salud, creencias, vida familiar): usted decide lo que escribe.</p>
            <p><strong>Su voz:</strong> Cuando dicta, el sonido de su micrófono se convierte en texto. No conservamos la grabación.</p>
            <p><strong>Sus conversaciones con Lisa y las notas de Lisa:</strong> Los mensajes que intercambia con Lisa, la asistente de la aplicación, y las notas que ella o usted guardan sobre un libro. Se almacenan con su cuenta y su libro. En la aplicación, solo usted puede ver su conversación; las notas las comparten las personas que escriben el libro.</p>
            <p><strong>El registro de actividad de un libro:</strong> Lo que se ha hecho en un libro, quién lo ha hecho y cuándo: por ejemplo, una historia creada o modificada, el número de palabras añadidas, una foto añadida, un capítulo cambiado de lugar o una persona invitada. Este registro puede contener el título de una historia, nunca su texto.</p>
            <p><strong>Las personas a las que invita:</strong> La dirección de correo electrónico de las personas a las que invita a leer, a escribir o a hacer preguntas en un libro. Solo la utilizamos para enviarles la invitación y darles acceso. Asegúrese de que estas personas están de acuerdo en que nos la facilite.</p>
            <p><strong>Información recogida automáticamente:</strong> Las páginas que visita, los enlaces y botones que pulsa, el tiempo que pasa en ellas, su tipo de dispositivo y de navegador, su dirección IP, el sitio desde el que ha llegado y, si ha llegado desde un anuncio, el identificador de clic facilitado por la red publicitaria (Google, Meta o TikTok). Cuando inicia sesión, registramos la fecha, el dispositivo y el lugar aproximado (país, región, ciudad) deducido de su dirección IP. También guardamos un registro de los correos que le enviamos y, si nos escribe, de sus mensajes.</p>
            <h3>3. Cómo utilizamos su información</h3>
            <p><strong>Prestación del servicio:</strong> Para crear su cuenta, ayudarle a escribir su libro con la ayuda de la inteligencia artificial, imprimirlo y entregarlo, cobrar los pagos y enviarle los correos del servicio (enlaces para iniciar sesión, invitaciones, preguntas para responder, confirmaciones de compra). Lo hacemos para ejecutar el contrato que tenemos con usted.</p>
            <p><strong>Medición, seguridad y mejora:</strong> Para medir la audiencia, entender cómo se utiliza el servicio, saber de dónde proceden nuestras ventas, encontrar y corregir errores, prevenir el fraude, invitar a los compradores a dejar una opinión y desarrollar nuevas funciones. Lo hacemos sobre la base de nuestro interés legítimo en gestionar y mejorar el servicio.</p>
            <p><strong>Comunicación:</strong> Podemos escribirle sobre nuestros servicios, promociones y novedades. Puede oponerse en cualquier momento escribiéndonos.</p>
            <p><strong>Obligaciones legales:</strong> Conservamos los registros que exigen las normas contables y fiscales.</p>
            <p>Cuando le pedimos su consentimiento, por ejemplo para usar su micrófono o para conectar un asistente de IA, puede retirarlo en cualquier momento.</p>
            <h3>4. Inteligencia artificial</h3>
            <p>Life Story AI utiliza la inteligencia artificial de otras empresas.</p>
            <p><strong>Ayuda para escribir:</strong> Para proponer preguntas, correcciones, resúmenes, títulos y capítulos, enviamos a los modelos de OpenAI el texto de sus historias, las preguntas y sus respuestas, y los datos del libro (título, tema, idioma, y el nombre, el género y el año de nacimiento de la persona que cuenta la historia). No les enviamos su dirección de correo electrónico. El resultado vuelve a su libro, donde puede conservarlo, cambiarlo o eliminarlo. Un texto escrito por una IA puede contener errores: le rogamos que lo relea.</p>
            <p><strong>Conversaciones con Lisa:</strong> Cuando habla con Lisa, enviamos a los modelos de OpenAI los mensajes de usted y las respuestas de Lisa, las notas del libro y lo que ella necesita para responderle: los datos del libro, las historias que lee, la página que está abierta, un resumen de la actividad reciente del libro, su nombre, y los nombres y roles de las personas que participan en el libro. Nuestro equipo puede leer una conversación cuando sea necesario para ayudarle o para solucionar un problema. Si le pide a Lisa que transmita una pregunta a nuestro equipo, ella nos envía un breve resumen.</p>
            <p><strong>Sus fotos:</strong> Para que Lisa y los resúmenes de sus historias tengan en cuenta lo que muestran sus fotos, enviamos a los modelos de OpenAI las fotos colocadas en sus historias y la foto de su portada. La IA describe cada una con palabras y guardamos esta descripción con la foto. La IA tiene la instrucción de no decir ni adivinar nunca quiénes son las personas. La descripción puede contener errores. Se elimina junto con la foto.</p>
            <p><strong>Dictado:</strong> Cuando dicta, su navegador envía el sonido de su micrófono directamente a Deepgram, que devuelve el texto. Nosotros no recibimos ni conservamos el sonido.</p>
            <p><strong>Fotos y grabaciones enviadas a Lisa:</strong> OpenAI recibe las fotos, para ver lo que muestran y leer su texto, y también el texto de las grabaciones; Deepgram recibe las grabaciones. Los archivos pasan por Cloudinary, que almacena nuestros archivos. Eliminamos una grabación una vez leída, a más tardar después de una semana, y una foto después de una semana. Conservamos su texto con su conversación. Una foto que Lisa pone en una historia a petición suya se copia en esa historia y se queda con su libro.</p>
            <p><strong>Copias que conservamos:</strong> Conservamos una copia de cada solicitud enviada a la IA y de su respuesta en nuestra propia base de datos, para controlar la calidad y los costes. También mantenemos un registro técnico de estas solicitudes en nuestro proveedor de estadísticas, PostHog (modelo utilizado, duración, tamaño). Este registro puede contener una copia del texto enviado a la IA, incluidos pasajes de sus historias.</p>
            <p>OpenAI y Deepgram tratan estos datos según sus propias condiciones y sus propios compromisos de privacidad.</p>
            <h3>5. Asistentes de IA conectados (ChatGPT, Claude)</h3>
            <p>Cuando esta opción está disponible, puede conectar un asistente de IA como ChatGPT (OpenAI) o Claude (Anthropic) a su cuenta de Life Story AI. Es opcional y solo ocurre si es usted quien lo pone en marcha: añade Life Story AI en el asistente, inicia sesión en su cuenta y aprueba el acceso.</p>
            <p>Una vez conectado, el asistente puede, cuando usted se lo pide, leer sus libros: títulos, capítulos, historias, fotos con sus pies y descripciones y, en los libros que son de usted o de los que es coautor, las notas, los ajustes, la actividad reciente, los pedidos de ejemplares impresos y los nombres de los participantes. Si usted lo ha permitido, también puede añadir o cambiar capítulos, historias, fotos, notas, preguntas y ajustes del libro. Lo que el asistente lee se envía a la empresa que lo gestiona y, a partir de ese momento, se trata según las condiciones y la política de privacidad de esa empresa y los ajustes de la cuenta que usted tiene en ella, no según esta política. Por nuestra parte, registramos el acceso que ha aprobado y, para cada acción del asistente, cuál se ha solicitado, si ha funcionado y cuánto ha tardado.</p>
            <p>Puede desconectar un asistente en cualquier momento en la aplicación, en Ajustes, en el apartado «Aplicaciones de IA conectadas». A partir de entonces, el asistente ya no tiene acceso a sus libros. Lo que el asistente ya ha leído sigue sujeto a la política propia de ese asistente.</p>
            <h3>6. Quién recibe su información</h3>
            <p>No vendemos su información personal. Solo la compartimos como se describe en esta política, con las empresas que nos ayudan a prestar el servicio. Cada una recibe únicamente lo que necesita:</p>
            <ul>
              <li><strong>OpenAI</strong> (ayuda para escribir y conversaciones con Lisa): el texto de sus historias, las preguntas, las respuestas, los datos del libro, sus conversaciones con Lisa, las notas del libro, las fotos de sus historias y de su portada, y las fotos que envía a Lisa.</li>
              <li><strong>Deepgram</strong> (dictado y grabaciones): el sonido de su micrófono y las grabaciones que envía a Lisa.</li>
              <li><strong>OVHcloud</strong> (alojamiento de la aplicación y de su base de datos, en Francia): todos los datos de la aplicación.</li>
              <li><strong>Google</strong>: el inicio de sesión con Google, si lo elige; el almacenamiento de nuestras copias de seguridad cifradas (Google Drive); los pagos en la aplicación para Android (Google Play), con un identificador técnico de su libro; Google también nos informa de los reembolsos; Google Tag Manager y Google Analytics en el sitio web y en la aplicación abierta en un navegador, no en las aplicaciones móviles (páginas visitadas, dispositivo, dirección IP, identificadores de cookies). Cuando se compra un plan, también en una aplicación móvil, nuestro servidor comunica la venta a Google Analytics (número de venta, producto, fecha y, si se conoce, importe), sin su nombre ni su dirección de correo electrónico. Google Tag Manager también puede cargar etiquetas que miden los resultados de nuestras campañas publicitarias.</li>
              <li><strong>Apple</strong>: el inicio de sesión con Apple, si lo elige; los pagos en la aplicación para iPhone (App Store), con un identificador técnico de su libro; Apple también nos informa de los reembolsos.</li>
              <li><strong>GitHub</strong> (alojamiento del sitio web life-story.ai): datos técnicos de conexión, como su dirección IP.</li>
              <li><strong>Cloudinary</strong> (almacenamiento de fotos, portadas y archivos de los libros).</li>
              <li><strong>Stripe</strong> (pagos y prevención del fraude): sus datos de pago, su nombre, su dirección de correo electrónico y señales sobre su dispositivo y su navegación en la aplicación.</li>
              <li><strong>Cloudprinter o Lulu</strong> (impresión y entrega de los libros y de los regalos enviados por correo postal): lo que se va a imprimir y el nombre, la dirección, la dirección de correo electrónico y el número de teléfono para la entrega. Los transmiten a la imprenta y al transportista.</li>
              <li><strong>Brevo</strong> (correos electrónicos): su nombre, su dirección de correo electrónico, el contenido de los correos que le enviamos e información sobre su cuenta y su libro que sirve para enviar los correos adecuados. Los correos enviados a las personas a las que invita contienen su nombre y su mensaje. El correo que confirma un regalo enviado por correo postal repite el nombre y la dirección de entrega.</li>
              <li><strong>Twilio y WhatsApp</strong> (recordatorios de preguntas por WhatsApp, cuando esta opción está activa y usted nos ha dado su número de teléfono): su nombre, su número de teléfono y la pregunta.</li>
              <li><strong>PostHog</strong> (estadísticas de uso, informes de errores y registro técnico de las solicitudes a la IA, con alojamiento en la Unión Europea): páginas visitadas y clics, dispositivo, compras y, cuando ha iniciado sesión, el identificador de su cuenta, su nombre, su dirección de correo electrónico y su idioma. PostHog también puede grabar cómo se desarrolla una visita en pantalla para que podamos reproducirla y entender un problema; esa grabación puede mostrar lo que aparece en la página.</li>
              <li><strong>Sentry</strong> (informes de errores): los detalles técnicos del error, con el identificador de su cuenta y su dirección de correo electrónico.</li>
              <li><strong>Trustpilot</strong> (invitaciones a dejar una opinión): el nombre y la dirección de correo electrónico de quien ha hecho la compra, después de esta.</li>
              <li><strong>IP2Location</strong> (ubicación aproximada al iniciar sesión): su dirección IP.</li>
              <li><strong>Slack</strong> (nuestras notificaciones internas): en el caso de un pedido de libros impresos, el nombre y la dirección para la entrega; en el caso de una pregunta que Lisa transmite a nuestro equipo, su resumen.</li>
            </ul>
            <p>Algunos archivos técnicos de nuestras páginas se cargan también desde otros servidores (por ejemplo, la biblioteca jQuery o imágenes alojadas por Umso), que en ese caso ven su dirección IP.</p>
            <p><strong>Las personas que usted elige:</strong> Las personas a las que invita a un libro pueden leerlo o añadir contenido, según el rol que les dé.</p>
            <p><strong>Por motivos legales:</strong> Si la ley lo exige o si creemos de buena fe que es necesario para proteger nuestros derechos o los derechos de otras personas.</p>
            <h3>7. Transferencias internacionales de datos</h3>
            <p>Nuestra aplicación y su base de datos están alojadas en Francia. Varias de las empresas mencionadas arriba, como OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub y Lulu, tienen su sede en Estados Unidos o tratan datos allí o en otros países de fuera de la Unión Europea, por lo que sus datos pueden salir de la Unión Europea. Estas empresas actúan según sus propias condiciones y sus propios compromisos de protección de datos; una transferencia fuera de la Unión Europea debe estar cubierta por las garantías previstas en el Reglamento General de Protección de Datos (RGPD), como una decisión de adecuación o cláusulas contractuales tipo. Puede escribirnos para saber más.</p>
            <h3>8. Cookies y tecnologías similares</h3>
            <p><strong>Necesarias para el servicio:</strong> Una cookie mantiene abierta su sesión en la aplicación. Su navegador también guarda algunas preferencias (por ejemplo, que ya ha visto una introducción) y, en el sitio web, la procedencia de su visita mientras dura esa visita, para que sepamos de dónde viene una venta.</p>
            <p><strong>Medición y otros servicios:</strong> PostHog instala una cookie, compartida entre el sitio web y la aplicación, para reconocer su navegador de una página a otra. Google Tag Manager y las herramientas que carga, como Google Analytics, pueden instalar sus propias cookies. Stripe utiliza cookies para prevenir el fraude.</p>
            <p>Puede bloquear o eliminar las cookies en los ajustes de su navegador. Sin la cookie de inicio de sesión, no puede utilizar la aplicación.</p>
            <h3>9. Conservación de los datos</h3>
            <p>Conservamos su cuenta y sus libros mientras su cuenta esté abierta. No eliminamos automáticamente las cuentas inactivas. También conservamos las versiones anteriores de sus historias, para poder recuperar un texto. Sus conversaciones con Lisa, las notas y el registro de actividad se conservan de la misma manera, mientras existan la cuenta y el libro.</p>
            <p>Puede eliminar su cuenta en cualquier momento, con el botón «Eliminar mi cuenta» donde la aplicación lo ofrezca o escribiéndonos. Al eliminar una cuenta, esta se cierra de inmediato: nadie puede iniciar sesión en ella ni abrir sus libros. Durante 30 días podemos devolvérsela si nos lo pide. Pasados 30 días, su perfil y sus libros se eliminan definitivamente, junto con sus conversaciones con Lisa, las notas de sus libros y sus registros de actividad.</p>
            <p>Después de eso se conservan dos cosas: los registros de los pedidos pagados, durante el tiempo que exijan las normas contables, y los textos, fotos o notas que haya añadido a un libro que pertenece a otra persona, que permanecen en ese libro con el registro de lo que se ha hecho en él. Después, los datos eliminados desaparecen de nuestras copias de seguridad cifradas a medida que estas caducan, lo que tarda hasta unos dos meses.</p>
            <p>Los registros técnicos vinculados a su cuenta (inicios de sesión, correos enviados, solicitudes a la IA) se conservan mientras exista la cuenta. Conservamos los registros de los pedidos pagados durante el tiempo que exijan las normas contables. Las empresas mencionadas arriba conservan los datos que reciben durante los plazos establecidos en sus propias políticas.</p>
            <p>Borramos el nombre, la dirección de entrega y el número de teléfono de un regalo enviado por correo postal 90 días después de su envío, y unos 30 días después si no se paga el pedido o si se cancela. Solo conservamos la ciudad y el país de los pedidos pagados.</p>
            <h3>10. Seguridad de los datos</h3>
            <p>Aplicamos medidas de seguridad para proteger su información personal contra el acceso no autorizado, la alteración o la destrucción: conexiones cifradas, contraseñas guardadas en forma de hash, acceso restringido a los datos y copias de seguridad cifradas. Ningún sistema es totalmente seguro; si un incidente afecta a sus datos, se lo comunicaremos como exige la ley.</p>
            <h3>11. Sus derechos</h3>
            <p>Puede ver y cambiar su información personal en los ajustes de su cuenta. También tiene derecho a pedirnos una copia de sus datos (acceso), a que se corrijan (rectificación) o se borren (supresión), a limitar su uso (limitación del tratamiento) o a oponerse a él (oposición), a recibirlos en un formato reutilizable (portabilidad) y a retirar un consentimiento que haya dado.</p>
            <p>Para ejercer estos derechos, escríbanos a la dirección que figura más abajo, si es posible desde la dirección de correo electrónico de su cuenta. Respondemos en el plazo de un mes. Si cree que no respetamos sus derechos, puede presentar una reclamación ante la autoridad francesa de protección de datos, la CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>), o ante la autoridad de su país.</p>
            <h3>12. Cambios en esta política</h3>
            <p>Podemos actualizar esta Política de privacidad de vez en cuando. Le informaremos de cualquier cambio publicando la nueva Política de privacidad en esta página, con su fecha.</p>
            <h3>13. Contacto</h3>
            <p>Para cualquier pregunta sobre esta Política de privacidad o sobre sus datos, escriba a Florian Noirbent a <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a> o por correo postal a la dirección que figura al principio de esta página.</p>
          `,
  },
  legalNotice: {
    title: 'Aviso legal',
    description: 'Información sobre el editor y el alojamiento de Life Story AI.',
    seoTitle: 'Aviso legal | Life Story AI',
    seoDescription: 'Editor, contacto y alojamiento del sitio web de Life Story AI.',
    heroTitle: 'Aviso legal',
    html: `
            <h3>Identificación del editor y del sitio web</h3>
            <ul>
              <li>Editor: Florian Noirbent, empresario individual (entrepreneur individuel)</li>
              <li>SIREN: 990 168 957</li>
              <li>SIRET: 990 168 957 00019</li>
              <li>Dirección: 5 bis rue des Perrais, 41100 Naveil, Francia</li>
              <li>IVA: IVA no aplicable, artículo 293 B del Código General de Impuestos francés (CGI)</li>
              <li>Sitio web: <a href="/es">Life Story AI</a></li>
            </ul>
            <h3>Contacto</h3>
            <p>Persona de contacto: Florian Noirbent<br>Correo electrónico: <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Alojamiento</h3>
            <p>Aplicación y sus datos: OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, Francia<br>Sitio web: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos</p>
            <h3>Otros</h3>
            <p><a href="/es/terms-of-service/">Condiciones de uso</a><br><a href="/es/privacy-policy/">Política de privacidad</a></p>
          `,
  },
  structuredData: {
    plans: {
      starter: { name: 'Life Story AI – Digital', description: `Libro digital, ${productFacts.plans.starter.access.es} de acceso, sin libro impreso.` },
      author: { name: 'Life Story AI – Libro impreso', description: `Un libro impreso en color, ${productFacts.plans.author.access.es} de acceso, envío gratis a todo el mundo.` },
      family: { name: 'Life Story AI – Familia', description: `Cinco libros impresos en color, ${productFacts.plans.family.access.es} de acceso, hasta ${productFacts.plans.family.contributors} participantes.` },
    },
    product: 'Biografía guiada: responda a una pregunta por semana, por voz o por escrito; una biógrafa de IA convierte las respuestas en capítulos y usted recibe un libro impreso.',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace sea antiguo o esté mal escrito. Estas páginas pueden ayudarle:',
    home: 'Página de inicio',
    gift: 'Regalar Life Story',
  },
  announcement: 'Anuncio',
};
