import type { BlogUiContent } from './blog.ui';

export const zh: BlogUiContent = {
  indexTitle: '关于传记、自传、回忆录和人生故事的一切',
  indexDescription: '传记写作建议、实用指南和产品动态。',
  readMoreLabel: '阅读全文',
  backToBlogLabel: '返回博客',
  // Reads “由 Life Story AI 发布于 2026年12月25日”.
  publishedByLabel: '由',
  publishedOnLabel: '发布于',
  updatedOnLabel: '更新于',
  relatedTitle: '继续阅读',
  cta: {
    gift: {
      title: '把父母或祖辈的故事写成书，送给他们',
      description:
        'AI 传记作家 Lisa 每周提一个问题。他们用语音或文字回答，这些回答就会变成一本纸质书。附赠可打印的礼品卡。',
      primaryLabel: '了解这份礼物',
      primaryHref: '/zh/gift',
      secondaryLabel: '套餐和价格',
      secondaryHref: '/zh#new-pricing',
    },
    product: {
      title: '把您的一生、家人或至亲的故事写成一本书',
      description: '用语音或文字回答 Lisa 的问题。她会帮您把回答写成章节，再做成一本纸质书。',
      primaryLabel: '开始写我的书',
      primaryHref: 'https://app.life-story.ai/registrations/new?product=standard&locale=zh',
      secondaryLabel: '套餐和价格',
      secondaryHref: '/zh#new-pricing',
    },
  },
};
