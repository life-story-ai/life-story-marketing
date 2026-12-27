import { productFacts } from './product-facts';
import type { TranslatedPages } from './types';

const maxPages = productFacts.printedBookMaxColorPages;

export const zh: TranslatedPages = {
  chrome: {
    seeAlsoTitle: '更多内容',
    variantLinks: {
      gift: { label: '赠送传记', href: '/zh/gift' },
      autobiography: { label: '写自传', href: '/zh/autobiography' },
      motherBiography: { label: '妈妈的传记', href: '/zh/mother-biography' },
      grandmotherBiography: { label: '奶奶外婆的传记', href: '/zh/grandmother-biography' },
      childhoodBook: { label: '成长纪念册', href: '/zh/childhood-book' },
    },
    impact: { label: '社会影响', href: '/zh/impact' },
    productTruth: {
      customizationDescription: `纸质书最多 ${maxPages} 页。收到之前，再添上最后几笔。`,
      photoTitle: '想放多少照片，就在故事里放多少',
      photoDescription: '就放在讲到它们的段落之间。太暗、拍歪的老照片，可以在应用里修复。',
      printedRowLabel: '纸质书',
      printedTooltip: `最多 ${maxPages} 页，彩色印刷`,
      photoRowLabel: '照片',
      photoValue: '照片数量不限',
    },
  },
  impact: {
    title: '社会影响',
    description: '写下自己的故事，无论是自传、家族回忆录、日记、游记，还是一次诞生或相遇的故事，都有许多已被证实的益处：有益心理健康，增进人际联系，也有助于保护文化遗产。',
    seoTitle: '我们带来积极的社会影响 | Life Story AI',
    seoDescription: '了解 Life Story AI 如何通过讲述人生故事，促进心理健康、代际理解、人际联系和文化遗产保护。',
    heroTitle: '我们是一家注重社会影响的初创企业',
    introHtml: '写下自己的故事，无论是自传、家族回忆录、日记、游记，还是一次诞生或相遇的故事，都有许多已被证实的益处：有益<strong>心理健康</strong>，增进<strong>人际联系</strong>，也有助于保护<strong>文化遗产</strong>。',
    benefits: [
      {
        title: '心理健康',
        description: '多项研究表明，表达性写作（人生故事、日记等）对心理健康有切实的影响。',
        alt: '表现心理健康的插图',
      },
      {
        title: '代际理解',
        description: '书写和传承人生故事，在几代人的对话中起着关键作用，也让代际之间更加团结互助。',
        alt: '表现代际理解的插图',
      },
      {
        title: '人际联系',
        description: '与他人（家人、朋友或群体）分享个人故事，能让您与最亲近的人找到共同点，拥有共同的历史。',
        alt: '表现人际联系的插图',
      },
      {
        title: '保护文化遗产',
        description: '书写人生故事，有助于丰富集体记忆，保护非物质文化遗产。',
        alt: '表现保护文化遗产的插图',
      },
    ],
    bodyHtml: `
      <p>联合国可持续发展目标（SDG）是一份全球蓝图，旨在建设更加公正、可持续的未来。在 Life Story AI，我们很自豪：我们的核心使命与其中多项目标的具体内容直接契合，让每一个人的故事都成为对共同进步的一份贡献。</p>
      <p><strong>我们在这一全球框架中的位置</strong>：</p>
      <h3>可持续发展目标 3：良好健康与福祉</h3>
      <p>具体目标 3.4 提出：“到 2030 年，通过预防、治疗及促进身心健康，将非传染性疾病导致的过早死亡减少三分之一。”<br>我们的贡献：Life Story AI 提供表达性写作的工具，积极参与促进心理健康与福祉。记录自己的人生历程是一种公认的方法，有助于改善情绪健康、理清思绪，并减轻压力和孤独带来的影响。</p>
      <h3>可持续发展目标 11：可持续城市和社区</h3>
      <p>具体目标 11.4 说得很明确：“进一步努力保护和捍卫世界文化和自然遗产。”<br>我们的贡献：我们直接响应这一目标，提供一种现代、便捷的方式，保护人生故事所承载的非物质文化遗产。每一个记录下来的故事，都是我们集体记忆的一个侧面，为子孙后代得到妥善保存和保护。</p>
      <h3>可持续发展目标 10：减少不平等</h3>
      <p>具体目标 10.2 提出：“到 2030 年，增强所有人的权能，促进他们融入社会、经济和政治生活，而不论其年龄、性别、残疾与否、种族、族裔、出身、宗教信仰、经济地位或其他任何区别。”<br>我们的贡献：我们的平台让每个人都能发声，尤其是长者，他们的故事蕴藏着无价的智慧。我们促进代际对话和经验分享，以此对抗孤独，努力建设一个更加包容的社会，让每个人不论年龄都受到重视。</p>
      <h3>可持续发展目标 4：优质教育</h3>
      <p>具体目标 4.7 旨在确保所有进行学习的人都掌握可持续发展所需的知识和技能，具体做法包括“弘扬和平和非暴力文化、提升全球公民意识，以及肯定文化多样性和文化对可持续发展的贡献”。<br>我们的贡献：借助我们的 AI 写成的人生故事，会成为独特的教育资源。它们以真实的视角呈现历史、文化和人类价值观，让人更深入地理解世界，也更直接地欣赏文化的多样性。</p>
    `,
    cta: {
      title: '我们是一家以使命为先的初创企业，希望通过讲述故事，为社会和健康带来积极影响',
      subtitle: '书写人生故事的益处',
      label: '在博客上阅读全文（英文）',
    },
  },
  team: {
    title: '团队',
    description: '认识 Life Story AI 背后的人和 AI。',
    seoTitle: '团队 | Life Story AI',
    seoDescription: '认识 Life Story AI 背后的团队，了解推动这款产品的愿景。',
    heroTitle: '我们是谁',
    heroSubtitle: '我们是一群有着共同目标的人和 AI',
    members: {
      florian: { role: '联合创始人', description: '资深开发者' },
      chaib: { role: '联合创始人', description: '努力用数字技术让世界变得更美好' },
      lisa: { role: '人工智能', description: '我帮助人们写下自己和家人的故事' },
      noemie: { role: 'UX/UI 设计师', description: '热爱艺术，尤其热爱设计' },
    },
  },
  vision: {
    title: '愿景',
    description: '我们希望让故事代代相传。',
    seoTitle: '愿景 | Life Story AI',
    seoDescription: '了解 Life Story AI 背后的愿景，以及为什么我们相信每个人的一生都值得书写和分享。',
    heroTitle: '愿景',
    subtitle: 'Verba volant, scripta manent：言语随风而逝，文字长留世间',
    html: `
      <p>我们的时代充满了转瞬即逝的图片、快拍和 6 秒短视频。对许多人来说，这就是他们能留给家人、朋友或世界的全部。我们相信，不必如此。因此，我们希望让过去只属于国王、名人或富人的东西走进每个人的生活：传记。</p>
      <p>人工智能技术的进步（GPT-4、OpenAI Whisper 等），让每个人都有机会写下一生中的重要时刻，并与亲友分享。</p>
      <p>为此，书是最好的载体。写传记让我们放慢脚步，审视自己。把走过的路化为文字，是对心灵的一种疗愈，也是让自己活得更好的一种方式。</p>
      <p>我们也可以借此讲述一段感情、一个家庭，或一位不幸离世的亲人的故事。</p>
      <p>我们在几代人之间建立联系，为后人留下一个家庭或一个群体的故事。</p>
      <p>让这些日常生活的交汇清晰可读、清晰可见，我们希望以此讲述人类既平凡又非凡的故事。<br>也愿人类因此变得更好。</p>
    `,
  },
  terms: {
    title: '服务条款',
    description: '使用 Life Story AI 服务所适用的条款。',
    seoTitle: '服务条款 | Life Story AI',
    seoDescription: '阅读使用 Life Story AI 产品和服务所适用的服务条款。',
    heroTitle: '服务条款',
    heroSubtitle: '最后更新：2026 年 12 月 27 日',
    html: `
            <p>感谢您使用我们的产品和服务。本服务由个体经营者（entrepreneur individuel）Florian Noirbent 提供，地址：5 bis rue des Perrais, 41100 Naveil, France（法国）。</p>
            <h3>1. 接受条款</h3>
            <p>使用 Life Story AI 的服务，即表示您同意遵守本条款。请仔细阅读。</p>
            <h3>2. 使用我们的服务</h3>
            <p><strong>遵守准则：</strong>您必须遵守与本服务相关的所有准则和政策。</p>
            <p><strong>正当使用：</strong>请勿滥用我们的服务。您不得干扰我们的服务，也不得试图以我们提供的界面和说明以外的任何方式访问服务。</p>
            <h3>3. 隐私</h3>
            <p>您的隐私至关重要。我们的隐私政策详细说明了在您使用我们的服务时，我们如何处理您的个人数据并保护您的隐私。</p>
            <h3>4. 您在我们服务中的内容</h3>
            <p><strong>所有权：</strong>对于您通过我们的服务提交的内容，您保留全部知识产权。</p>
            <p><strong>授予 Life Story AI 的许可：</strong>提交内容即表示您授予 Life Story AI 一项有限许可，允许其在提供服务的过程中使用、托管和存储该内容。</p>
            <h3>5. 服务的修改和终止</h3>
            <p>我们保留随时修改或停止某项服务的权利。您可以随时停止使用我们的服务。</p>
            <h3>6. 退款</h3>
            <p>只要还没有印刷任何书，您在购买后 30 天内提出申请，即可获得套餐的全额退款。已经印刷的书无法退款。如果套餐是礼物，只有购买人可以申请退款。</p>
            <p>如需申请退款，请通过电子邮件或应用内的“联系我们”页面与我们联系，并注明购买时使用的邮箱。本保证是在法律赋予您的消费者权利之外另行提供的。</p>
            <p>如果您是在 iPhone 应用中付款的，则不适用 30 天退款保证：只有 Apple 可以按照其自身规则为您退款，请在 <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a> 申请。如果您是在 Android 应用中付款的，则适用上述退款保证，请与我们联系。</p>
            <h3>7. 免责声明</h3>
            <p>我们的服务“按现状”提供。在法律允许的范围内，我们排除一切明示或默示的保证。</p>
            <h3>8. 责任限制</h3>
            <p>对于因使用我们的服务而造成的间接损失，Life Story AI 不承担责任。</p>
            <h3>9. 条款的修订</h3>
            <p>我们将来可能会修订本条款。修改不具有追溯效力。</p>
            <h3>10. 管辖</h3>
            <p>与本条款或本服务有关的任何争议，均受法国法律管辖。</p>
            <h3>11. 联系我们</h3>
            <p>如对本条款有任何疑问，请通过 <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a> 联系我们。</p>
          `,
  },
  privacy: {
    title: '隐私政策',
    description: 'Life Story AI 的隐私保护做法。',
    seoTitle: '隐私政策 | Life Story AI',
    seoDescription: '了解 Life Story AI 如何收集、使用、存储和保护个人信息。',
    heroTitle: '隐私政策',
    heroSubtitle: '最后修改：2026 年 12 月 27 日',
    html: `
            <p>Life Story AI 由个体经营者（entrepreneur individuel）Florian Noirbent 发布，地址：5 bis rue des Perrais, 41100 Naveil, France（法国），SIREN 编号 990 168 957。他是本政策所述个人数据的控制者。</p>
            <h3>1. 引言</h3>
            <p>在 Life Story AI，我们尊重您的隐私，并致力于保护您的隐私。本隐私政策说明我们在网站（life-story.ai）和应用（app.life-story.ai）中收集哪些个人数据、为什么收集、哪些公司会收到这些数据、我们保存多久，以及您享有哪些权利。</p>
            <h3>2. 我们收集的信息</h3>
            <p><strong>您的账户：</strong>您的姓名、邮箱地址、密码（如果您设置了密码，以哈希形式存储）、语言，以及您的电话号码（如果您提供）。如果您使用 Google 登录，Google 会告诉我们您的邮箱地址。</p>
            <p><strong>您的购买：</strong>您购买的内容、金额、日期和您的激活码。如果是礼物：收礼人的姓名、您的姓名和您的个人赠言。如果礼物通过邮寄送出：还包括您为配送提供的姓名、邮寄地址和电话号码。如果是纸质书：配送所需的姓名、邮寄地址、邮箱地址和电话号码。您的银行卡信息是在我们的支付服务商 Stripe 处输入的：我们绝不会看到或存储您的卡号。</p>
            <p><strong>您的故事：</strong>您和您邀请的人添加到书中的文字、照片、问题和回答，以及讲述者的资料，例如姓名、性别和出生年份。人生故事常常会谈到其他人，也可能包含敏感信息（健康、信仰、家庭生活）：写什么由您决定。</p>
            <p><strong>您的声音：</strong>您使用语音输入时，麦克风录到的声音会被转成文字。我们不保留录音。</p>
            <p><strong>您与 Lisa 的对话和她的笔记：</strong>您与应用助手 Lisa 互发的消息，以及她或您为某本书记下的笔记。它们与您的账户和您的书一起存储。在应用中，只有您能看到您的对话；笔记则由共同写这本书的人共享。</p>
            <p><strong>书的活动记录：</strong>书中做过什么操作、由谁操作、何时操作：例如新建或修改了故事、增加了多少字、添加了照片、移动了章节、邀请了某人。这份记录可能包含故事的标题，但绝不包含故事的正文。</p>
            <p><strong>您邀请的人：</strong>您邀请来阅读、写作或提问的人的邮箱地址。我们只用它向他们发送邀请并授予访问权限。请确认这些人同意您提供他们的邮箱地址。</p>
            <p><strong>自动收集的信息：</strong>您访问的页面、点击的链接和按钮、停留的时间、设备和浏览器的类型、IP 地址、您从哪个网站而来；如果您是通过广告而来，还包括广告网络（Google、Meta 或 TikTok）提供的点击标识符。您登录时，我们会记录日期、设备，以及根据 IP 地址推断的大致位置（国家、地区、城市）。我们还会保留发送给您的邮件的记录；如果您联系我们，也会保留您的消息。</p>
            <h3>3. 我们如何使用您的信息</h3>
            <p><strong>提供服务：</strong>为您创建账户，借助人工智能帮助您写书，印刷并配送您的书，收取款项，并向您发送与服务有关的邮件（登录链接、邀请、待回答的问题、购买确认）。我们这样做是为了履行与您的合同。</p>
            <p><strong>统计、安全与改进：</strong>统计访问量，了解服务的使用情况，了解销售来源，发现并修复错误，防止欺诈，邀请购买者留下评价，以及开发新功能。我们这样做的依据，是我们在运营和改进服务方面的合法利益。</p>
            <p><strong>通信：</strong>我们可能会就我们的服务、促销和最新动态与您联系。您可以随时写信给我们表示反对。</p>
            <p><strong>法律义务：</strong>我们保存会计和税务规定要求保存的记录。</p>
            <p>当我们征求您的同意时，例如使用您的麦克风或连接 AI 助手，您可以随时撤回同意。</p>
            <h3>4. 人工智能</h3>
            <p>Life Story AI 使用由其他公司运营的人工智能。</p>
            <p><strong>写作帮助：</strong>为了建议问题、修改、摘要、标题和章节，我们会向 OpenAI 的模型发送您的故事文字、问题和您的回答，以及书的资料（书名、主题、语言，以及讲述者的姓名、性别和出生年份）。我们不会向其发送您的邮箱地址。结果会返回到您的书中，您可以保留、修改或删除。AI 写的文字可能有错误：请您再读一遍。</p>
            <p><strong>与 Lisa 的对话：</strong>您与 Lisa 交谈时，我们会向 OpenAI 的模型发送您的消息和她的回复、书的笔记，以及她回答您所需要的内容：书的资料、她阅读的故事、当前打开的页面、书的近期活动摘要、您的姓名，以及参与这本书的人的姓名和身份。在需要帮助您或解决问题时，我们的团队可以阅读对话。如果您请 Lisa 把问题转给我们的团队，她会向我们发送一份简短的摘要。</p>
            <p><strong>您的照片：</strong>为了让 Lisa 和您的故事摘要知道照片上有什么，我们会向 OpenAI 的模型发送您故事里的照片和封面照片。AI 会用文字描述每张照片，我们把这段描述与照片一起保存。AI 收到的指示是：绝不说出或猜测照片中的人是谁。描述可能有错误。删除照片时，描述也会一起删除。</p>
            <p><strong>语音输入：</strong>您使用语音输入时，您的浏览器会把麦克风录到的声音直接发送给 Deepgram，由其返回文字。我们不会收到或保留这些声音。</p>
            <p><strong>您发给 Lisa 的照片和录音：</strong>OpenAI 会收到照片，用来了解照片内容并读取其中的文字，也会收到录音的文字；Deepgram 会收到录音。这些文件会经过为我们存储文件的 Cloudinary。录音在读完后删除，最迟不超过一周；照片在一周后删除。其中的文字会与您的对话一起保存。Lisa 应您的要求放进故事里的照片会复制到该故事中，并与您的书一起保留。</p>
            <p><strong>我们保留的副本：</strong>我们会在自己的数据库中保留每次发送给 AI 的请求及其回答的副本，用来检查质量和成本。我们还会在我们的统计服务商 PostHog 处保留这些请求的技术日志（所用模型、时长、大小）。该日志可能包含发送给 AI 的文字的副本，其中包括您故事中的段落。</p>
            <p>OpenAI 和 Deepgram 按照各自的条款和隐私承诺处理这些数据。</p>
            <h3>5. 已连接的 AI 助手（ChatGPT、Claude）</h3>
            <p>在提供此选项的情况下，您可以把 ChatGPT（OpenAI）或 Claude（Anthropic）等 AI 助手连接到您的 Life Story AI 账户。此功能是可选的，只有您自己主动操作才会发生：您在助手中添加 Life Story AI，登录您的账户，并批准访问。</p>
            <p>连接后，助手可以应您的要求读取您的书（书名、章节、故事和照片的说明文字）；如果您允许，还可以添加或修改章节、故事和照片。助手读取的内容会发送给运营该助手的公司，此后按照该公司自己的条款和隐私政策以及您在该公司账户中的设置处理，而不再适用本政策。在我们这一方，我们会记录您批准的访问权限，以及助手的每次操作：调用了哪项操作、是否成功、用时多久。</p>
            <p>您可以随时在应用的“设置”中，在“已连接的 AI 应用”下断开助手。此后，它将无法再访问您的书。它已经读取的内容仍受其自身政策的约束。</p>
            <h3>6. 谁会收到您的信息</h3>
            <p>我们不出售您的个人信息。我们只按照本政策所述，与帮助我们运营服务的公司共享这些信息。每家公司只会收到其所需要的内容：</p>
            <ul>
              <li><strong>OpenAI</strong>（写作帮助和与 Lisa 的对话）：您的故事文字、问题、回答、书的资料、您与 Lisa 的对话、书的笔记、您故事里的照片和封面照片，以及您发给 Lisa 的照片。</li>
              <li><strong>Deepgram</strong>（语音输入和录音）：麦克风录到的声音，以及您发给 Lisa 的录音。</li>
              <li><strong>OVHcloud</strong>（在法国托管应用及其数据库）：应用的全部数据。</li>
              <li><strong>Google</strong>：如果您选择，使用 Google 登录；存储我们的加密备份（Google Drive）；网站和应用中的 Google Tag Manager 和 Google Analytics（访问的页面、设备、IP 地址、Cookie 标识符）。Google Tag Manager 还可能加载用于衡量我们广告活动效果的标签。</li>
              <li><strong>GitHub</strong>（托管 life-story.ai 网站）：技术性连接数据，例如您的 IP 地址。</li>
              <li><strong>Cloudinary</strong>（存储照片、封面和书的文件）。</li>
              <li><strong>Stripe</strong>（支付和防止欺诈）：您的付款信息、姓名、邮箱地址，以及有关您的设备和您在应用中浏览情况的信号。</li>
              <li><strong>Cloudprinter 或 Lulu</strong>（印刷和配送纸质书及邮寄的礼物）：待印刷的内容，以及配送所需的姓名、地址、邮箱地址和电话号码。它们会把这些信息转交给印刷厂和承运商。</li>
              <li><strong>Brevo</strong>（邮件）：您的姓名、邮箱地址、我们发送给您的邮件的内容，以及用于发送适当邮件的有关您的账户和您的书的信息。发送给您所邀请的人的邮件会包含您的姓名和您的留言。确认邮寄礼物的邮件会再次列出收件人姓名和配送地址。</li>
              <li><strong>Twilio 和 WhatsApp</strong>（通过 WhatsApp 发送问题提醒，仅在此选项已启用且您向我们提供了电话号码时）：您的姓名、电话号码和问题。</li>
              <li><strong>PostHog</strong>（使用统计、错误报告和 AI 请求的技术日志，托管在欧盟境内）：访问的页面和点击、设备、购买记录；如果您已登录，还包括您的账户标识符、姓名、邮箱地址和语言。PostHog 还可能录制一次访问在屏幕上的过程，以便我们回放并了解问题；这种录制可能会显示页面上展示的内容。</li>
              <li><strong>Sentry</strong>（错误报告）：错误的技术细节，以及您的账户标识符和邮箱地址。</li>
              <li><strong>Trustpilot</strong>（评价邀请）：购买后，购买者的姓名和邮箱地址。</li>
              <li><strong>IP2Location</strong>（登录时的大致位置）：您的 IP 地址。</li>
              <li><strong>Slack</strong>（我们的内部通知）：订购纸质书时，配送所需的姓名和地址；Lisa 把问题转给我们的团队时，该问题的摘要。</li>
            </ul>
            <p>我们页面的一些技术文件也会从其他主机加载（例如 jQuery 库，或由 Umso 托管的图片），这些主机因此会看到您的 IP 地址。</p>
            <p><strong>您选择的人：</strong>您邀请参与某本书的人，可以根据您赋予的身份阅读这本书或添加内容。</p>
            <p><strong>出于法律原因：</strong>如果法律要求，或者我们善意地认为有必要保护我们的权利或他人的权利。</p>
            <h3>7. 数据的国际传输</h3>
            <p>我们的应用及其数据库托管在法国。上述公司中有几家，例如 OpenAI、Deepgram、Google、Stripe、Cloudinary、Twilio、Sentry、Slack、GitHub 和 Lulu，总部设在美国，或在美国或欧盟以外的其他国家处理数据，因此您的数据可能会离开欧盟。这些公司按照各自的条款和数据保护承诺行事；向欧盟以外传输数据，必须具备《通用数据保护条例》（GDPR）规定的保障措施，例如充分性决定或标准合同条款。如需了解更多信息，您可以写信给我们。</p>
            <h3>8. Cookie 和类似技术</h3>
            <p><strong>服务所必需：</strong>一个 Cookie 用来让您在应用中保持登录状态。您的浏览器还会存储一些偏好（例如您已经看过某段介绍）；在网站上，还会在您访问期间存储您的访问来源，以便我们了解每笔销售来自哪里。</p>
            <p><strong>统计及其他服务：</strong>PostHog 会设置一个由网站和应用共用的 Cookie，用来在您从一个页面转到下一个页面时识别您的浏览器。Google Tag Manager 及其加载的工具（例如 Google Analytics）可能会设置自己的 Cookie。Stripe 使用 Cookie 防止欺诈。</p>
            <p>您可以在浏览器的设置中阻止或删除 Cookie。没有登录 Cookie，您将无法使用应用。</p>
            <h3>9. 数据保存期限</h3>
            <p>只要您的账户处于开通状态，我们就会保存您的账户和您的书。我们不会自动删除不活跃的账户。我们还会保留您的故事的早期版本，以便恢复文字。您与 Lisa 的对话、笔记和活动记录也以同样的方式保存，保存时间与账户和书相同。</p>
            <p>您可以随时删除您的账户：在应用提供“删除账户”按钮的地方点击该按钮，或写信给我们。删除账户后，账户会立即关闭：任何人都无法再登录该账户或打开其中的书。30 天内，我们可以应您的要求恢复账户。30 天后，您的个人资料和您的书将被永久删除，您与 Lisa 的对话、书的笔记和活动记录也会一并删除。</p>
            <p>此后仍会保留两类内容：已付款订单的记录，保存期限以会计规定的要求为准；以及您添加到他人书中的文字、照片或笔记，它们会与书中的操作记录一起留在那本书里。随后，已删除的数据会随着加密备份到期而从备份中消失，这最多需要大约两个月。</p>
            <p>与您的账户相关的技术记录（登录、已发送的邮件、AI 请求）的保存时间与账户相同。已付款订单的记录，我们会按会计规定要求的期限保存。上述公司会按照各自政策规定的期限，保存其收到的数据。</p>
            <p>对于邮寄的礼物，我们会在寄出 90 天后删除收件人姓名、配送地址和电话号码；如果订单未付款或被取消，则在大约 30 天后删除。对于已付款的订单，我们只保留城市和国家。</p>
            <h3>10. 数据安全</h3>
            <p>我们采取安全措施，防止您的个人信息遭到未经授权的访问、更改或销毁：加密连接、密码哈希处理、限制数据访问，以及加密备份。没有任何系统是绝对安全的；如果发生影响您数据的事件，我们会依照法律要求通知您。</p>
            <h3>11. 您的权利</h3>
            <p>您可以在账户的设置中查看和更改您的个人信息。您还有权要求我们提供您的数据的副本，要求更正或删除数据，限制或反对对数据的使用，以可重复使用的格式接收数据，以及撤回您所作的同意。</p>
            <p>如需行使这些权利，请写信到下面的地址，并尽可能使用您账户的邮箱。我们会在一个月内答复。如果您认为我们没有尊重您的权利，可以向法国数据保护机构，即法国国家信息与自由委员会（CNIL，<a href="https://www.cnil.fr">www.cnil.fr</a>），或您所在国家的主管机构投诉。</p>
            <h3>12. 本政策的变更</h3>
            <p>我们可能会不时更新本隐私政策。如有变更，我们会在本页面发布新的隐私政策并注明日期，以此通知您。</p>
            <h3>13. 联系我们</h3>
            <p>如对本隐私政策或您的数据有任何疑问，请通过 <a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a> 联系 Florian Noirbent，或邮寄信件至本页开头所示的地址。</p>
          `,
  },
  legalNotice: {
    title: '法律声明',
    description: 'Life Story AI 的发布者和托管信息。',
    seoTitle: '法律声明 | Life Story AI',
    seoDescription: 'Life Story AI 网站的发布者、联系方式和托管信息。',
    heroTitle: '法律声明',
    html: `
            <h3>发布者和网站信息</h3>
            <ul>
              <li>发布者：个体经营者（entrepreneur individuel）Florian Noirbent</li>
              <li>SIREN 编号：990 168 957</li>
              <li>SIRET 编号：990 168 957 00019</li>
              <li>地址：5 bis rue des Perrais, 41100 Naveil, France（法国）</li>
              <li>增值税：根据《法国税法总典》（CGI）第 293 B 条，不适用增值税</li>
              <li>网站：<a href="/zh">Life Story AI</a></li>
            </ul>
            <h3>联系方式</h3>
            <p>联系人：Florian Noirbent<br>邮箱：<a href="mailto:florian.noirbent@gmail.com">florian.noirbent@gmail.com</a></p>
            <h3>托管服务商</h3>
            <p>应用及其数据：OVH SAS (OVHcloud), 2 rue Kellermann, 59100 Roubaix, France（法国）<br>网站：GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States（美国）</p>
            <h3>其他</h3>
            <p><a href="/zh/terms-of-service/">服务条款</a><br><a href="/zh/privacy-policy/">隐私政策</a></p>
          `,
  },
  structuredData: {
    plans: {
      starter: { name: 'Life Story AI – 电子版', description: `电子书，使用期 ${productFacts.plans.starter.access.zh}，不含纸质书。` },
      author: { name: 'Life Story AI – 纸质版', description: `一本彩色纸质书，使用期 ${productFacts.plans.author.access.zh}，全球免运费。` },
      family: { name: 'Life Story AI – 家庭版', description: `五本彩色纸质书，使用期 ${productFacts.plans.family.access.zh}，最多 ${productFacts.plans.family.contributors} 人参与。` },
    },
    product: '有人引导的传记：每周用语音或文字回答一个问题，AI 传记作家把回答写成章节，最后您会收到一本纸质书。',
  },
  notFound: {
    title: '此页面不存在',
    text: '链接可能已经失效，或者输入有误。这些页面也许能帮到您：',
    home: '首页',
    gift: '把 Life Story 作为礼物送出',
  },
  announcement: '公告',
};
