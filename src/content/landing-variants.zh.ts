import type { LandingVariantKey } from './types';
import { productFacts } from './product-facts';
import { card, faqSubset, maxPages, mergeBase, variantLinks, type LandingVariantFactory } from './landing-variants.shared';

const links = variantLinks('zh');

const secondaryGift = { label: '作为礼物送人', href: links.gift };

export const zhVariants: Record<LandingVariantKey, LandingVariantFactory> = {
  gift: (base) =>
    mergeBase(base, {
      current: 'gift',
      nav: [
        { label: '样书', href: '#examples' },
        { label: '写自传', href: '/zh/autobiography' },
        { label: '送妈妈', href: '/zh/mother-biography' },
        { label: '价格', href: '#new-pricing' },
      ],
      buyCta: { label: `赠送 Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: '送父母长辈的礼物：人生故事书 – Life Story AI',
          description:
            '送父母、爷爷奶奶一本人生故事书：AI 传记作家每周问一个问题，把回答写成一本纸质书。付款后，礼品卡会马上发到您的邮箱。',
        },
        hero: {
          titleHtml: "送一本人生故事书，<span class='highlight'>让他们珍藏一生</span>",
          description:
            `为父母或祖辈送上一位专属的 AI 传记作家。他们每周用语音或文字回答一个问题，就能收到一本印有自己照片的人生故事书，最多 ${maxPages} 页。`,
          cta: { label: `赠送 Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我自己用', href: links.start },
          info: '付款后马上通过邮件收到礼品卡，也可以邮寄贺卡或欢迎手册 · 使用期从对方激活时开始',
          image: 'exampleGift',
          alt: '一家人在节日聚餐时阅读印好的 Life Story 书',
        },
        howItWorks: {
          title: '如何送出这份礼物',
          steps: [
            {
              title: '您送出礼品卡',
              description:
                '付款后，您会马上通过邮件收到可打印的礼品卡，上面有对方的名字和您的赠言，还有激活码。打印出来，或直接转发即可。您也可以让我们邮寄一张纸质贺卡或一本欢迎手册。',
            },
            {
              title: '对方讲述自己的故事',
              description:
                '对方准备好后，输入激活码，每周用语音或文字回答一个问题。从这时起，您可以了解进展，每写好一个故事就能读到。',
            },
            {
              title: '对方收到自己的书',
              description:
                `Lisa 会把回答写成章节。配上照片，选好封面，这本书（最多 ${maxPages} 页）会免费寄往世界各地。`,
            },
          ],
        },
        roles: {
          ...base.roles,
          titleHtml: "一份礼物，也可以成为<span class='highlight'>全家人的计划</span>",
          description:
            '您可以送出这份礼物，看着书一点点写成，帮忙提问，也可以让收礼人按自己的节奏慢慢写。',
          items: [
            card('送礼人', '送出礼品卡，然后关注进展：礼物激活后，每写好一个故事您都能读到，还可以建议问题。', 'bookGiftCard', 'Life Story AI 可打印礼品卡'),
            card('书的作者', '收礼人用语音或文字回答 Lisa，并决定把哪些回忆写成章节。', 'roleMainAuthor', '书的作者插图'),
            card('参与的家人', '子女、兄弟姐妹和孙辈都可以从自己的角度添加问题、故事和照片。', 'roleCoauthor', '参与的家人插图'),
          ],
        },
        bookTypes: {
          title: '送给挚爱之人的传记礼物',
          description: '选一个适合收礼人的主题。',
          items: [
            card('父母的传记', '把父母的童年、工作、家庭回忆、人生信念和最爱讲的故事，都收进一本纸质书里。', 'bookLifeStory', '父母传记书示例'),
            card('祖辈的回忆', '帮助祖辈把故事、拿手菜、难忘的地方、老照片和家族历史传给下一代。', 'bookFamilyHistory', '祖辈回忆书示例'),
            card('可打印的礼品卡', '书还没有写，今天就可以先送出礼物。收礼人准备好后再激活。', 'bookGiftCard', 'Life Story AI 礼品卡示例'),
          ],
        },
        finalCta: {
          title: '送一个值得珍藏的故事',
          description: `一份专属的传记礼物：一本纸质书，照片数量不限，最多 ${maxPages} 页。`,
          cta: { label: `赠送 Life Story – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我自己用', href: links.start },
          info: `礼物未使用，${productFacts.refundDays} 天内可退款。`,
        },
        faq: faqSubset(base, ['gift', 'gift-day', 'gift-follow', 'devices', 'access-start', 'print-time', 'what-am-i-buying', 'for-someone-else', 'refund']),
      },
    }),

  autobiography: (base) =>
    mergeBase(base, {
      current: 'autobiography',
      nav: [
        { label: '送礼', href: '/zh/gift' },
        { label: '样书', href: '#examples' },
        { label: '价格', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: '用 AI 写自传，印成书 – Life Story AI',
          description:
            `和 AI 传记作家一起写自传：用语音或文字回答问题，照片数量不限，最后收到一本最多 ${maxPages} 页的纸质书。`,
        },
        hero: {
          titleHtml: "写自传，有<span class='highlight'>专属 AI 传记作家</span>相伴",
          description:
            '不必面对空白的纸发愁，也能把回忆写成一本文字流畅的自传。Lisa 会向您提问，把您说的话转成文字，帮您整理章节，并准备好您的纸质书。',
          cta: { label: `开始写我的自传 – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: `纸质书最多 ${maxPages} 页，照片数量不限`,
          image: 'exampleAutobiography',
          alt: '用 Life Story AI 写成的纸质自传',
        },
        assistantFeatures: {
          ...base.assistantFeatures,
          titleHtml: "从第一段回忆到一本完整的书，<span class='highlight'>Lisa 一路陪着您</span>",
          description:
            '按自己的节奏回答，不合适的问题可以跳过，有了灵感就随时添加自己的章节。',
          checks: ['语音或文字回答', '问题数量不限', '照片数量不限'],
        },
        bookTypes: {
          title: '您的人生故事，由您来写',
          description: '自传可以按时间顺序写，可以按主题写，可以写感悟，也可以都写一点。',
          items: [
            card('人生故事', '讲述完整的一生：童年与家庭、工作、旅行、感情，以及一路走来的体会。', 'bookLifeStory', '人生故事书示例'),
            card('自由叙事', '写随笔、回忆、感悟、书信，或任何对您重要的故事。', 'bookFreeNarrative', '自由叙事书示例'),
            card('旅行与人生转折', '写下那些塑造了您的地方、转折点、照片和瞬间。', 'bookTravelBook', '旅行章节示例'),
          ],
        },
        finalCta: {
          title: '今天就开始写您的自传',
          description: '不需要写作经验。像平时一样说话，随意修改，故事写好后，就能收到一本纸质书。',
          cta: { label: `开始写我的书 – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: '纸质版套餐包含应用使用期、不限数量的照片和一本纸质书。',
        },
        faq: faqSubset(base, ['what-is', 'own-texts', 'time-to-write', 'question-limit', 'page-limit', 'digital']),
      },
    }),

  motherBiography: (base) =>
    mergeBase(base, {
      current: 'motherBiography',
      nav: [
        { label: '送礼', href: '/zh/gift' },
        { label: '奶奶外婆', href: '/zh/grandmother-biography' },
        { label: '价格', href: '#new-pricing' },
      ],
      buyCta: { label: `赠送 Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: '为妈妈写一本传记 – Life Story AI',
          description:
            `把妈妈的回忆写成一本纸质传记：用心提问，照片数量不限，最多 ${maxPages} 页，留住她的故事。`,
        },
        hero: {
          titleHtml: "把妈妈的故事，写成一本<span class='highlight'>精美的传记</span>",
          description:
            '有些回忆只有妈妈知道：童年、家庭、工作、爱情、家里的传统，还有那些大家都想记住的小事。Life Story AI 帮她一一讲出来。',
          cta: { label: `送给妈妈 – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我和她一起写', href: links.start },
          info: '适合作为生日、母亲节或家庭礼物',
          image: 'heroFamilyBook',
          alt: '妈妈的传记纪念书',
        },
        roles: {
          ...base.roles,
          titleHtml: "让妈妈<span class='highlight'>轻松讲出</span>自己的故事",
          description:
            '您可以亲自向她提问，邀请兄弟姐妹一起参与，也可以让 Lisa 按她的节奏用问题引导她。',
          items: [
            card('您的妈妈', '她可以用语音或文字回答。当一段回忆被唤起时，Lisa 会温和地继续追问。', 'roleMainAuthor', '妈妈作为书的作者插图'),
            card('您来提问', '坐在她身边，挑选问题，记下回答，把一家人的聊天变成书里的章节。', 'roleInterviewer', '提问人插图'),
            card('兄弟姐妹和家人', '邀请亲人补充照片、问题、遗漏的日期，以及他们与她有关的回忆。', 'roleCoauthor', '家人共同作者插图'),
          ],
        },
        bookTypes: {
          title: '一本围绕她的人生写成的传记',
          description: '把书的重点放在家人最想留住的那些章节上。',
          items: [
            card('童年与家庭', '记下她在哪里长大，家是什么感觉，哪些人影响了她。', 'bookBirthBook', '童年回忆书示例'),
            card('爱情、工作与做母亲的日子', '留住那些选择、难关、喜事和日常生活背后的故事。', 'bookLifeStory', '妈妈的传记书示例'),
            card('家族故事', '把她的回忆与照片、地方、拿手菜、传统和整个家族的故事连在一起。', 'bookFamilyHistory', '家族故事书示例'),
          ],
        },
        finalCta: {
          title: '给妈妈的回忆一个长久的家',
          description: `做一本纸质传记，照片数量不限，最多 ${maxPages} 页，家人可以一读再读。`,
          cta: { label: `送给妈妈 – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我和她一起写', href: links.start },
          info: '您可以帮她写，向她提问，也可以让 Lisa 直接引导她。',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'participants', 'time-to-write', 'page-limit', 'refund']),
      },
    }),

  grandmotherBiography: (base) =>
    mergeBase(base, {
      current: 'grandmotherBiography',
      nav: [
        { label: '送礼', href: '/zh/gift' },
        { label: '送妈妈', href: '/zh/mother-biography' },
        { label: '价格', href: '#new-pricing' },
      ],
      buyCta: { label: `赠送 Life Story – ${links.price}`, href: links.gift, primary: true },
      giftPlans: true,
      overrides: {
        meta: {
          title: '为奶奶或外婆写传记 – Life Story AI',
          description:
            `把奶奶或外婆的回忆写成一本纸质传记：AI 用心提问，照片数量不限，最多 ${maxPages} 页。`,
        },
        hero: {
          titleHtml: "把奶奶或外婆的回忆，变成<span class='highlight'>传家的珍宝</span>",
          description:
            '她的童年、家里的传统、老照片、最喜欢的地方、一生的感悟……趁这些故事还没有在日常闲谈中淡去，把它们记下来。',
          cta: { label: `送给奶奶外婆 – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我和她一起写', href: links.start },
          info: '用语音回答，不会写作也很简单',
          image: 'exampleFamilyStory',
          alt: '印好的祖母传记和家族故事书',
        },
        roles: {
          ...base.roles,
          titleHtml: "几代人一起<span class='highlight'>收集回忆</span>",
          description:
            '孙辈可以提问，父母可以补充背景，奶奶或外婆用自己的话来回答。',
          items: [
            card('奶奶或外婆', '她只要像平时聊天一样讲述回忆，Lisa 会把回答写成好读的章节。', 'roleMainAuthor', '祖母作为作者插图'),
            card('提问的孙辈', '问出您一直好奇的问题，把答案留给全家人。', 'roleInterviewer', '孙辈提问人插图'),
            card('参与的家人', '亲人可以补充照片、人名、日期、拿手菜、地方和故事，让这本书更完整。', 'roleCoauthor', '参与的家人插图'),
          ],
        },
        bookTypes: {
          title: '留住只有她才能讲的故事',
          description: '围绕回忆、家族历史，以及把几代人连在一起的点点滴滴，写成一本书。',
          items: [
            card('奶奶或外婆的传记', '讲述她的童年、成年后的岁月、家庭、工作、爱情，以及她留给后人的一切。', 'bookLifeStory', '祖母传记书示例'),
            card('家族故事', '把她的回忆与家人共同的亲友、地方、照片和传统连在一起。', 'bookFamilyHistory', '家族故事书示例'),
            card('传家的礼物', '做一本纸质纪念书，儿孙可以阅读、分享，也可以再次订购。', 'bookGiftCard', '传家礼物书示例'),
          ],
        },
        finalCta: {
          title: '趁她还能亲口讲述，留住她的故事',
          description: `一本有人引导的传记：用语音回答，照片数量不限，纸质书最多 ${maxPages} 页。`,
          cta: { label: `送给奶奶外婆 – ${links.price}`, href: links.gift, primary: true },
          secondaryCta: { label: '我和她一起写', href: links.start },
          info: '家人可以帮忙提问、添加照片和修改文字。',
        },
        faq: faqSubset(base, ['for-someone-else', 'gift', 'gift-follow', 'lisa', 'devices', 'questions-per-week', 'participants', 'delivery', 'refund']),
      },
    }),

  childhoodBook: (base) =>
    mergeBase(base, {
      current: 'childhoodBook',
      nav: [
        { label: '送礼', href: '/zh/gift' },
        { label: '家人的故事', href: '/zh/mother-biography' },
        { label: '价格', href: '#new-pricing' },
      ],
      overrides: {
        meta: {
          title: '制作孩子的成长纪念册 – Life Story AI',
          description:
            `把孩子的童年写成一本纸质成长纪念册：成长点滴、家庭故事，照片数量不限，最多 ${maxPages} 页。`,
        },
        hero: {
          titleHtml: "做一本成长纪念册，<span class='highlight'>别让童年的小事溜走</span>",
          description:
            '记下孩子的成长时刻、童言趣语、家里的小习惯、第一次旅行、上学的日子和平常的点滴。Life Story AI 帮助父母把零散的回忆变成一本纸质书。',
          cta: { label: `制作成长纪念册 – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: '照片数量不限，可以语音记录，章节随时可改',
          image: 'bookBirthBook',
          alt: '成长纪念册示例',
        },
        roles: {
          ...base.roles,
          titleHtml: "一边生活，<span class='highlight'>一边写书</span>",
          description:
            '父母可以很快记下回忆，亲人可以添加故事。在纸质书定稿之前，所有内容都可以修改。',
          items: [
            card('父母作为作者', '趁记忆还新鲜，记下成长时刻、日常回忆、写给孩子的信和照片。', 'roleMainAuthor', '父母作者插图'),
            card('另一半或亲人', '邀请信任的家人，从他们的角度添加故事、日期和照片。', 'roleCoauthor', '家人共同作者插图'),
            card('未来的读者', '做一本孩子长大后可以重温的书，里面满是童年的声音和点滴。', 'bookBirthBook', '成长纪念册插图'),
          ],
        },
        bookTypes: {
          title: '值得印成书的童年故事',
          description: '可以写婴儿时期、成长时刻、校园回忆，也可以做成一本家庭纪念册。',
          items: [
            card('宝宝诞生纪念册', '记录孕期、出生、第一次开口说话、第一次走路，以及最早的家庭回忆。', 'bookBirthBook', '宝宝诞生纪念册示例'),
            card('童年时光', '收集生日、校园时刻、旅行、童言趣语、家庭传统和最喜欢的照片。', 'bookLifeStory', '童年时光书示例'),
            card('家庭回忆册', '添加父母、祖辈、兄弟姐妹和亲戚讲述的、与孩子有关的故事。', 'bookFamilyHistory', '家庭回忆册示例'),
          ],
        },
        finalCta: {
          title: '开始制作孩子的成长纪念册',
          description: `把成长时刻、照片和家庭故事变成一本纸质成长纪念册，最多 ${maxPages} 页。`,
          cta: { label: `开始制作 – ${links.price}`, href: links.start, primary: true },
          secondaryCta: secondaryGift,
          info: '付印之前，您可以一直修改。',
        },
        faq: faqSubset(base, ['own-texts', 'participants', 'question-limit', 'page-limit', 'photo-limit', 'extra-books']),
      },
    }),
};
