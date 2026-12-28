import type { LandingPageContent } from './types';
import { extraBookPrice, giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'pt');
const startHref = registrationHref({ locale: 'pt', product: 'standard' });
const giftHref = registrationHref({ locale: 'pt', product: 'standard', gift: true });

export const ptContent: LandingPageContent = {
  locale: 'pt',
  meta: {
    title: 'Escreva o livro da sua vida com IA – Life Story AI',
    description:
      'Escreva sua história de vida com a ajuda da IA: uma pergunta por semana, por voz ou texto, e um livro impresso com suas fotos. Um presente para os pais.',
  },
  nav: {
    links: [
      { label: 'Presentear', href: '/pt/presentear-biografia' },
      { label: 'Exemplos', href: '#examples' },
      { label: 'Funcionalidades', href: '#feature' },
      { label: 'Preços', href: '#new-pricing' },
    ],
    authCtas: [{ label: 'Entrar', href: 'https://app.life-story.ai/sign_in?locale=pt' }],
    buyCta: { label: `Começar meu livro – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "Conte uma história de vida com uma biógrafa de IA <span class='highlight'>e tenha o livro impresso nas mãos</span>",
    description:
      'Responda a uma pergunta por semana, por voz ou texto. A Lisa, nossa biógrafa de IA, transforma as respostas em capítulos, e você recebe um livro impresso com suas fotos. Escreva sua própria história ou a da sua mãe ou do seu pai.',
    cta: { label: `Começar meu livro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Dar de presente', href: giftHref },
    info: 'Comece a escrever logo após o pagamento · Garantia de reembolso de 30 dias',
    image: 'heroFamilyBook',
    alt: 'Livro de memórias Life Story AI',
  },
  trustpilot: {
    summary: `Nota ${productFacts.trustpilot.rating.replace('.', ',')} de 5 no Trustpilot`,
    reviews: `${productFacts.trustpilot.reviewCount} avaliações`,
  },
  testimonials: {
    title: 'O que nossos clientes dizem',
    description: 'Visite nossa página no Trustpilot para ler mais avaliações.',
    items: [
      {
        rating: '5 / 5',
        quote:
          'Experimentei o Life Story com um dos meus pais e é fantástico. É incrivelmente simples. Recomendo muito a Lisa a quem quer registrar as histórias da família de um jeito fácil e divertido.',
        author: 'Ler a avaliação de Octave',
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          'Usar o Life Story foi uma experiência encantadora, que aproximou nossa família por meio das preciosas memórias do vovô. Recomendo muito a todas as famílias que querem preservar sua história de uma forma tão especial.',
        author: 'Ler a avaliação de Julia',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          'Dei o Life Story à minha mãe no aniversário dela, para guardarmos um registro da nossa família na Itália e na França e para que meu pequeno Leo também possa se lembrar da família e de todas aquelas pequenas histórias. Ela adorou o presente.',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: 'Como funciona',
    steps: [
      {
        title: 'Para você ou de presente',
        description:
          'Comece seu próprio livro ou dê um de presente: um cartão-presente para imprimir, com sua mensagem, chega por e-mail logo após o pagamento.',
      },
      {
        title: 'Uma pergunta por semana',
        description:
          'Responda por voz ou texto, em mais de 100 idiomas e variantes. A Lisa faz perguntas para saber mais e transforma as respostas em capítulos que você pode editar.',
      },
      {
        title: 'O livro impresso nas mãos',
        description:
          'Adicione fotos e escolha a capa. Quando a história estiver pronta, o livro incluído nos planos Livro impresso e Família é entregue sem custo em todo o mundo.',
      },
    ],
  },
  roles: {
    titleHtml: "Escrevam a história <span class='highlight'>em conjunto</span>",
    description:
      'Convide as pessoas queridas a participar do livro com diferentes funções: escrever com você ou fazer aquelas perguntas que sempre quiseram fazer.',
    items: [
      {
        title: 'Autor principal',
        description:
          'Conta a história e pode convidar outras pessoas a participar. Também pode ser quem deu o Life Story de presente e adiciona como coautor a pessoa que o recebeu.',
        image: 'roleMainAuthor',
        alt: 'Ilustração do autor principal',
      },
      {
        title: 'Coautor(es)',
        description:
          'Uma ou mais pessoas que ajudam o autor principal a escrever. Podem adicionar ou editar histórias e têm o mesmo nível de acesso que o autor principal.',
        image: 'roleCoauthor',
        alt: 'Ilustração dos coautores',
      },
      {
        title: 'Entrevistador(es)',
        description:
          'Podem fazer perguntas ao autor do livro, que responde criando uma história. Exemplo: “Por que você se mudou para a França depois dos estudos?” Não têm acesso às histórias.',
        image: 'roleInterviewer',
        alt: 'Ilustração dos entrevistadores',
      },
      {
        title: 'Leitor(es)',
        description:
          'Leem as histórias à medida que são escritas e podem sugerir perguntas, mas não podem alterar nada. Quando você dá o Life Story de presente, passa a ser leitor do livro assim que o presente é ativado.',
        image: 'roleSubscriber',
        alt: 'Ilustração de uma família de leitores',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "Conte com a Lisa, sua <span class='highlight'>biógrafa pessoal</span>",
    description: 'A Lisa é nossa inteligência artificial. Ela faz as perguntas, escuta as respostas e ajuda com o livro, por voz ou por escrito.',
    items: [
      {
        icon: 'clipboard',
        title: 'Basta responder às perguntas',
        description:
          'Por exemplo: “Onde você cresceu?”, “Quantos irmãos você tinha?”, “Como era a casa da sua infância?”, “O que seus pais faziam?”',
      },
      {
        icon: 'profile',
        title: 'Perguntas personalizadas',
        description:
          'A Lisa faz perguntas relevantes, com base no que sua mãe ou seu pai já contou. Por exemplo: “Sem irmãos em casa, como você se divertia?”',
      },
      {
        icon: 'list',
        title: 'Escolha as perguntas ou crie as suas',
        description:
          'Sua mãe ou seu pai sempre pode escolher entre várias perguntas, responder a algumas e pular outras. Você também pode criar suas próprias perguntas, sem limite.',
      },
      {
        icon: 'spark',
        title: 'Converse com ela como falaria com uma pessoa',
        description:
          'A Lisa conhece seu livro. Pergunte o que contar em seguida, peça que releia uma história ou que mude um capítulo de lugar. Ela mostra o que mudaria, e quem decide é você.',
      },
      {
        icon: 'edit',
        title: 'Cartas antigas e gravações também contam',
        description:
          'Envie à Lisa a foto de uma página manuscrita ou uma gravação. Ela transforma em texto, você confere e, depois do seu sim, ele vira uma história do livro.',
      },
      {
        icon: 'collaboration',
        title: 'Com sua ajuda ou com total autonomia',
        description:
          'Você pode se sentar ao lado da sua mãe ou do seu pai e cuidar do aplicativo, ou mostrar uma vez como funciona e deixar que continue por conta própria.',
      },
    ],
    checks: ['Perguntas personalizadas', 'Respostas rápidas e fáceis', 'Sem precisar saber escrever bem'],
    image: 'lisa-pt',
    alt: 'Uma conversa com a Lisa: a autora pergunta o que contar agora, e a Lisa sugere uma história',
  },
  bookTypes: {
    title: 'Crie um livro único, como sua história',
    description: 'Veja exemplos de livros que você pode criar por conta própria ou com outras pessoas:',
    items: [
      {
        title: 'História de vida',
        description:
          'Conte sua história em um livro, do seu jeito e no seu ritmo. Você pode organizá-la em ordem cronológica, por tema ou de forma totalmente livre.',
        image: 'bookLifeStory',
        alt: 'Exemplo de livro de história de vida',
      },
      {
        title: 'História da família',
        description:
          'Conte a história da sua família em um belo livro, por conta própria ou em conjunto. Adicione fotos e deixe que cada um peça seu exemplar.',
        image: 'bookFamilyHistory',
        alt: 'Exemplo de livro de história da família',
      },
      {
        title: 'Livro de nascimento',
        description:
          'Registre em um belo livro o nascimento ou os primeiros anos do seu filho ou da sua filha, enquanto as memórias ainda estão frescas. Adicione fotos sem limite.',
        image: 'bookBirthBook',
        alt: 'Exemplo de livro de nascimento',
      },
      {
        title: 'Narrativa livre',
        description:
          'Conte a história do seu relacionamento ou de uma pessoa querida, ou guarde suas reflexões, seu percurso profissional e tudo o que importa para você.',
        image: 'bookFreeNarrative',
        alt: 'Exemplo de livro de narrativa livre',
      },
      {
        title: 'Diário de viagem',
        description:
          'Transforme uma viagem marcante em livro. Convide pessoas queridas para ajudar a escrever durante ou depois da viagem e adicione fotos sem limite.',
        image: 'bookTravelBook',
        alt: 'Exemplo de diário de viagem',
      },
      {
        title: 'Cartão-presente',
        description:
          'Dê o Life Story AI a alguém que você ama e deixe a pessoa decidir o que quer contar. Um presente original para pais, avós e familiares próximos.',
        image: 'bookGiftCard',
        alt: 'Cartão-presente Life Story AI',
      },
    ],
  },
  weeklyFlow: {
    title: 'Nunca foi tão fácil contar sua história em um livro',
    description: 'A Lisa cuida de tudo',
    items: [
      {
        title: 'Uma pergunta da Lisa por e-mail, toda semana',
        description:
          'A Lisa envia uma nova pergunta por e-mail toda semana. Você só precisa responder. Se quiser, pode responder a mais perguntas.',
        image: 'weeklyQuestion-pt',
        alt: 'Exemplo de pergunta da semana',
      },
      {
        titleHtml: "Não precisa digitar, <span class='highlight'>basta falar</span>",
        title: 'Não precisa digitar, basta falar',
        description:
          'Você não precisa digitar nada. Você fala, e suas palavras aparecem na página. O ditado por voz escuta no idioma do seu livro: há mais de 100 idiomas e variantes para escolher.',
        video: 'voiceDemo-pt',
        alt: 'Demonstração de resposta por voz',
      },
      {
        title: 'Um texto agradável de ler, com a sua voz',
        description:
          'A Lisa pode corrigir ou reescrever um parágrafo, no estilo que você escolher. A versão dela aparece abaixo da sua, e a sua só é substituída se você quiser.',
        image: 'rewrite-pt',
        alt: 'Um parágrafo como foi ditado e, abaixo, a versão que a Lisa sugere',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>Personalize e compartilhe seu livro</span>",
    description: 'Dê o toque final antes de receber o exemplar impresso.',
    items: [
      {
        icon: 'cover',
        title: 'Personalize a capa',
        description: 'Escolha uma das oito capas, adicione sua foto e seu título, e gire o livro na tela.',
      },
      {
        icon: 'photo',
        title: 'Coloque fotos dentro das histórias',
        description: 'Adicione quantas fotos quiser, entre os parágrafos, no lugar certo. Fotos antigas, escuras ou tortas podem ser recuperadas no aplicativo.',
      },
      {
        icon: 'edit',
        title: 'Edite, exclua ou adicione conteúdo',
        description: 'Você pode editar ou remover qualquer texto. Também pode adicionar suas próprias perguntas ou histórias ao livro.',
      },
      {
        icon: 'share',
        title: 'Compartilhe seu livro com familiares e amigos',
        description:
          'Crie links personalizados para que familiares e amigos peçam seus próprios exemplares. Eles recebem os livros em casa, e você acompanha os pedidos no seu painel.',
      },
    ],
    image: 'cover-pt',
    alt: 'Três livros impressos com capas diferentes',
  },
  pricing: {
    title: 'A mais bela herança que você vai deixar',
    description: 'Transforme suas memórias em um livro inesquecível. Não é preciso ter experiência com a escrita.',
    featuredBadge: 'Mais escolhido',
    plans: [
      {
        name: 'DIGITAL',
        description: 'Guarde suas memórias em formato digital. Imprima depois.',
        price: planPrice('starter', 'pt'),
        cta: { label: 'Escolher Digital', href: registrationHref({ locale: 'pt', product: 'digital' }) },
      },
      {
        name: 'LIVRO IMPRESSO',
        description: 'Transforme suas memórias em um belo livro impresso.',
        price: authorPrice,
        featured: true,
        cta: { label: 'Escolher Livro impresso', href: startHref, primary: true },
      },
      {
        name: 'FAMÍLIA',
        description: `O grande projeto da família. Convide todos a participar durante ${plans.family.access.pt}.`,
        price: planPrice('family', 'pt'),
        cta: { label: 'Escolher Família', href: registrationHref({ locale: 'pt', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: 'Livro impresso',
        tooltipApplies: [false, true, true],
        tooltip: `Até ${productFacts.printedBookMaxColorPages} páginas em cores`,
        values: [
          '❌ Sem livro impresso',
          `<strong>✅ ${plans.author.includedBooks} livro em cores incluído</strong>`,
          `<strong>📚 ${plans.family.includedBooks} livros em cores incluídos</strong>`,
        ],
      },
      {
        label: 'Fotos',
        tooltip: 'Fotos e ilustrações em cores',
        values: ['♾️ Fotos ilimitadas', '♾️ Fotos ilimitadas', '♾️ Fotos ilimitadas'],
      },
      {
        label: 'Entrega',
        tooltipApplies: [false, true, true],
        tooltip: 'Entrega dos livros incluídos no plano',
        values: ['—', '✈️ Entrega grátis em todo o mundo', '✈️ Entrega grátis em todo o mundo'],
      },
      {
        label: 'Participantes',
        tooltip: 'O número de pessoas que escrevem no livro, incluindo você. Você pode convidar quantos entrevistadores e leitores quiser',
        values: [
          `Individual, ${plans.starter.contributors} autor`,
          '👥 <strong>Dupla (você + 1 pessoa)</strong>',
          `<strong>👨‍👩‍👧‍👦 Família (até ${plans.family.contributors})</strong>`,
        ],
      },
      {
        label: 'Biógrafa de IA',
        tooltip: 'Ditado por voz, perguntas personalizadas, conversa com a Lisa, ajuda com a escrita e muito mais',
        values: ['Incluída', 'Incluída, <strong>limite diário de IA em dobro</strong>', 'Incluída, <strong>limite diário de IA em dobro</strong>'],
      },
      {
        label: 'Tempo de acesso',
        tooltip: 'Começa quando o código de ativação é usado, não no dia da compra',
        values: [plans.starter.access.pt, plans.author.access.pt, plans.family.access.pt],
      },
      {
        label: 'Livro adicional',
        values: [
          `${extraBookPrice('starter', 'pt')} / livro`,
          `${extraBookPrice('author', 'pt')} / livro`,
          `<strong>${extraBookPrice('family', 'pt')} / livro</strong> 🔥`,
        ],
      },
      {
        label: 'Versão digital',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 Garantia de reembolso de ${productFacts.refundDays} dias`,
    description:
      `Se você, sua mãe ou seu pai não gostar, ou se o presente nunca for usado, você pode pedir o reembolso total do seu plano em até ${productFacts.refundDays} dias após a compra, desde que nenhum livro tenha sido impresso.`,
  },
  examples: {
    title: 'Exemplos de livros',
    description: 'É isto que você vai receber no final.',
    items: [
      { image: 'exampleGift', alt: 'Exemplo de livro para presente' },
      { image: 'exampleAutobiography', alt: 'Exemplo de autobiografia impressa' },
      { image: 'exampleFamilyStory', alt: 'Exemplo de história da família impressa' },
    ],
  },
  privacy: {
    title: 'Respeitamos sua privacidade',
    descriptionHtml: 'Seus dados são protegidos e nunca são vendidos. As empresas que nos ajudam a prestar o serviço estão listadas na nossa <a href="/pt/privacy-policy/">política de privacidade</a>.',
  },
  finalCta: {
    title: 'Preserve agora as histórias que importam',
    description: 'Um presente original e muito pessoal para sua mãe, seu pai, sua avó ou para você.',
    cta: { label: `Começar meu livro – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: 'Dar de presente', href: giftHref },
    info: `${plans.author.access.pt} de acesso ao aplicativo, com o primeiro exemplar impresso incluído.`,
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        id: 'what-is',
        question: 'O que é o Life Story AI?',
        answer:
          'O Life Story AI é um aplicativo que usa inteligência artificial para ajudar você a escrever sua autobiografia ou a biografia da sua mãe ou do seu pai.',
      },
      {
        id: 'what-am-i-buying',
        question: 'O que exatamente estou comprando?',
        answer:
          `O produto final é um livro de verdade, com até ${productFacts.printedBookMaxColorPages} páginas, impresso e enviado para você. Você pode escolher o estilo, personalizar a capa e editar ou remover capítulos como quiser. No plano Digital, você compra apenas a versão digital.`,
      },
      {
        id: 'lisa',
        question: 'Quem é a Lisa?',
        answer:
          'A Lisa é a inteligência artificial que atua como sua biógrafa pessoal. Você pode conversar com ela por voz ou por escrito. Ela faz perguntas, sugere o que contar em seguida, ajuda com o texto e organiza os capítulos, e a última palavra é sempre sua.',
      },
      {
        id: 'for-someone-else',
        question: 'Posso escrever a biografia de outra pessoa, como minha mãe ou minha avó?',
        answer: 'Sim. Nesse caso, você faz o papel de entrevistador e usa o aplicativo na presença dela.',
      },
      {
        id: 'participants',
        question: 'Quantas pessoas podem participar da escrita de um livro?',
        answer: 'Depende do seu plano: uma pessoa no Digital, duas no Livro impresso e até 10 participantes no Família. Contam todas as pessoas que escrevem, incluindo o proprietário. Entrevistadores e leitores não contam.',
      },
      {
        id: 'languages',
        question: 'Quais idiomas posso usar?',
        answer:
          'O aplicativo está disponível em português, inglês, francês, espanhol, alemão, italiano e chinês simplificado. Já o livro pode ser escrito e ditado em mais de 100 idiomas e variantes.',
      },
      {
        id: 'several-books',
        question: 'Posso ter vários livros?',
        answer:
          'Sim. Todos os seus livros, e os que sua família compartilha com você, ficam na mesma conta. Cada livro tem seu próprio plano, e quem participa de um livro pago tem 30% de desconto no próximo. Entre na sua conta e clique em Começar um novo livro: os preços reduzidos aparecem lá.',
      },
      {
        id: 'time-to-write',
        question: 'Quanto tempo leva para escrever um livro completo?',
        answer:
          'Em geral, são necessárias de 10 a 20 horas de gravação para escrever o livro. Isso costuma representar cerca de 3 a 6 tardes.',
      },
      {
        id: 'gift',
        question: 'Posso dar o Life Story de presente?',
        answer:
          `Sim. Logo após o pagamento, você recebe por e-mail um cartão-presente para imprimir, com o nome da pessoa e sua mensagem, e o código de ativação de que ela vai precisar para começar. Você também pode adicionar um cartão impresso (+ ${giftByPostPrice('card', 'pt')}) ou um livro de boas-vindas (+ ${giftByPostPrice('book', 'pt')}), enviados pelo correio com frete incluído. Ainda não os enviamos para o Brasil.`,
      },
      {
        id: 'gift-day',
        question: 'O que a pessoa recebe no dia do presente, por exemplo, no dia de Natal?',
        answer:
          'O cartão-presente para imprimir, com o nome dela e sua mensagem, e o código de ativação. Os dois chegam ao seu e-mail logo após o pagamento, então não há entrega a esperar: imprima o cartão ou encaminhe-o por e-mail. Se você adicionar um cartão impresso ou um livro de boas-vindas, ele vai pelo correio para o endereço que você escolher, fora do Brasil: conte de 1 a 2 semanas para o cartão e de 2 a 3 para o livro, mais em países distantes. Quando quiser, a pessoa cria uma conta em app.life-story.ai, digita o código e começa a responder às perguntas da Lisa. O livro impresso vem depois, quando a história estiver escrita.',
      },
      {
        id: 'gift-follow',
        question: 'Posso acompanhar o progresso do livro que dei?',
        answer:
          'Sim. Quando a pessoa ativa o presente, você recebe um e-mail com um link para o livro dela. Você pode ler as histórias à medida que são escritas e sugerir perguntas, mas não pode alterar nada. A pessoa é informada disso antes de ativar o presente e pode remover seu acesso a qualquer momento.',
      },
      {
        id: 'devices',
        question: 'A pessoa precisa de um smartphone ou de um endereço de e-mail?',
        answer:
          'Não é preciso ter smartphone: o Life Story funciona no navegador de um computador, tablet ou telefone, e as respostas podem ser digitadas ou faladas. Já o endereço de e-mail é necessário para criar a conta, e a pergunta da semana da Lisa chega por e-mail. Se sua mãe ou seu pai não tem e-mail, você pode criar a conta e usar o aplicativo junto com ela ou ele, como entrevistador.',
      },
      {
        id: 'access-start',
        question: 'Quando começa o período de acesso?',
        answer:
          `Quando o código de ativação é usado, não no dia da compra. Um presente comprado em dezembro e ativado em janeiro dá acesso a partir de janeiro: ${plans.author.access.pt} no plano Livro impresso, ${plans.starter.access.pt} no Digital e ${plans.family.access.pt} no Família.`,
      },
      {
        id: 'print-time',
        question: 'Quanto tempo levam a impressão e a entrega?',
        answer:
          'Cerca de 2 semanas a partir do pedido do livro, e cerca de 3 semanas em dezembro. O livro é impresso quando a história está escrita e você faz o pedido no aplicativo.',
      },
      {
        id: 'extra-books',
        question: 'Posso pedir livros adicionais?',
        answer: 'Sim. Se você gostar do primeiro exemplar, pode pedir outros pelo preço correspondente ao seu plano.',
      },
      {
        id: 'own-texts',
        question: 'Posso escrever meus próprios textos ou histórias?',
        answer: 'Sim. As orientações e as perguntas da Lisa são opcionais: você conta a história que quiser contar.',
      },
      {
        id: 'old-letters',
        question: 'Já tenho cartas, um diário ou gravações. Posso usar?',
        answer:
          'Sim. Envie à Lisa fotos das páginas, manuscritas ou digitadas, ou seus arquivos de áudio. Ela transforma tudo em texto e pergunta como você quer: uma história ou várias, suas palavras como estão ou corrigidas. Letra manuscrita é difícil de ler e alguns erros podem ficar, por isso leia o texto antes. Nada é adicionado ao livro antes do seu sim.',
      },
      { id: 'question-limit', question: 'Há um limite de perguntas?', answer: 'Não. Você pode responder a quantas perguntas quiser.' },
      {
        id: 'page-limit',
        question: 'Há um limite de páginas para o livro?',
        answer: `Sim. O livro impresso pode ter no máximo ${productFacts.printedBookMaxColorPages} páginas.`,
      },
      { id: 'questions-per-week', question: 'Posso responder a mais de uma pergunta por semana?', answer: 'Sim. Você pode responder a quantas perguntas quiser por semana.' },
      { id: 'photo-limit', question: 'Há um limite de fotos?', answer: `Não. Uma história pode ter quantas fotos você quiser, desde que o livro não passe de ${productFacts.printedBookMaxColorPages} páginas.` },
      { id: 'photo-color', question: 'As fotos são impressas em cores?', answer: 'Sim.' },
      { id: 'support', question: 'Vocês oferecem atendimento ao cliente?', answer: 'Sim. Se tiver algum problema, você pode falar conosco por e-mail ou, depois de entrar na sua conta, pela página Ajuda do aplicativo.' },
      {
        id: 'refund',
        question: 'Qual é a política de reembolso?',
        answer:
          `Se sua compra não agradar, basta enviar um pedido de reembolso em até ${productFacts.refundDays} dias após a compra. Você receberá o reembolso total. Não podemos reembolsar livros que já foram impressos nem presentes já enviados pelo correio. No caso de presentes, só quem fez a compra pode pedir o reembolso.`,
      },
      { id: 'format', question: 'Qual é o formato do livro impresso?', answer: 'O livro impresso mede 14,8 × 21 cm (A5, 5,8 × 8,3 polegadas).' },
      { id: 'delivery', question: 'Onde vocês entregam?', answer: 'Entregamos os livros impressos em todo o mundo. Os presentes enviados pelo correio chegam a menos países, e ainda não ao Brasil.' },
      {
        id: 'print-location',
        question: 'Onde os livros são impressos?',
        answer:
          'Por meio da nossa rede de gráficas parceiras, os livros são impressos e enviados da América do Norte, da Europa, da Austrália ou da Índia, dependendo de onde você mora.',
      },
      { id: 'digital', question: 'Posso ter uma versão digital do meu livro?', answer: 'Sim. Você pode exportar seu livro em PDF, ePub ou texto a qualquer momento.' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', 'Feito na França'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: 'Cartão-presente', href: giftHref },
          { label: 'Funcionalidades', href: '#feature' },
          { label: 'Preços', href: '#new-pricing' },
          { label: 'Privacidade', href: '/pt/privacy-policy' },
          { label: 'Termos de uso', href: '/pt/terms-of-service' },
          { label: 'Aviso legal', href: '/pt/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: 'Perguntas frequentes', href: '#faq' },
          { label: 'Sobre nós', href: '/pt/team' },
          { label: 'Visão', href: '/pt/vision' },
          { label: 'Blog', href: '/blog' },
        ],
      },
      {
        title: 'Veja também',
        links: [
          { label: 'Biografia de presente', href: '/pt/presentear-biografia' },
          { label: 'Autobiografia', href: '/pt/autobiografia' },
          { label: 'Biografia da mãe', href: '/pt/biografia-mae' },
          { label: 'Biografia da avó', href: '/pt/biografia-avo' },
          { label: 'Impacto', href: '/pt/impact' },
        ],
      },
    ],
  },
};
