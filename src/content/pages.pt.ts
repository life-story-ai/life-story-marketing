import { productFacts } from './product-facts';
import type { TranslatedPages } from './types';

const maxPages = productFacts.printedBookMaxColorPages;

export const pt: TranslatedPages = {
  chrome: {
    seeAlsoTitle: 'Veja também',
    variantLinks: {
      gift: { label: 'Biografia de presente', href: '/pt/presentear-biografia' },
      autobiography: { label: 'Autobiografia', href: '/pt/autobiografia' },
      motherBiography: { label: 'Biografia da mãe', href: '/pt/biografia-mae' },
      grandmotherBiography: { label: 'Biografia da avó', href: '/pt/biografia-avo' },
      childhoodBook: { label: 'Livro da infância', href: '/pt/livro-infancia' },
    },
    impact: { label: 'Impacto', href: '/pt/impact' },
    productTruth: {
      customizationDescription: `Dê o toque final antes de receber um livro impresso de até ${maxPages} páginas.`,
      photoTitle: 'Coloque quantas fotos quiser nas histórias',
      photoDescription: 'Coloque-as entre os parágrafos, no lugar certo. Fotos antigas, escuras ou tortas podem ser recuperadas no aplicativo.',
      printedRowLabel: 'Livro impresso',
      printedTooltip: `Até ${maxPages} páginas impressas em cores`,
      photoRowLabel: 'Fotos',
      photoValue: 'Fotos ilimitadas',
    },
  },
  impact: {
    title: 'Impacto',
    description: 'Escrever a própria história, seja uma autobiografia, um livro de memórias da família, um diário, um relato de viagem ou a história de um nascimento ou de um encontro, traz muitos benefícios comprovados para a saúde mental, os laços sociais e a preservação do patrimônio cultural.',
    seoTitle: 'Nosso impacto positivo | Life Story AI',
    seoDescription: 'Descubra como o Life Story AI apoia a saúde mental, o diálogo entre gerações, os laços sociais e o patrimônio cultural por meio das histórias de vida.',
    heroTitle: 'Somos uma startup movida pelo impacto',
    introHtml: 'Escrever a própria história, seja uma autobiografia, um livro de memórias da família, um diário, um relato de viagem ou a história de um nascimento ou de um encontro, traz muitos benefícios comprovados, seja para a <strong>saúde mental</strong>, os <strong>laços sociais</strong> ou a preservação do <strong>patrimônio cultural</strong>.',
    benefits: [
      {
        title: 'Bem-estar psicológico',
        description: 'Vários estudos mostram que a escrita expressiva (histórias de vida, diários etc.) tem efeitos concretos sobre a saúde mental.',
        alt: 'Ilustração que representa o bem-estar psicológico',
      },
      {
        title: 'Compreensão entre gerações',
        description: 'Escrever e transmitir histórias de vida tem um papel essencial no diálogo entre gerações e fortalece a solidariedade entre elas.',
        alt: 'Ilustração que representa a compreensão entre gerações',
      },
      {
        title: 'Laços sociais',
        description: 'Compartilhar histórias pessoais com outras pessoas (família, amigos ou grupos) cria pontos em comum e uma história partilhada com quem está mais perto de você.',
        alt: 'Ilustração que representa os laços sociais',
      },
      {
        title: 'Preservação do patrimônio cultural',
        description: 'Escrever histórias de vida contribui para a memória coletiva e para a preservação do patrimônio cultural imaterial.',
        alt: 'Ilustração que representa a preservação do patrimônio cultural',
      },
    ],
    bodyHtml: `
      <p>Os Objetivos de Desenvolvimento Sustentável (ODS) das Nações Unidas são um plano global para um futuro mais justo e sustentável. No Life Story AI, temos orgulho de ver que nossa missão corresponde diretamente às metas específicas de vários desses objetivos e faz de cada história pessoal uma contribuição para o progresso coletivo.</p>
      <p><strong>Veja como nos inserimos nesse quadro global</strong>:</p>
      <h3>ODS 3: Saúde e bem-estar</h3>
      <p>A meta 3.4 pretende, “até 2030, reduzir em um terço a mortalidade prematura por doenças não transmissíveis via prevenção e tratamento, e promover a saúde mental e o bem-estar”.<br>Nossa contribuição: ao oferecer uma ferramenta de escrita expressiva, o Life Story AI participa ativamente da promoção da saúde mental e do bem-estar. Registrar o próprio percurso de vida é um método reconhecido para melhorar a saúde emocional, esclarecer as ideias e atenuar os efeitos do estresse e do isolamento.</p>
      <h3>ODS 11: Cidades e comunidades sustentáveis</h3>
      <p>A meta 11.4 é explícita: “Fortalecer esforços para proteger e salvaguardar o patrimônio cultural e natural do mundo”.<br>Nossa contribuição: respondemos diretamente a essa meta ao oferecer uma forma moderna e acessível de preservar o patrimônio cultural imaterial presente nas histórias de vida. Cada história registrada é uma faceta da nossa memória coletiva, salvaguardada e protegida para as gerações futuras.</p>
      <h3>ODS 10: Redução das desigualdades</h3>
      <p>A meta 10.2 pretende, “até 2030, empoderar e promover a inclusão social, econômica e política de todos, independentemente da idade, sexo, deficiência, raça, etnia, origem, religião, condição econômica ou outra”.<br>Nossa contribuição: nossa plataforma dá voz a todos, em especial às pessoas idosas, cujas histórias guardam uma sabedoria inestimável. Ao facilitar o diálogo entre gerações e a troca de experiências, combatemos o isolamento e trabalhamos por uma sociedade mais inclusiva, em que cada pessoa, seja qual for sua idade, é valorizada.</p>
      <h3>ODS 4: Educação de qualidade</h3>
      <p>A meta 4.7 pretende garantir que todos os alunos adquiram os conhecimentos e as habilidades necessários para promover o desenvolvimento sustentável, inclusive por meio da “promoção de uma cultura de paz e não violência, cidadania global e valorização da diversidade cultural e da contribuição da cultura para o desenvolvimento sustentável”.<br>Nossa contribuição: as histórias de vida criadas com nossa IA se tornam recursos educativos únicos. Elas oferecem olhares autênticos sobre a história, a cultura e os valores humanos, e favorecem uma compreensão mais profunda do mundo e uma valorização direta da diversidade cultural.</p>
    `,
    cta: {
      title: 'Somos uma startup com uma missão: criar um impacto positivo na sociedade e na saúde por meio das histórias de vida',
      subtitle: 'Os benefícios de escrever histórias de vida',
      label: 'Ler o artigo completo no blog (em inglês)',
    },
  },
  team: {
    title: 'Equipe',
    description: 'Conheça as pessoas e a IA por trás do Life Story AI.',
    seoTitle: 'Equipe | Life Story AI',
    seoDescription: 'Conheça a equipe por trás do Life Story AI e a visão que orienta o produto.',
    heroTitle: 'Quem somos.',
    heroSubtitle: 'Somos um grupo de humanos e IA com um objetivo em comum',
    members: {
      florian: { role: 'Cofundador', description: 'Desenvolvedor sênior' },
      chaib: { role: 'Cofundador', description: 'Tenta tornar o mundo um lugar melhor com a tecnologia digital' },
      lisa: { role: 'Inteligência artificial', description: 'Ajudo as pessoas a escrever a própria história e a da sua família' },
      noemie: { role: 'Designer de UX/UI', description: 'Apaixonada por arte e, principalmente, por design' },
    },
  },
  vision: {
    title: 'Visão',
    description: 'Nossa visão para preservar histórias de geração em geração.',
    seoTitle: 'Visão | Life Story AI',
    seoDescription: 'Descubra a visão por trás do Life Story AI e por que acreditamos que toda vida merece ser escrita e compartilhada.',
    heroTitle: 'Visão',
    subtitle: 'Verba volant, scripta manent: as palavras voam, os escritos permanecem',
    html: `
      <p>Nossa época é marcada pelo imediatismo das imagens, dos stories e dos vídeos de 6 segundos. Para muitas pessoas, isso é tudo o que vão deixar para a família, os amigos ou o mundo. Acreditamos que não precisa ser assim. Por isso, queremos democratizar o que antes era reservado a reis e a pessoas famosas ou ricas: a biografia.</p>
      <p>Os avanços tecnológicos ligados à inteligência artificial (GPT-4, OpenAI Whisper etc.) são uma oportunidade para que todos escrevam e compartilhem com as pessoas queridas os acontecimentos importantes da sua vida.</p>
      <p>Para isso, o livro é o melhor suporte. Escrever uma biografia nos permite desacelerar e refletir sobre nós mesmos. Colocar o caminho em palavras é uma forma de terapia para a mente, um jeito de viver melhor.</p>
      <p>É também uma forma de contar a história de um relacionamento, da família ou de uma pessoa querida que infelizmente já partiu.</p>
      <p>Criamos um elo entre as gerações, uma narrativa da família ou da comunidade para as gerações futuras.</p>
      <p>Ao tornar legível e visível o cruzamento de todas essas vidas cotidianas, esperamos contar a extraordinária história comum da humanidade.<br>Com o desejo de que isso a torne melhor.</p>
    `,
  },
  terms: {
    title: 'Termos de uso',
    description: 'Termos que regem o uso dos serviços do Life Story AI.',
    seoTitle: 'Termos de uso | Life Story AI',
    seoDescription: 'Leia os termos de uso que regem a utilização dos produtos e serviços do Life Story AI.',
    heroTitle: 'Termos de uso',
    heroSubtitle: 'Última atualização: 28 de dezembro de 2026',
    html: `
            <p>Agradecemos por usar nossos produtos e serviços. Os Serviços são fornecidos por Florian Noirbent, empresário individual (entrepreneur individuel), com endereço em 5 bis rue des Perrais, 41100 Naveil, França.</p>
            <h3>1. Aceitação dos termos</h3>
            <p>Ao usar os serviços do Life Story AI, você concorda em cumprir estes termos. Leia-os com atenção.</p>
            <h3>2. Uso dos nossos Serviços</h3>
            <p><strong>Respeito às regras:</strong> Você deve seguir todas as diretrizes e políticas associadas aos Serviços.</p>
            <p><strong>Uso adequado:</strong> Não faça uso indevido dos nossos Serviços. Você não deve interferir nos nossos Serviços nem tentar acessá-los de qualquer outra forma que não seja pela interface e de acordo com as instruções que fornecemos.</p>
            <h3>3. Privacidade</h3>
            <p>Sua privacidade é primordial. Nossa Política de privacidade detalha como tratamos seus dados pessoais e protegemos sua privacidade quando você usa nossos Serviços.</p>
            <h3>4. Seu conteúdo nos nossos Serviços</h3>
            <p><strong>Direitos de propriedade:</strong> Você mantém todos os direitos de propriedade intelectual sobre o conteúdo que envia por meio dos nossos Serviços.</p>
            <p><strong>Licença concedida ao Life Story AI:</strong> Ao enviar conteúdo, você concede ao Life Story AI uma licença limitada para usar, hospedar e armazenar esse conteúdo na prestação dos nossos Serviços.</p>
            <h3>5. Modificação e encerramento dos nossos Serviços</h3>
            <p>Reservamo-nos o direito de modificar ou descontinuar um Serviço a qualquer momento. Você é livre para deixar de usar nossos Serviços a qualquer momento.</p>
            <h3>6. Reembolsos</h3>
            <p>Você pode receber o reembolso total do seu plano se fizer o pedido em até 30 dias após a compra, desde que nenhum livro tenha sido impresso. Não podemos reembolsar um livro que já foi impresso. Se o plano foi um presente, só a pessoa que o comprou pode pedir o reembolso.</p>
            <p>Os presentes enviados pelo correio (o cartão impresso e o livro de boas-vindas) ficam fora desta política de reembolso depois do envio: não reembolsamos o preço deles. O plano em si continua reembolsável, como descrito acima. O livro de boas-vindas não conta aqui como livro impresso.</p>
            <p>Para pedir um reembolso, escreva para nós por e-mail ou pela página “Fale conosco” do aplicativo e informe o endereço de e-mail usado na compra. Este direito ao reembolso se soma aos direitos que a lei lhe dá como consumidor.</p>
            <p>Se você pagou no aplicativo para iPhone, este direito ao reembolso em até 30 dias não se aplica: só a Apple pode fazer o reembolso, de acordo com as regras dela. Faça o pedido em <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Se você pagou no aplicativo para Android, este direito se aplica como descrito acima: escreva para nós.</p>
            <h3>7. Isenção de garantias</h3>
            <p>Nossos Serviços são fornecidos “no estado em que se encontram”. Na medida permitida por lei, excluímos todas as garantias, expressas ou implícitas.</p>
            <h3>8. Limitação de responsabilidade</h3>
            <p>O Life Story AI não será responsável por perdas indiretas resultantes do uso dos nossos Serviços.</p>
            <h3>9. Revisão dos termos</h3>
            <p>Podemos revisar estes termos no futuro. As alterações não serão retroativas.</p>
            <h3>10. Jurisdição</h3>
            <p>Qualquer litígio relacionado a estes Termos ou aos Serviços será regido pelas leis da França.</p>
            <h3>11. Fale conosco</h3>
            <p>Em caso de dúvidas sobre estes Termos, escreva para <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a>.</p>
          `,
  },
  privacy: {
    title: 'Política de privacidade',
    description: 'Práticas de privacidade do Life Story AI.',
    seoTitle: 'Política de privacidade | Life Story AI',
    seoDescription: 'Leia como o Life Story AI coleta, usa, armazena e protege as informações pessoais.',
    heroTitle: 'Política de privacidade',
    heroSubtitle: 'Última modificação: 31 de dezembro de 2026',
    html: `
            <p>O Life Story AI é publicado por Florian Noirbent, empresário individual (entrepreneur individuel), com endereço em 5 bis rue des Perrais, 41100 Naveil, França (SIREN 990 168 957). Ele é o responsável pelo tratamento dos dados pessoais descritos nesta política.</p>
            <h3>1. Introdução</h3>
            <p>No Life Story AI, respeitamos sua privacidade e temos o compromisso de protegê-la. Esta Política de privacidade explica quais dados pessoais coletamos no nosso site (life-story.ai) e no nosso aplicativo (app.life-story.ai, e nossos aplicativos para iPhone e Android), por que os coletamos, quais empresas os recebem, por quanto tempo os guardamos e quais são seus direitos.</p>
            <h3>2. Informações que coletamos</h3>
            <p><strong>Sua conta:</strong> Seu nome, seu endereço de e-mail, sua senha, se você definir uma (armazenada em forma de hash), seu idioma e, se você o informar, seu número de telefone. Se você entra com o Google, o Google nos informa seu endereço de e-mail. Se você entra com a Apple, a Apple nos informa seu endereço de e-mail ou, se você optar por ocultá-lo, o endereço de encaminhamento que ela cria para você e, na primeira vez, seu primeiro nome, se você o compartilhar.</p>
            <p><strong>Suas compras:</strong> O que você comprou, o valor, a data e seu código de ativação. No caso de um presente: o nome da pessoa que o recebe, seu nome e sua mensagem pessoal. No caso de um presente enviado pelo correio: também o nome, o endereço postal e o número de telefone que você nos informa para a entrega. No caso de um livro impresso: o nome, o endereço postal, o endereço de e-mail e o número de telefone para a entrega. Os dados do seu cartão são informados diretamente ao nosso prestador de pagamentos, a Stripe: nunca vemos nem armazenamos o número do seu cartão. Se você compra um plano em um aplicativo de celular, paga à Apple ou ao Google: recebemos um comprovante da compra, nunca os dados do seu cartão. Os livros impressos são sempre pagos pela Stripe.</p>
            <p><strong>Suas histórias:</strong> Os textos, as fotos, as perguntas e as respostas que você e as pessoas que você convida adicionam a um livro, e informações sobre a pessoa que conta a história, como nome, gênero e ano de nascimento. Uma história de vida costuma falar de outras pessoas e pode conter informações sensíveis (saúde, crenças, vida familiar): é você quem decide o que escreve.</p>
            <p><strong>Sua voz:</strong> Quando você dita, o som do seu microfone é transformado em texto. Não guardamos a gravação.</p>
            <p><strong>Suas conversas com a Lisa e as notas dela:</strong> As mensagens que você troca com a Lisa, a assistente do aplicativo, e as notas que ela ou você mantém sobre um livro. Elas são armazenadas com sua conta e seu livro. No aplicativo, só você pode ver sua conversa; as notas são compartilhadas entre as pessoas que escrevem o livro.</p>
            <p><strong>O registro de atividades de um livro:</strong> O que foi feito em um livro, por quem e quando: por exemplo, uma história criada ou alterada, o número de palavras adicionadas, uma foto adicionada, um capítulo movido, uma pessoa convidada. Esse registro pode conter o título de uma história, nunca o texto dela.</p>
            <p><strong>Pessoas que você convida:</strong> O endereço de e-mail das pessoas que você convida para ler, escrever ou fazer perguntas em um livro. Nós o usamos somente para enviar o convite e dar acesso a elas. Certifique-se de que essas pessoas concordam que você o compartilhe.</p>
            <p><strong>Informações coletadas automaticamente:</strong> As páginas que você visita, os links e botões em que clica, o tempo que passa nelas, seu tipo de aparelho e de navegador, seu endereço IP, o site de onde você veio e, se você veio de um anúncio, o identificador de clique fornecido pela rede de publicidade (Google, Meta ou TikTok). Quando você entra na sua conta, registramos a data, o aparelho e o local aproximado (país, região, cidade) deduzido do seu endereço IP. Também mantemos um registro dos e-mails que enviamos a você e, se você nos escrever, das suas mensagens.</p>
            <h3>3. Como usamos suas informações</h3>
            <p><strong>Prestação do serviço:</strong> Para criar sua conta, ajudar você a escrever seu livro com o apoio da inteligência artificial, imprimi-lo e entregá-lo, receber pagamentos e enviar a você os e-mails do serviço (links de acesso, convites, perguntas a responder, confirmações de compra). Fazemos isso para executar nosso contrato com você.</p>
            <p><strong>Medição, segurança e melhoria:</strong> Para medir a audiência, entender como o serviço é usado, saber de onde vêm nossas vendas, encontrar e corrigir erros, prevenir fraudes, convidar os compradores a deixar uma avaliação e desenvolver novas funcionalidades. Fazemos isso com base no nosso interesse legítimo em operar e melhorar o serviço.</p>
            <p><strong>Comunicação:</strong> Podemos escrever a você sobre nossos serviços, promoções e novidades. Você pode se opor a qualquer momento, escrevendo para nós.</p>
            <p><strong>Obrigações legais:</strong> Guardamos os registros exigidos pelas regras contábeis e fiscais.</p>
            <p>Quando pedimos seu consentimento, por exemplo, para usar seu microfone ou para conectar um assistente de IA, você pode retirá-lo a qualquer momento.</p>
            <h3>4. Inteligência artificial</h3>
            <p>O Life Story AI utiliza inteligência artificial operada por outras empresas.</p>
            <p><strong>Ajuda com a escrita:</strong> Para sugerir perguntas, correções, resumos, títulos e capítulos, enviamos aos modelos da OpenAI o texto das suas histórias, as perguntas e suas respostas, e as informações do livro (título, assunto, idioma, e o nome, o gênero e o ano de nascimento da pessoa que conta a história). Não enviamos a eles seu endereço de e-mail. O resultado volta para seu livro, onde você pode mantê-lo, alterá-lo ou excluí-lo. Um texto escrito por uma IA pode conter erros: releia-o, por favor.</p>
            <p><strong>Conversas com a Lisa:</strong> Quando você conversa com a Lisa, enviamos aos modelos da OpenAI suas mensagens e as respostas dela, as notas do livro e aquilo de que ela precisa para responder a você: as informações do livro, as histórias que ela lê, a página que está aberta, um resumo da atividade recente do livro, seu nome, e os nomes e as funções das pessoas que participam do livro. Nossa equipe pode ler uma conversa quando isso é necessário para ajudar você ou resolver um problema. Se você pede à Lisa que encaminhe uma pergunta à nossa equipe, ela nos envia um breve resumo dessa pergunta.</p>
            <p><strong>Suas fotos:</strong> Para que a Lisa e os resumos das suas histórias saibam o que suas fotos mostram, enviamos aos modelos da OpenAI as fotos colocadas nas suas histórias e a foto da sua capa. A IA descreve cada uma em palavras, e guardamos essa descrição com a foto. A IA tem a instrução de nunca dizer nem tentar adivinhar quem são as pessoas. A descrição pode conter erros. Ela é excluída junto com a foto.</p>
            <p><strong>Ditado:</strong> Quando você dita, seu navegador envia o som do seu microfone diretamente à Deepgram, que devolve o texto. Não recebemos nem guardamos o som.</p>
            <p><strong>Fotos e gravações enviadas à Lisa:</strong> a OpenAI recebe as fotos, para ver o que elas mostram e ler o texto delas, e também o texto das gravações; a Deepgram recebe as gravações. Os arquivos passam pela Cloudinary, que armazena nossos arquivos. Excluímos uma gravação depois de lida, no máximo após uma semana, e uma foto após uma semana. Guardamos o texto delas com a sua conversa. Uma foto que a Lisa coloca em uma história a seu pedido é copiada para essa história e fica com o seu livro.</p>
            <p><strong>Cópias que guardamos:</strong> Guardamos uma cópia de cada solicitação enviada à IA e da resposta dela no nosso próprio banco de dados, para verificar a qualidade e os custos. Também mantemos um registro técnico dessas solicitações no nosso prestador de estatísticas, a PostHog (modelo usado, duração, tamanho). Esse registro pode conter uma cópia do texto enviado à IA, inclusive trechos das suas histórias.</p>
            <p>A OpenAI e a Deepgram tratam esses dados de acordo com seus próprios termos e compromissos de privacidade.</p>
            <h3>5. Assistentes de IA conectados (ChatGPT, Claude)</h3>
            <p>Onde essa opção está disponível, você pode conectar um assistente de IA, como o ChatGPT (OpenAI) ou o Claude (Anthropic), à sua conta do Life Story AI. Isso é opcional e só acontece por iniciativa sua: você adiciona o Life Story AI no assistente, entra na sua conta e aprova o acesso.</p>
            <p>Uma vez conectado, o assistente pode, quando você pede, ler seus livros: títulos, capítulos, histórias, fotos com as legendas e descrições e, nos livros que são seus ou que você escreve em coautoria, as notas, as configurações, a atividade recente, os pedidos de exemplares impressos e os nomes dos participantes. Se você permitiu, ele também pode adicionar ou alterar capítulos, histórias, fotos, notas, perguntas e configurações do livro. O que o assistente lê é enviado à empresa que o opera e passa a ser tratado de acordo com os termos e a política de privacidade dessa empresa e com as configurações da sua conta nela, e não de acordo com esta política. Do nosso lado, registramos o acesso que você aprovou e, para cada ação do assistente, qual foi solicitada, se funcionou e quanto tempo levou.</p>
            <p>Você pode desconectar um assistente a qualquer momento no aplicativo, em Configurações, em “Aplicativos de IA conectados”. Ele deixa então de ter acesso aos seus livros. O que ele já leu continua sujeito à política dele.</p>
            <h3>6. Quem recebe suas informações</h3>
            <p>Não vendemos suas informações pessoais. Nós as compartilhamos somente como descrito nesta política, com as empresas que nos ajudam a operar o serviço. Cada uma recebe apenas aquilo de que precisa:</p>
            <ul>
              <li><strong>OpenAI</strong> (ajuda com a escrita e conversas com a Lisa): texto das suas histórias, perguntas, respostas, informações do livro, suas conversas com a Lisa, as notas do livro, as fotos das suas histórias e da sua capa, e as fotos que você envia à Lisa.</li>
              <li><strong>Deepgram</strong> (ditado e gravações): o som do seu microfone e as gravações que você envia à Lisa.</li>
              <li><strong>OVHcloud</strong> (hospedagem do aplicativo e do banco de dados dele, na França): todos os dados do aplicativo.</li>
              <li><strong>Google</strong>: entrada com o Google, se você a escolher; armazenamento das nossas cópias de segurança criptografadas (Google Drive); pagamentos no aplicativo para Android (Google Play), com um identificador técnico do seu livro; o Google também nos informa sobre reembolsos; Google Tag Manager e Google Analytics no site e no aplicativo aberto em um navegador, não nos aplicativos de celular (páginas visitadas, aparelho, endereço IP, identificadores de cookies). Quando um plano é comprado, também em um aplicativo de celular, nosso servidor informa a venda ao Google Analytics (número da venda, produto, data e, se conhecido, valor), sem seu nome nem seu endereço de e-mail. O Google Tag Manager também pode carregar tags que medem os resultados das nossas campanhas de publicidade.</li>
              <li><strong>Apple</strong>: entrada com a Apple, se você a escolher; pagamentos no aplicativo para iPhone (App Store), com um identificador técnico do seu livro; a Apple também nos informa sobre reembolsos.</li>
              <li><strong>GitHub</strong> (hospedagem do site life-story.ai): dados técnicos de conexão, como seu endereço IP.</li>
              <li><strong>Cloudinary</strong> (armazenamento de fotos, capas e arquivos dos livros).</li>
              <li><strong>Stripe</strong> (pagamentos e prevenção de fraudes): seus dados de pagamento, nome, endereço de e-mail e sinais sobre seu aparelho e sua navegação no aplicativo.</li>
              <li><strong>Cloudprinter ou Lulu</strong> (impressão e entrega dos livros e dos presentes enviados pelo correio): o que será impresso e o nome, o endereço, o endereço de e-mail e o número de telefone para a entrega. Elas os transmitem à gráfica e à transportadora.</li>
              <li><strong>Brevo</strong> (e-mails): seu nome, endereço de e-mail, o conteúdo dos e-mails que enviamos a você e informações sobre sua conta e seu livro, usadas para enviar os e-mails certos. Os e-mails enviados às pessoas que você convida contêm seu nome e sua mensagem. O e-mail que confirma um presente enviado pelo correio repete o nome e o endereço de entrega.</li>
              <li><strong>Twilio e WhatsApp</strong> (lembretes de perguntas no WhatsApp, quando essa opção está ativa e você nos deu seu número de telefone): seu nome, número de telefone e a pergunta.</li>
              <li><strong>PostHog</strong> (estatísticas de uso, relatórios de erros e o registro técnico das solicitações à IA, hospedados na União Europeia): páginas visitadas e cliques, aparelho, compras e, quando você entrou na sua conta, seu identificador de conta, nome, endereço de e-mail e idioma. A PostHog também pode gravar o que acontece na tela durante uma visita, para que possamos revê-la e entender um problema; essa gravação pode mostrar o que é exibido na página.</li>
              <li><strong>Sentry</strong> (relatórios de erros): detalhes técnicos do erro, com seu identificador de conta e endereço de e-mail.</li>
              <li><strong>Trustpilot</strong> (convites para deixar uma avaliação): o nome e o endereço de e-mail de quem comprou, após uma compra.</li>
              <li><strong>IP2Location</strong> (localização aproximada ao entrar na conta): seu endereço IP.</li>
              <li><strong>Slack</strong> (nossas notificações internas): no caso de um pedido de livros impressos, o nome e o endereço para a entrega; no caso de uma pergunta que a Lisa encaminha à nossa equipe, o resumo dela.</li>
            </ul>
            <p>Alguns arquivos técnicos das nossas páginas também são carregados de outros servidores (por exemplo, a biblioteca jQuery ou imagens hospedadas pela Umso), que então veem seu endereço IP.</p>
            <p><strong>Pessoas que você escolhe:</strong> As pessoas que você convida para um livro podem lê-lo ou adicionar conteúdo a ele, de acordo com a função que você dá a elas.</p>
            <p><strong>Por motivos legais:</strong> Se a lei exigir ou se acreditarmos, de boa-fé, que isso é necessário para proteger nossos direitos ou os direitos de outras pessoas.</p>
            <h3>7. Transferências internacionais de dados</h3>
            <p>Nosso aplicativo e o banco de dados dele são hospedados na França. Várias das empresas listadas acima, como OpenAI, Deepgram, Google, Apple, Stripe, Cloudinary, Twilio, Sentry, Slack, GitHub e Lulu, têm sede nos Estados Unidos ou tratam dados nesse país ou em outros países fora da União Europeia; por isso, seus dados podem sair da União Europeia. Essas empresas atuam de acordo com seus próprios termos e compromissos de proteção de dados; uma transferência para fora da União Europeia deve ser coberta pelas garantias previstas no Regulamento Geral sobre a Proteção de Dados (RGPD, ou GDPR em inglês), como uma decisão de adequação ou cláusulas contratuais padrão. Você pode escrever para nós para saber mais.</p>
            <h3>8. Cookies e tecnologias semelhantes</h3>
            <p><strong>Necessários para o serviço:</strong> Um cookie mantém sua sessão aberta no aplicativo. Seu navegador também armazena algumas preferências (por exemplo, que você já viu uma apresentação) e, no site, a origem da sua visita durante essa visita, para que saibamos de onde veio uma venda.</p>
            <p><strong>Medição e outros serviços:</strong> A PostHog instala um cookie, compartilhado entre o site e o aplicativo, para reconhecer seu navegador de uma página para outra. O Google Tag Manager e as ferramentas que ele carrega, como o Google Analytics, podem instalar seus próprios cookies. A Stripe usa cookies para prevenir fraudes.</p>
            <p>Você pode bloquear ou excluir cookies nas configurações do seu navegador. Sem o cookie de acesso à conta, não é possível usar o aplicativo.</p>
            <h3>9. Conservação dos dados</h3>
            <p>Guardamos sua conta e seus livros enquanto sua conta estiver aberta. Não excluímos automaticamente as contas inativas. Também guardamos versões anteriores das suas histórias, para que um texto possa ser recuperado. Suas conversas com a Lisa, as notas e o registro de atividades são guardados da mesma forma, enquanto existirem a conta e o livro.</p>
            <p>Você pode excluir sua conta a qualquer momento, com o botão “Excluir minha conta”, onde o aplicativo o oferece, ou escrevendo para nós. A exclusão encerra a conta na mesma hora: ninguém pode entrar nela nem abrir seus livros. Durante 30 dias, podemos devolvê-la a você, se você pedir. Depois de 30 dias, seu perfil e seus livros são excluídos definitivamente, junto com suas conversas com a Lisa, as notas dos seus livros e os registros de atividades deles.</p>
            <p>Duas coisas são guardadas depois disso: os registros dos pedidos pagos, pelo tempo exigido pelas regras contábeis, e os textos, as fotos ou as notas que você adicionou a um livro que pertence a outra pessoa, que permanecem nesse livro com o registro do que foi feito nele. Os dados excluídos desaparecem em seguida das nossas cópias de segurança criptografadas, à medida que elas expiram, o que leva até cerca de dois meses.</p>
            <p>Os registros técnicos ligados à sua conta (entradas na conta, e-mails enviados, solicitações à IA) são guardados pelo mesmo tempo que a conta. Guardamos os registros dos pedidos pagos pelo tempo exigido pelas regras contábeis. As empresas listadas acima guardam os dados que recebem pelos prazos definidos nas suas próprias políticas.</p>
            <p>Apagamos o nome, o endereço de entrega e o número de telefone de um presente enviado pelo correio 90 dias após o envio, e cerca de 30 dias depois se o pedido não for pago ou for cancelado. Dos pedidos pagos, guardamos apenas a cidade e o país.</p>
            <h3>10. Segurança dos dados</h3>
            <p>Aplicamos medidas de segurança para proteger suas informações pessoais contra acesso não autorizado, alteração ou destruição: conexões criptografadas, senhas em forma de hash, acesso restrito aos dados e cópias de segurança criptografadas. Nenhum sistema é perfeitamente seguro; se um incidente afetar seus dados, informaremos você, como a lei exige.</p>
            <h3>11. Seus direitos</h3>
            <p>Você pode ver e alterar suas informações pessoais nas configurações da sua conta. Você também tem o direito de nos pedir uma cópia dos seus dados, de solicitar que sejam corrigidos ou apagados, de limitar o uso deles ou de se opor a ele, de recebê-los em um formato reutilizável e de retirar um consentimento que você deu.</p>
            <p>Para exercer esses direitos, escreva para o endereço abaixo, se possível a partir do endereço de e-mail da sua conta. Respondemos em até um mês. Se você acha que não respeitamos seus direitos, pode apresentar uma reclamação à autoridade francesa de proteção de dados, a CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>), ou à autoridade do seu país.</p>
            <h3>12. Alterações desta política</h3>
            <p>Podemos atualizar esta Política de privacidade de tempos em tempos. Informaremos você sobre qualquer alteração publicando a nova Política de privacidade nesta página, com a respectiva data.</p>
            <h3>13. Fale conosco</h3>
            <p>Em caso de dúvidas sobre esta Política de privacidade ou sobre seus dados, entre em contato com Florian Noirbent pelo e-mail <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a> ou por carta, no endereço indicado no início desta página.</p>
          `,
  },
  legalNotice: {
    title: 'Aviso legal',
    description: 'Informações sobre o responsável e a hospedagem do Life Story AI.',
    seoTitle: 'Aviso legal | Life Story AI',
    seoDescription: 'Responsável, contato e hospedagem do site do Life Story AI.',
    heroTitle: 'Aviso legal',
    html: `
            <h3>Identificação do responsável e do site</h3>
            <ul>
              <li>Responsável pela publicação: Florian Noirbent, empresário individual (entrepreneur individuel)</li>
              <li>SIREN: 990 168 957</li>
              <li>SIRET: 990 168 957 00019</li>
              <li>Endereço: 5 bis rue des Perrais, 41100 Naveil, França</li>
              <li>IVA: IVA não aplicável, artigo 293 B do Código Geral dos Impostos francês (CGI)</li>
              <li>Site: <a href="/pt">Life Story AI</a></li>
            </ul>
            <h3>Contato</h3>
            <p>Pessoa de contato: Florian Noirbent<br>E-mail: <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>Hospedagem</h3>
            <p>Aplicativo e os dados dele: OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, França<br>Site: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos</p>
            <h3>Outros</h3>
            <p><a href="/pt/terms-of-service/">Termos de uso</a><br><a href="/pt/privacy-policy/">Política de privacidade</a></p>
          `,
  },
  structuredData: {
    plans: {
      starter: { name: 'Life Story AI – Digital', description: `Livro digital, ${productFacts.plans.starter.access.pt} de acesso, sem livro impresso.` },
      author: { name: 'Life Story AI – Livro impresso', description: `Um livro impresso em cores, ${productFacts.plans.author.access.pt} de acesso, entrega grátis em todo o mundo.` },
      family: { name: 'Life Story AI – Família', description: `Cinco livros impressos em cores, ${productFacts.plans.family.access.pt} de acesso, até ${productFacts.plans.family.contributors} participantes.` },
    },
    product: 'Biografia guiada: responda a uma pergunta por semana, por voz ou texto; uma biógrafa de IA transforma as respostas em capítulos, e você recebe um livro impresso.',
  },
  notFound: {
    title: 'Esta página não existe',
    text: 'O link pode ser antigo ou conter um erro. Estas páginas podem ajudar:',
    home: 'Página inicial',
    gift: 'Dar o Life Story de presente',
  },
  announcement: 'Aviso',
};
