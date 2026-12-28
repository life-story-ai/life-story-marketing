import type { LandingVariantKey } from './types';
import { productFacts } from './product-facts';
import { card, faqSubset, maxPages, mergeBase, variantLinks, type LandingVariantFactory } from './landing-variants.shared';

const links = variantLinks('pt');

const secondaryGift = { label: 'Dar de presente', href: links.gift };

export const ptVariants: Record<LandingVariantKey, LandingVariantFactory> = {
  gift: (base) =>
    mergeBase(base, {
      current: 'gift',
      nav: [
        { label: 'Exemplos', href: '#examples' },
        { label: 'Autobiografia', href: '/pt/autobiografia' },
        { label: 'Para a mãe', href: '/pt/biografia-mae' },
        { label: 'Preços', href: '#new-pricing' },
      ],
      buyCta: { label: `Dar de presente – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Presente para pais e avós: um livro de história de vida',
          description:
            'Dê um livro de história de vida: uma biógrafa de IA faz uma pergunta por semana e cria um livro impresso com as respostas. Cartão-presente por e-mail.',
        },
        hero: {
          titleHtml: "Um livro de história de vida, o presente que eles vão <span class='highlight'>guardar para sempre</span>",
          description:
            `Dê aos seus pais ou avós uma biógrafa de IA só para eles. Eles respondem a uma pergunta por semana, por voz ou texto, e recebem o livro impresso da sua história de vida, com fotos e até ${maxPages} páginas.`,
          cta: { label: `Dar de presente – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'É para mim', href: links.start },
          info: 'Cartão-presente para imprimir, por e-mail, logo após o pagamento · O acesso começa na ativação',
          image: 'exampleGift',
          alt: 'Família lendo seus livros Life Story impressos em um jantar de festa',
        },
        howItWorks: {
          title: 'Como funciona o presente',
          steps: [
            {
              title: 'Você dá o cartão-presente',
              description:
                'Logo após o pagamento, um cartão-presente para imprimir, com o nome da pessoa e sua mensagem, chega por e-mail com o código de ativação. Imprima-o ou encaminhe-o. Fora do Brasil, também podemos enviar um cartão impresso ou um livro de boas-vindas pelo correio.',
            },
            {
              title: 'A pessoa conta sua história',
              description:
                'Quando quiser, ela ativa o código e responde a uma pergunta por semana, por voz ou texto. A partir daí, você pode acompanhar o progresso e ler cada história à medida que é escrita.',
            },
            {
              title: 'Ela recebe seu livro',
              description:
                `A Lisa transforma as respostas em capítulos. Com fotos e a capa que a pessoa escolher, o livro (até ${maxPages} páginas) é entregue sem custo em todo o mundo.`,
            },
          ],
        },
        roles: {
          ...base.roles,
          titleHtml: "Um presente que pode virar um <span class='highlight'>projeto de família</span>",
          description:
            'Você pode dar a experiência, acompanhar o livro enquanto ele cresce, ajudar a fazer perguntas ou deixar que a pessoa escreva no próprio ritmo.',
          items: [
            card('Quem dá o presente', 'Dê o cartão-presente e acompanhe tudo: depois da ativação, você pode ler as histórias à medida que são escritas e sugerir perguntas.', 'bookGiftCard', 'Cartão-presente Life Story AI para imprimir'),
            card('Quem escreve o livro', 'A pessoa responde à Lisa por voz ou texto e escolhe quais memórias vão se tornar capítulos.', 'roleMainAuthor', 'Ilustração do autor do livro'),
            card('Familiares que colaboram', 'Filhos, irmãos e netos podem adicionar perguntas, histórias e fotos do seu próprio ponto de vista.', 'roleCoauthor', 'Ilustração dos familiares que colaboram'),
          ],
        },
        bookTypes: {
          title: 'Biografias para presentear quem você ama',
          description: 'Escolha o tipo de história que combina com quem vai receber o presente.',
          items: [
            card('Biografia da mãe ou do pai', 'Reúna em um só livro impresso a infância, a carreira, as memórias de família, os valores e as histórias preferidas da sua mãe ou do seu pai.', 'bookLifeStory', 'Exemplo de livro com a biografia da mãe ou do pai'),
            card('Memórias dos avós', 'Ajude seus avós a transmitir histórias, receitas, lugares, fotos e a história da família à próxima geração.', 'bookFamilyHistory', 'Exemplo de livro de memórias dos avós'),
            card('Cartão-presente para imprimir', 'Dê o presente hoje, antes mesmo de o livro ser escrito. A pessoa o ativa quando quiser.', 'bookGiftCard', 'Exemplo de cartão-presente Life Story AI'),
          ],
        },
        finalCta: {
          title: 'Dê uma história que merece ser guardada',
          description: `Uma biografia de presente, com livro impresso, fotos ilimitadas e até ${maxPages} páginas.`,
          cta: { label: `Dar de presente – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'É para mim', href: links.start },
          info: `Garantia de reembolso de ${productFacts.refundDays} dias se o presente não for usado.`,
        },
        faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
      },
    }),

  autobiography: (base) =>
    mergeBase(base, {
      current: 'autobiography',
      nav: [
        { label: 'Presentear', href: '/pt/presentear-biografia' },
        { label: 'Exemplos', href: '#examples' },
        { label: 'Preços', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Como escrever sua autobiografia com IA – Life Story AI',
          description:
            `Escreva sua autobiografia com uma biógrafa de IA. Responda por voz ou texto, adicione fotos sem limite e receba um livro impresso de até ${maxPages} páginas.`,
        },
        hero: {
          titleHtml: "Escreva sua autobiografia com uma <span class='highlight'>biógrafa de IA só para você</span>",
          description:
            'Transforme suas memórias em uma autobiografia bem escrita, sem o medo da página em branco. A Lisa faz perguntas, transcreve sua voz, ajuda a organizar os capítulos e prepara seu livro impresso.',
          cta: { label: `Começar minha autobiografia – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: `Até ${maxPages} páginas impressas e fotos ilimitadas`,
          image: 'exampleAutobiography',
          alt: 'Autobiografia impressa criada com o Life Story AI',
        },
        assistantFeatures: {
          ...base.assistantFeatures,
          titleHtml: "Da primeira memória ao livro pronto, <span class='highlight'>a Lisa acompanha você</span>",
          description:
            'Responda no seu ritmo, pule as perguntas que não combinam com você e adicione seus próprios capítulos sempre que a inspiração vier.',
          checks: ['Respostas por voz ou texto', 'Perguntas ilimitadas', 'Fotos ilimitadas'],
        },
        bookTypes: {
          title: 'Conte sua história de vida do seu jeito',
          description: 'Sua autobiografia pode ser cronológica, temática, reflexiva ou uma mistura de tudo isso.',
          items: [
            card('História de vida', 'Conte sua vida inteira, da infância e das raízes da família ao trabalho, às viagens, aos relacionamentos e às lições aprendidas.', 'bookLifeStory', 'Exemplo de livro de história de vida'),
            card('Narrativa livre', 'Escreva ensaios, memórias, reflexões, cartas ou qualquer história que seja importante para você.', 'bookFreeNarrative', 'Exemplo de livro de narrativa livre'),
            card('Viagens e momentos marcantes', 'Adicione capítulos sobre lugares, grandes mudanças, fotos e momentos que fizeram de você quem você é.', 'bookTravelBook', 'Exemplo de livro com capítulo de viagem'),
          ],
        },
        finalCta: {
          title: 'Comece a escrever sua autobiografia hoje',
          description: 'Não é preciso ter experiência com a escrita. Fale naturalmente, edite como quiser e receba um livro impresso quando sua história estiver pronta.',
          cta: { label: `Começar meu livro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Inclui acesso ao aplicativo, fotos ilimitadas e um exemplar impresso no plano Livro impresso.',
        },
        faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
      },
    }),

  motherBiography: (base) =>
    mergeBase(base, {
      current: 'motherBiography',
      nav: [
        { label: 'Presentear', href: '/pt/presentear-biografia' },
        { label: 'Avó', href: '/pt/biografia-avo' },
        { label: 'Preços', href: '#new-pricing' },
      ],
      buyCta: { label: `Dar de presente – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Escrever a biografia da sua mãe – Life Story AI',
          description:
            `Reúna as memórias da sua mãe em um livro impresso. Faça as perguntas certas, adicione fotos sem limite e preserve até ${maxPages} páginas da história dela.`,
        },
        hero: {
          titleHtml: "Preserve a história da sua mãe em um <span class='highlight'>belo livro de biografia</span>",
          description:
            'O Life Story AI ajuda sua mãe a contar as memórias que só ela conhece: a infância, a família, o trabalho, o amor, as tradições e os pequenos detalhes que todos querem lembrar.',
          cta: { label: `Presentear minha mãe – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Vou escrever com ela', href: links.start },
          info: 'Um presente perfeito para o aniversário, o Dia das Mães ou a família',
          image: 'heroFamilyBook',
          alt: 'Livro de memórias com a biografia da mãe',
        },
        roles: {
          ...base.roles,
          titleHtml: "Uma biografia que sua mãe vai <span class='highlight'>contar com facilidade</span>",
          description:
            'Você pode entrevistá-la, convidar seus irmãos a colaborar ou deixar que a Lisa a guie com perguntas, no ritmo dela.',
          items: [
            card('Sua mãe', 'Ela pode responder por voz ou texto, e a Lisa faz outras perguntas, com delicadeza, quando uma memória surge.', 'roleMainAuthor', 'Ilustração da mãe como autora do livro'),
            card('Você faz a entrevista', 'Sente-se ao lado dela, escolha as perguntas, grave as respostas e ajude a transformar conversas de família em capítulos.', 'roleInterviewer', 'Ilustração da entrevista'),
            card('Irmãos e familiares', 'Convide familiares a adicionar fotos, perguntas, datas que faltam e suas próprias memórias em torno da história dela.', 'roleCoauthor', 'Ilustração dos familiares coautores'),
          ],
        },
        bookTypes: {
          title: 'Uma biografia construída em torno da vida dela',
          description: 'Dedique o livro aos capítulos que sua família mais quer guardar.',
          items: [
            card('Infância e raízes da família', 'Registre onde ela cresceu, como era a vida em casa e as pessoas que a marcaram.', 'bookBirthBook', 'Exemplo de livro de memórias de infância'),
            card('Amor, trabalho e maternidade', 'Preserve as histórias por trás das escolhas, dos desafios, das comemorações e do dia a dia da família.', 'bookLifeStory', 'Exemplo de livro com a biografia da mãe'),
            card('História da família', 'Ligue as memórias dela a fotos, lugares, receitas, tradições e à história de toda a família.', 'bookFamilyHistory', 'Exemplo de livro de história da família'),
          ],
        },
        finalCta: {
          title: 'Dê às memórias da sua mãe um lugar para sempre',
          description: `Crie uma biografia impressa com fotos ilimitadas e até ${maxPages} páginas de histórias que sua família poderá reler sempre que quiser.`,
          cta: { label: `Presentear minha mãe – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Vou escrever com ela', href: links.start },
          info: 'Você pode ajudá-la a escrever, entrevistá-la ou deixar que a Lisa a guie diretamente.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit', 'refund']),
      },
    }),

  grandmotherBiography: (base) =>
    mergeBase(base, {
      current: 'grandmotherBiography',
      nav: [
        { label: 'Presentear', href: '/pt/presentear-biografia' },
        { label: 'Para a mãe', href: '/pt/biografia-mae' },
        { label: 'Preços', href: '#new-pricing' },
      ],
      buyCta: { label: `Dar de presente – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: 'Escrever a biografia da sua avó – Life Story AI',
          description:
            `Preserve as memórias da sua avó em um livro de biografia impresso, com fotos ilimitadas, boas perguntas feitas pela IA e até ${maxPages} páginas.`,
        },
        hero: {
          titleHtml: "Transforme as memórias da sua avó em um <span class='highlight'>tesouro de família</span>",
          description:
            'Registre as histórias da infância dela, as tradições da família, as fotos antigas, os lugares preferidos e as lições de vida antes que desapareçam das conversas do dia a dia.',
          cta: { label: `Presentear minha avó – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Vou escrever com ela', href: links.start },
          info: 'Responder por voz é simples, mesmo para quem não gosta de escrever',
          image: 'exampleFamilyStory',
          alt: 'Livro impresso com a biografia da avó e a história da família',
        },
        roles: {
          ...base.roles,
          titleHtml: "Reúna memórias de <span class='highlight'>várias gerações</span>",
          description:
            'Os netos podem fazer perguntas, os pais podem dar contexto e sua avó pode responder com as próprias palavras.',
          items: [
            card('Avó', 'Ela conta suas memórias falando naturalmente, enquanto a Lisa transforma as respostas em capítulos agradáveis de ler.', 'roleMainAuthor', 'Ilustração da avó como autora'),
            card('Netos que entrevistam', 'Faça as perguntas que você sempre quis fazer e guarde as respostas para a família.', 'roleInterviewer', 'Ilustração dos netos que entrevistam'),
            card('Familiares que colaboram', 'Os familiares podem adicionar fotos, nomes, datas, receitas, lugares e histórias que completam o livro.', 'roleCoauthor', 'Ilustração dos familiares que colaboram'),
          ],
        },
        bookTypes: {
          title: 'Preserve as histórias que só ela sabe contar',
          description: 'Crie um livro em torno das memórias, da história da família e dos detalhes que unem as gerações.',
          items: [
            card('Biografia da avó', 'Conte a história da infância, da vida adulta, da família, do trabalho, do amor e do legado dela.', 'bookLifeStory', 'Exemplo de livro com a biografia da avó'),
            card('História da família', 'Ligue as memórias dela às pessoas, aos lugares, às fotos e às tradições que sua família compartilha.', 'bookFamilyHistory', 'Exemplo de livro de história da família'),
            card('Uma herança de presente', 'Crie uma lembrança impressa que filhos e netos poderão ler, compartilhar e pedir de novo.', 'bookGiftCard', 'Exemplo de livro para presentear e guardar'),
          ],
        },
        finalCta: {
          title: 'Preserve a história da sua avó enquanto ela pode contá-la',
          description: `Um livro de biografia guiado, com respostas por voz, fotos ilimitadas e até ${maxPages} páginas impressas.`,
          cta: { label: `Presentear minha avó – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: 'Vou escrever com ela', href: links.start },
          info: 'Os familiares podem ajudar com as perguntas, as fotos e a edição.',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery', 'refund']),
      },
    }),

  childhoodBook: (base) =>
    mergeBase(base, {
      current: 'childhoodBook',
      nav: [
        { label: 'Presentear', href: '/pt/presentear-biografia' },
        { label: 'Histórias de família', href: '/pt/biografia-mae' },
        { label: 'Preços', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: 'Criar um livro de memórias da infância – Life Story AI',
          description:
            `Registre os primeiros anos do seu filho ou da sua filha em um livro impresso: grandes momentos, histórias de família, fotos ilimitadas e até ${maxPages} páginas.`,
        },
        hero: {
          titleHtml: "Crie um livro de memórias da infância antes que os <span class='highlight'>pequenos detalhes se percam</span>",
          description:
            'Registre as grandes etapas, as frases engraçadas, os rituais da família, as primeiras viagens, os anos de escola e os momentos do dia a dia. O Life Story AI ajuda os pais a transformar memórias dispersas em um livro impresso.',
          cta: { label: `Criar o livro da infância – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Fotos ilimitadas, notas de voz e capítulos editáveis',
          image: 'bookBirthBook',
          alt: 'Exemplo de livro de memórias da infância',
        },
        roles: {
          ...base.roles,
          titleHtml: "Construa o livro <span class='highlight'>enquanto a vida acontece</span>",
          description:
            'Os pais podem adicionar memórias rapidamente, os familiares podem contribuir com histórias, e tudo pode ser editado até o livro impresso estar pronto.',
          items: [
            card('A mãe ou o pai que escreve', 'Registre grandes etapas, memórias do dia a dia, cartas e fotos enquanto ainda estão frescas.', 'roleMainAuthor', 'Ilustração da mãe ou do pai que escreve'),
            card('O outro responsável ou familiares', 'Convide familiares de confiança a adicionar histórias, datas e fotos do seu próprio ponto de vista.', 'roleCoauthor', 'Ilustração dos familiares coautores'),
            card('Quem vai ler no futuro', 'Crie um livro que seu filho ou sua filha poderá redescobrir mais tarde, cheio das vozes e dos detalhes dos primeiros anos.', 'bookBirthBook', 'Ilustração do livro da infância'),
          ],
        },
        bookTypes: {
          title: 'Histórias da infância que merecem ser impressas',
          description: 'Use este formato para os primeiros meses, as grandes etapas da infância, as memórias da escola ou uma lembrança de família.',
          items: [
            card('Livro do nascimento e do bebê', 'Registre a gravidez, o nascimento, as primeiras palavras, os primeiros passos e as primeiras memórias em família.', 'bookBirthBook', 'Exemplo de livro do nascimento e do bebê'),
            card('Anos da infância', 'Reúna aniversários, momentos da escola, viagens, frases engraçadas, tradições e fotos preferidas.', 'bookLifeStory', 'Exemplo de livro sobre os anos da infância'),
            card('Livro de memórias da família', 'Adicione histórias dos pais, avós, irmãos e outros familiares em torno da criança.', 'bookFamilyHistory', 'Exemplo de livro de memórias da família'),
          ],
        },
        finalCta: {
          title: 'Comece o livro de memórias do seu filho ou da sua filha',
          description: `Transforme grandes momentos, fotos e histórias de família em um livro da infância impresso, com até ${maxPages} páginas.`,
          cta: { label: `Começar o livro – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: 'Continue editando até o momento de imprimir.',
        },
        faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
      },
    }),
};
