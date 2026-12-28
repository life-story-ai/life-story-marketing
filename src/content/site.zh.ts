import type { LandingPageContent } from './types';
import { extraBookPrice, giftByPostPrice, planPrice, productFacts } from './product-facts';
import { footerSocials } from './site.shared';
import { registrationHref } from '../lib/app-links';

const plans = productFacts.plans;
const authorPrice = planPrice('author', 'zh');
const startHref = registrationHref({ locale: 'zh', product: 'standard' });
const giftHref = registrationHref({ locale: 'zh', product: 'standard', gift: true });

export const zhContent: LandingPageContent = {
  locale: 'zh',
  meta: {
    title: '写自传和回忆录，印成纸质书 – Life Story AI',
    description:
      'AI 传记作家陪您写下人生故事：每周用语音或文字回答一个问题，就能收到一本配有照片的纸质书。也是送给父母的好礼物。',
  },
  nav: {
    links: [
      { label: '送礼', href: '/zh/gift' },
      { label: '样书', href: '#examples' },
      { label: '功能', href: '#feature' },
      { label: '价格', href: '#new-pricing' },
    ],
    authCtas: [{ label: '登录', href: 'https://app.life-story.ai/sign_in?locale=zh' }],
    buyCta: { label: `开始写我的书 – ${authorPrice}`, href: startHref, primary: true },
  },
  hero: {
    titleHtml: "和 AI 传记作家一起写下人生故事，<span class='highlight'>印成一本捧在手里的书</span>",
    description:
      '每周回答一个问题，说出来或写下来都可以。我们的 AI 传记作家 Lisa 会把回答写成一个个章节，最后您会收到一本配有照片的纸质书。写您自己的故事，或者写父母的故事。',
    cta: { label: `开始写我的书 – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: '作为礼物送人', href: giftHref },
    info: '付款后即可开始写作 · 30 天退款保证',
    image: 'heroFamilyBook',
    alt: 'Life Story AI 制作的纪念书',
  },
  trustpilot: {
    summary: `Trustpilot 评分 ${productFacts.trustpilot.rating}（满分 5 分）`,
    reviews: `${productFacts.trustpilot.reviewCount} 条评价`,
  },
  testimonials: {
    title: '听听客户怎么说',
    description: '更多评价，请查看我们的 Trustpilot 页面。',
    items: [
      {
        rating: '5 / 5',
        quote:
          '我和父母一起试用了 Life Story，真是太棒了，用起来特别简单。如果您想轻松愉快地记录家族故事，我一定会推荐 Lisa。',
        author: '阅读 Octave 的评价',
        href: 'https://trstp.lt/0BDHfaJ6n',
      },
      {
        rating: '5 / 5',
        quote:
          '使用 Life Story 是一段愉快的经历，爷爷珍贵的回忆让我们一家人更加亲近。如果您的家庭也想用这样特别的方式留住自己的故事，我强烈推荐。',
        author: '阅读 Julia 的评价',
        href: 'https://trstp.lt/afQ_D20hB',
      },
      {
        rating: '4.5 / 5',
        quote:
          '妈妈生日时，我把 Life Story 送给了她，想为我们家在意大利和法国的岁月留下一点印记，也让我的小 Leo 将来能记得家人，记得那些有趣的小事。她非常喜欢这份礼物。',
        author: 'Laure F.',
      },
    ],
  },
  howItWorks: {
    title: '使用方法',
    steps: [
      {
        title: '自己写，或送给亲友',
        description:
          '您可以开始写自己的书，也可以把它送给别人：付款后，您会马上通过邮件收到一张可打印的礼品卡，上面有您的赠言。您也可以让我们邮寄一张贺卡或一本欢迎手册。',
      },
      {
        title: '每周回答一个问题',
        description:
          '说出来或写下来都可以，支持 100 多种语言和地区变体。Lisa 会接着追问，并把回答写成章节，您可以随时修改。',
      },
      {
        title: '把书捧在手里',
        description:
          '添加照片，选好封面。故事写好后，纸质版和家庭版套餐中包含的纸质书会免费寄往世界各地。',
      },
    ],
  },
  roles: {
    titleHtml: "<span class='highlight'>一起</span>写下这个故事",
    description:
      '邀请亲友以不同的身份参与：可以一起写，也可以问出那些一直想问的问题。',
    items: [
      {
        title: '主要作者',
        description:
          '讲述故事，并且可以邀请其他人参与。送出这份礼物的人也可以担任主要作者，再把收礼人添加为共同作者。',
        image: 'roleMainAuthor',
        alt: '主要作者插图',
      },
      {
        title: '共同作者',
        description:
          '一位或多位帮助主要作者写作的人。他们可以添加或编辑故事，权限与主要作者相同。',
        image: 'roleCoauthor',
        alt: '共同作者插图',
      },
      {
        title: '提问人',
        description:
          '他们可以向书的作者提问，作者再写一个故事来回答。例如：“您毕业后为什么搬到法国？”提问人看不到故事的内容。',
        image: 'roleInterviewer',
        alt: '提问人插图',
      },
      {
        title: '读者',
        description:
          '每写好一个故事，他们都能读到，还可以建议问题，但不能修改任何内容。如果您把 Life Story 送给别人，礼物一激活，您就会成为这本书的读者。',
        image: 'roleSubscriber',
        alt: '一家读者的插图',
      },
    ],
  },
  assistantFeatures: {
    titleHtml: "让 Lisa 来引导您，她是您的<span class='highlight'>专属传记作家</span>",
    description: 'Lisa 是我们的人工智能。她提出问题，倾听回答，帮您把书做好，说话或打字都可以。',
    items: [
      {
        icon: 'clipboard',
        title: '只需回答问题',
        description:
          '例如：“您是在哪里长大的？”“您有几个兄弟姐妹？”“您小时候的家是什么样子？”“您的父母是做什么工作的？”',
      },
      {
        icon: 'profile',
        title: '专属问题',
        description:
          'Lisa 会根据您父母之前的回答，提出贴切的问题。例如：“您是独生子女，小时候都玩些什么？”',
      },
      {
        icon: 'list',
        title: '挑选问题，或自己出题',
        description:
          '您的父母总有几个问题可以选择，想答就答，不想答就跳过。您也可以自己添加问题，数量不限。',
      },
      {
        icon: 'spark',
        title: '像和人聊天一样和她说话',
        description:
          'Lisa 了解您的书。可以问她接下来讲什么，请她再读一遍某个故事，或让她移动一个章节。她会先给您看她想怎么改，由您来决定。',
      },
      {
        icon: 'edit',
        title: '旧信和录音也用得上',
        description:
          '把手写书页的照片或一段录音发给 Lisa。她转成文字，您来核对，等您同意后，就成了书里的一个故事。',
      },
      {
        icon: 'collaboration',
        title: '陪着提问，或让父母自己来',
        description:
          '您可以坐在父母身边，帮他们操作应用；也可以演示一遍，之后让他们自己使用。',
      },
    ],
    checks: ['专属问题', '回答轻松快捷', '不需要写作功底'],
    image: 'lisa-zh',
    alt: '和 Lisa 的对话：作者问接下来讲什么，Lisa 建议了一个故事',
  },
  bookTypes: {
    title: '做一本和您的故事一样独特的书',
    description: '您可以独自完成，也可以和别人一起写。下面是一些例子：',
    items: [
      {
        title: '人生故事',
        description:
          '用自己的方式，按自己的节奏，把您的故事写成一本书。可以按时间顺序，可以按主题，也可以完全自由发挥。',
        image: 'bookLifeStory',
        alt: '人生故事书示例',
      },
      {
        title: '家族故事',
        description:
          '独自或与家人一起，把家族的故事写成一本精美的书。加入照片，每个人都可以订购自己的一本。',
        image: 'bookFamilyHistory',
        alt: '家族故事书示例',
      },
      {
        title: '宝宝诞生纪念册',
        description:
          '趁记忆还新鲜，把孩子出生时或最初几年的故事写成一本精美的书。照片数量不限。',
        image: 'bookBirthBook',
        alt: '宝宝诞生纪念册示例',
      },
      {
        title: '自由叙事',
        description:
          '写下您的爱情故事，或某位亲人的故事；也可以留住您的感悟、职业经历，以及其他重要的事。',
        image: 'bookFreeNarrative',
        alt: '自由叙事书示例',
      },
      {
        title: '旅行日记',
        description:
          '把一次难忘的旅行写成一本书。旅途中或回来后，都可以邀请亲友一起写，照片数量不限。',
        image: 'bookTravelBook',
        alt: '旅行日记书示例',
      },
      {
        title: '礼品卡',
        description:
          '把 Life Story AI 送给您爱的人，由对方决定想讲什么。这是一份送给父母、祖辈和至亲的别致礼物。',
        image: 'bookGiftCard',
        alt: 'Life Story AI 礼品卡',
      },
    ],
  },
  weeklyFlow: {
    title: '把人生故事写成书，从未如此简单',
    description: '一切交给 Lisa',
    items: [
      {
        title: 'Lisa 每周通过邮件提一个问题',
        description:
          'Lisa 每周都会通过邮件发来一个新问题，您只需要回答。如果愿意，也可以多回答几个。',
        image: 'weeklyQuestion-zh',
        alt: '每周问题示例',
      },
      {
        titleHtml: "不用打字，<span class='highlight'>说出来就行</span>",
        title: '不用打字，说出来就行',
        description:
          '您什么都不用输入。您一开口，说的话就会出现在页面上。语音输入会按照您的书所用的语言来听，有 100 多种语言和地区变体可以选择。',
        video: 'voiceDemo-zh',
        alt: '语音回答演示',
      },
      {
        title: '文字好读，还是您自己的口吻',
        description:
          'Lisa 可以按您选的风格修改或改写一个段落。她的版本会显示在您的下面，只有您同意，才会替换您原来的文字。',
        image: 'rewrite-zh',
        alt: '一段口述的原文，下面是 Lisa 建议的版本',
      },
    ],
  },
  customization: {
    titleHtml: "<span class='highlight'>设计并分享您的书</span>",
    description: '收到纸质书之前，再添上最后几笔。',
    items: [
      {
        icon: 'cover',
        title: '设计封面',
        description: '从八款封面中选一款，配上您的照片和书名，还可以在屏幕上转动这本书看一看。',
      },
      {
        icon: 'photo',
        title: '把照片放进故事里',
        description: '想放多少张都可以，就放在讲到它们的段落之间。太暗、拍歪的老照片，可以在应用里修复。',
      },
      {
        icon: 'edit',
        title: '修改、删除或添加内容',
        description: '所有文字都可以修改或删除。您也可以在书里加入自己的问题或故事。',
      },
      {
        icon: 'share',
        title: '与亲友分享您的书',
        description:
          '生成专属链接，亲友就可以直接订购自己的一本，书会送到他们家门口。您可以在自己的页面上查看订单进展。',
      },
    ],
    image: 'cover-zh',
    alt: '三本封面各不相同的纸质书',
  },
  pricing: {
    title: '留给家人最美的传承',
    description: '把回忆变成一本难忘的书。不需要任何写作经验。',
    featuredBadge: '最受欢迎',
    plans: [
      {
        name: '电子版',
        description: '先以电子版保存回忆，以后再印成书。',
        price: planPrice('starter', 'zh'),
        cta: { label: '选择电子版', href: registrationHref({ locale: 'zh', product: 'digital' }) },
      },
      {
        name: '纸质版',
        description: '把您的回忆变成一本精美的纸质书。',
        price: authorPrice,
        featured: true,
        cta: { label: '选择纸质版', href: startHref, primary: true },
      },
      {
        name: '家庭版',
        description: `全家人一起完成的大计划。邀请每个人参与，使用期 ${plans.family.access.zh}。`,
        price: planPrice('family', 'zh'),
        cta: { label: '选择家庭版', href: registrationHref({ locale: 'zh', product: 'premium' }) },
      },
    ],
    rows: [
      {
        label: '纸质书',
        tooltipApplies: [false, true, true],
        tooltip: `最多 ${productFacts.printedBookMaxColorPages} 页，彩色印刷`,
        values: [
          '❌ 不含纸质书',
          `<strong>✅ 含 ${plans.author.includedBooks} 本彩色书</strong>`,
          `<strong>📚 含 ${plans.family.includedBooks} 本彩色书</strong>`,
        ],
      },
      {
        label: '照片',
        tooltip: '彩色照片和插图',
        values: ['♾️ 照片数量不限', '♾️ 照片数量不限', '♾️ 照片数量不限'],
      },
      {
        label: '配送',
        tooltipApplies: [false, true, true],
        tooltip: '指套餐中所含纸质书的配送',
        values: ['—', '✈️ 全球免运费', '✈️ 全球免运费'],
      },
      {
        label: '参与人数',
        tooltip: '在书中写作的人数，包括您自己。提问人和读者可以邀请任意多位',
        values: [
          `单人，${plans.starter.contributors} 位作者`,
          '👥 <strong>双人（您和 1 位受邀者）</strong>',
          `<strong>👨‍👩‍👧‍👦 全家（最多 ${plans.family.contributors} 人）</strong>`,
        ],
      },
      {
        label: 'AI 传记作家',
        tooltip: '语音输入、专属问题、与 Lisa 对话、写作帮助等',
        values: ['包含', '包含，<strong>每日 AI 用量上限加倍</strong>', '包含，<strong>每日 AI 用量上限加倍</strong>'],
      },
      {
        label: '使用期',
        tooltip: '从使用激活码时开始计算，而不是购买当天',
        values: [plans.starter.access.zh, plans.author.access.zh, plans.family.access.zh],
      },
      {
        label: '加订纸质书',
        values: [
          `${extraBookPrice('starter', 'zh')} / 本`,
          `${extraBookPrice('author', 'zh')} / 本`,
          `<strong>${extraBookPrice('family', 'zh')} / 本</strong> 🔥`,
        ],
      },
      {
        label: '导出电子版',
        values: ['PDF / ePub', 'PDF / ePub', 'PDF / ePub'],
      },
    ],
  },
  guarantee: {
    title: `🏆 ${productFacts.refundDays} 天退款保证`,
    description:
      `如果您或您的父母不满意，或者礼物一直没有使用，您可以在购买后 ${productFacts.refundDays} 天内申请套餐的全额退款，前提是还没有印刷任何纸质书。`,
  },
  examples: {
    title: '样书',
    description: '这就是您最后会收到的书。',
    items: [
      { image: 'exampleGift', alt: '礼物书示例' },
      { image: 'exampleAutobiography', alt: '纸质自传示例' },
      { image: 'exampleFamilyStory', alt: '纸质家族故事书示例' },
    ],
  },
  privacy: {
    title: '我们尊重您的隐私',
    descriptionHtml: '您的数据受到保护，绝不会被出售。协助我们提供服务的公司均列于<a href="/zh/privacy-policy/">隐私政策</a>。',
  },
  finalCta: {
    title: '珍贵的故事，现在就留住',
    description: '一份别致又贴心的礼物，送给父母，送给奶奶或外婆，也送给自己。',
    cta: { label: `开始写我的书 – ${authorPrice}`, href: startHref, primary: true },
    secondaryCta: { label: '作为礼物送人', href: giftHref },
    info: `应用使用期 ${plans.author.access.zh}，含第一本纸质书。`,
  },
  faq: {
    title: '常见问题',
    items: [
      {
        id: 'what-is',
        question: 'Life Story AI 是什么？',
        answer:
          'Life Story AI 是一款应用，用人工智能帮助您撰写自传，或为父母写传记。',
      },
      {
        id: 'what-am-i-buying',
        question: '我买到的究竟是什么？',
        answer:
          `您最后得到的是一本真正的书，最多 ${productFacts.printedBookMaxColorPages} 页，印好后寄给您。您可以选择风格、设计封面，并随意修改或删除章节。如果选择电子版套餐，您购买的只是电子版。`,
      },
      {
        id: 'lisa',
        question: 'Lisa 是谁？',
        answer:
          'Lisa 是人工智能，也是您的专属传记作家。您可以用语音或文字和她聊天。她会提问，建议接下来讲什么，帮您修改文字、整理章节，而最后总是由您决定。',
      },
      {
        id: 'for-someone-else',
        question: '我可以为别人写传记吗，比如妈妈或奶奶？',
        answer: '可以。这时您就是提问人，在父母或长辈身边一起使用应用。',
      },
      {
        id: 'participants',
        question: '一本书可以有多少人参与写作？',
        answer: '这取决于您的套餐：电子版为单人，纸质版为双人，家庭版最多 10 人。所有写作的人都计入，包括所有者。提问人和读者不计入。',
      },
      {
        id: 'languages',
        question: '我可以使用哪些语言？',
        answer:
          '应用有英语、法语、西班牙语、德语、意大利语、葡萄牙语和简体中文版本。书本身可以用 100 多种语言和地区变体来写作和语音输入。',
      },
      {
        id: 'several-books',
        question: '我可以有好几本书吗？',
        answer:
          '可以。您所有的书，以及家人与您共享的书，都在同一个账户里。每本书有各自的套餐；只要参与了一本付费的书，下一本就可以优惠 30%。登录后点按“开始写新书”，就能看到优惠后的价格。',
      },
      {
        id: 'time-to-write',
        question: '写完一整本书需要多长时间？',
        answer:
          '一般来说，需要 10 到 20 小时的口述，大约相当于 3 到 6 个下午。',
      },
      {
        id: 'gift',
        question: '我可以把 Life Story 送给别人吗？',
        answer:
          `可以。付款后，您会马上通过邮件收到一张可打印的礼品卡，上面有收礼人的名字和您的赠言，还有对方开始使用时需要的激活码。您还可以加一张纸质贺卡（+ ${giftByPostPrice('card', 'zh')}）或一本欢迎手册（+ ${giftByPostPrice('book', 'zh')}），由我们邮寄，已含运费。`,
      },
      {
        id: 'gift-day',
        question: '送礼当天（比如圣诞节），收礼人会收到什么？',
        answer:
          '一张可打印的礼品卡，上面有对方的名字和您的赠言，还有对方的激活码。付款后，两者会马上发到您的邮箱，不需要等待配送：把礼品卡打印出来，或用邮件转发即可。如果您加选了纸质贺卡或欢迎手册，我们会邮寄到您指定的地址：贺卡通常 1 至 2 周送达，手册通常 2 至 3 周，较远的国家需要更长时间。对方准备好后，在 app.life-story.ai 创建账户，输入激活码，就可以开始回答 Lisa 的问题。纸质书要等故事写好之后才会印刷。',
      },
      {
        id: 'gift-follow',
        question: '我可以了解所送的书的进展吗？',
        answer:
          '可以。收礼人激活礼物后，您会收到一封邮件，里面有这本书的链接。您可以随着对方的写作阅读新的故事，也可以建议问题，但不能修改任何内容。收礼人在激活礼物之前会得知这一点，并且可以随时取消您的权限。',
      },
      {
        id: 'devices',
        question: '收礼人需要有智能手机或邮箱吗？',
        answer:
          '不需要智能手机：Life Story 可以在电脑、平板或手机的浏览器中使用，打字或说话都能回答。创建账户需要邮箱，Lisa 的每周问题也会发到邮箱。如果您的父母没有邮箱，您可以自己创建账户，作为提问人和他们一起使用。',
      },
      {
        id: 'access-start',
        question: '使用期从什么时候开始？',
        answer:
          `从使用激活码时开始，而不是购买当天。十二月购买、一月激活的礼物，使用期从一月算起：纸质版 ${plans.author.access.zh}，电子版 ${plans.starter.access.zh}，家庭版 ${plans.family.access.zh}。`,
      },
      {
        id: 'print-time',
        question: '印刷和配送需要多长时间？',
        answer:
          '从订购纸质书算起，大约需要 2 周，十二月大约需要 3 周。故事写好后，您在应用中订购，我们才会印刷。',
      },
      {
        id: 'extra-books',
        question: '我可以加订纸质书吗？',
        answer: '可以。如果您对第一本感到满意，可以按您的套餐对应的价格加订。',
      },
      {
        id: 'own-texts',
        question: '我可以写自己的文字或故事吗？',
        answer: '可以。Lisa 的引导和问题都不是必须的，您想讲什么故事都可以。',
      },
      {
        id: 'old-letters',
        question: '我已经有信件、日记或录音，可以用吗？',
        answer:
          '可以。把书页的照片（手写或打印的都行）或录音文件发给 Lisa。她会转成文字，并问您想怎么写：一个故事还是几个，保留原话还是改正错误。手写字不好认，可能会留下几处错误，所以请先读一遍文字。您同意之前，什么都不会加进书里。',
      },
      { id: 'question-limit', question: '问题的数量有限制吗？', answer: '没有。您想回答多少个问题都可以。' },
      {
        id: 'page-limit',
        question: '书的页数有限制吗？',
        answer: `有。纸质书最多 ${productFacts.printedBookMaxColorPages} 页。`,
      },
      { id: 'questions-per-week', question: '一周可以回答不止一个问题吗？', answer: '可以。每周想回答多少个问题都可以。' },
      { id: 'photo-limit', question: '照片的数量有限制吗？', answer: `没有。一个故事想放多少张照片都可以，只要整本书不超过 ${productFacts.printedBookMaxColorPages} 页。` },
      { id: 'photo-color', question: '照片会印成彩色的吗？', answer: '会。' },
      { id: 'support', question: '有客户支持吗？', answer: '有。如果遇到问题，您可以通过邮件联系我们，登录后也可以在应用的“帮助”页面联系我们。' },
      {
        id: 'refund',
        question: '退款政策是怎样的？',
        answer:
          `如果您对购买不满意，只需在购买后 ${productFacts.refundDays} 天内提交退款申请，即可获得全额退款。已经印刷的书和已经寄出的邮寄礼物无法退款。如果是礼物，只有购买者可以申请退款。`,
      },
      { id: 'format', question: '纸质书是什么尺寸？', answer: '纸质书为 A5 尺寸：14.8 × 21 厘米（5.8 × 8.3 英寸）。' },
      { id: 'delivery', question: '可以配送到哪些地方？', answer: '写好的纸质书可配送到世界各地。邮寄的礼物可寄往的国家和地区较少，购买页面会说明。' },
      {
        id: 'print-location',
        question: '书在哪里印刷？',
        answer:
          '我们与多家印刷伙伴合作，根据您的居住地，从北美、欧洲、澳大利亚或印度印刷并寄出。',
      },
      { id: 'digital', question: '我可以获得书的电子版吗？', answer: '可以。您可以随时把书导出为 PDF、ePub 或纯文本。' },
    ],
  },
  footer: {
    lines: ['© 2026 Life Story AI', '', 'florian.noirbent@gmail.com', '法国制造'],
    socialLinks: [...footerSocials],
    legalLinks: [
      {
        links: [
          { label: '礼品卡', href: giftHref },
          { label: '功能', href: '#feature' },
          { label: '价格', href: '#new-pricing' },
          { label: '隐私政策', href: '/zh/privacy-policy' },
          { label: '服务条款', href: '/zh/terms-of-service' },
          { label: '法律声明', href: '/zh/mentions-legales' },
        ],
      },
      {
        links: [
          { label: 'Trustpilot', href: productFacts.trustpilot.profileUrl },
          { label: '常见问题', href: '#faq' },
          { label: '关于我们', href: '/zh/team' },
          { label: '愿景', href: '/zh/vision' },
          { label: '博客', href: '/blog' },
        ],
      },
      {
        title: '更多内容',
        links: [
          { label: '赠送传记', href: '/zh/gift' },
          { label: '写自传', href: '/zh/autobiography' },
          { label: '妈妈的传记', href: '/zh/mother-biography' },
          { label: '奶奶外婆的传记', href: '/zh/grandmother-biography' },
          { label: '社会影响', href: '/zh/impact' },
        ],
      },
    ],
  },
};
