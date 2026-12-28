import type { GiftOptionsContent, Locale } from './types';
import { giftByPostPrice } from './product-facts';

// Prices in the currency of the language.
const card = (locale: Locale) => giftByPostPrice('card', locale);
const book = (locale: Locale) => giftByPostPrice('book', locale);

/**
 * The three ways to give Life Story, shown on the gift pages.
 * Their names, prices and countries are those of the purchase page of the app
 * (`GiftDelivery` and `gift_post.*` there): change both together.
 */
export const giftOptions: Record<Locale, GiftOptionsContent> = {
  en: {
    title: 'Three ways to give it',
    description: 'You choose at checkout, whatever the plan.',
    items: [
      {
        kind: 'digital',
        name: 'A digital card',
        price: 'Included',
        description: 'By email right after checkout, with their name, your message and the activation code. Print it or forward it.',
        detail: 'With every gift',
      },
      {
        kind: 'card',
        name: 'A printed card in the post',
        price: `+ ${card('en')}`,
        description: 'Your message and the code, on a folded card in an envelope, sent to the address you choose.',
        detail: 'Delivery and digital card included',
        arrival: 'Usually arrives in 1 to 2 weeks',
      },
      {
        kind: 'book',
        name: 'A welcome book in the post',
        price: `+ ${book('en')}`,
        description: 'A 60-page paperback with their name on the cover: how to begin, advice on writing a life story, and how to use Life Story.',
        detail: 'Delivery and digital card included',
        arrival: 'Usually arrives in 2 to 3 weeks',
      },
    ],
    note: 'The welcome book goes to most countries, the printed card to fewer (not to Canada, for example). The purchase page tells you before you pay.',
  },
  fr: {
    title: "Trois façons de l'offrir",
    description: "Vous choisissez au moment de l'achat, quelle que soit la formule.",
    items: [
      {
        kind: 'digital',
        name: 'Une carte numérique',
        price: 'Incluse',
        description: "Par e-mail dès le paiement, avec son nom, votre message et le code d'activation. Imprimez-la ou transférez-la.",
        detail: 'Avec chaque cadeau',
      },
      {
        kind: 'card',
        name: 'Une carte imprimée, par la poste',
        price: `+ ${card('fr')}`,
        description: "Votre message et le code, sur une carte pliée, dans une enveloppe, envoyée à l'adresse de votre choix.",
        detail: 'Livraison et carte numérique incluses',
        arrival: 'Arrive en général en 1 à 2 semaines',
      },
      {
        kind: 'book',
        name: 'Un livre de bienvenue, par la poste',
        price: `+ ${book('fr')}`,
        description: "Un livre broché de 60 pages, avec son nom sur la couverture : comment commencer, des conseils pour écrire l'histoire d'une vie, et le mode d'emploi de Life Story.",
        detail: 'Livraison et carte numérique incluses',
        arrival: 'Arrive en général en 2 à 3 semaines',
      },
    ],
    note: "Nous envoyons le livre de bienvenue dans la plupart des pays, la carte imprimée dans un peu moins (pas au Canada, par exemple). La page d'achat vous l'indique avant le paiement.",
  },
  es: {
    title: 'Tres formas de regalarlo',
    description: 'Usted elige al comprar, sea cual sea el plan.',
    items: [
      {
        kind: 'digital',
        name: 'Una tarjeta digital',
        price: 'Incluida',
        description: 'Por correo electrónico justo después del pago, con el nombre de la persona, su mensaje y el código de activación. Imprímala o reenvíela.',
        detail: 'Con cada regalo',
      },
      {
        kind: 'card',
        name: 'Una tarjeta impresa por correo postal',
        price: `+ ${card('es')}`,
        description: 'Su mensaje y el código, en una tarjeta doblada dentro de un sobre, a la dirección que usted elija.',
        detail: 'Envío y tarjeta digital incluidos',
        arrival: 'Suele llegar en 1 o 2 semanas',
      },
      {
        kind: 'book',
        name: 'Un libro de bienvenida por correo postal',
        price: `+ ${book('es')}`,
        description: 'Un libro de tapa blanda de 60 páginas, con el nombre de la persona en la portada: cómo empezar, consejos para escribir la historia de una vida y cómo usar Life Story.',
        detail: 'Envío y tarjeta digital incluidos',
        arrival: 'Suele llegar en 2 o 3 semanas',
      },
    ],
    note: 'Enviamos el libro de bienvenida a la mayoría de los países y la tarjeta impresa a algunos menos. La página de compra se lo indica antes de pagar.',
  },
  de: {
    title: 'Drei Arten, es zu verschenken',
    description: 'Sie wählen beim Kauf, ganz gleich, welches Paket Sie nehmen.',
    items: [
      {
        kind: 'digital',
        name: 'Eine digitale Karte',
        price: 'Inklusive',
        description: 'Gleich nach dem Kauf per E-Mail, mit dem Namen der beschenkten Person, Ihrer Nachricht und dem Aktivierungscode. Zum Ausdrucken oder Weiterleiten.',
        detail: 'Bei jedem Geschenk dabei',
      },
      {
        kind: 'card',
        name: 'Eine gedruckte Karte per Post',
        price: `+ ${card('de')}`,
        description: 'Ihre Nachricht und der Code auf einer Klappkarte im Umschlag, an die Adresse Ihrer Wahl.',
        detail: 'Versand und digitale Karte inklusive',
        arrival: 'Kommt meist nach 1 bis 2 Wochen an',
      },
      {
        kind: 'book',
        name: 'Ein Willkommensbuch per Post',
        price: `+ ${book('de')}`,
        description: 'Ein Taschenbuch mit 60 Seiten und dem Namen der beschenkten Person auf dem Umschlag: wie man beginnt, Tipps zum Schreiben einer Lebensgeschichte und die Anleitung zu Life Story.',
        detail: 'Versand und digitale Karte inklusive',
        arrival: 'Kommt meist nach 2 bis 3 Wochen an',
      },
    ],
    note: 'Das Willkommensbuch versenden wir in die meisten Länder, die gedruckte Karte in etwas weniger. Auf der Kaufseite sehen Sie das, bevor Sie bezahlen.',
  },
  it: {
    title: 'Tre modi per regalarlo',
    description: 'Lo sceglie al momento dell’acquisto, con qualsiasi piano.',
    items: [
      {
        kind: 'digital',
        name: 'Una carta regalo digitale',
        price: 'Inclusa',
        description: 'Via email subito dopo il pagamento, con il nome della persona, il messaggio che lei ha scritto e il codice di attivazione. La stampi o la inoltri.',
        detail: 'Con ogni regalo',
      },
      {
        kind: 'card',
        name: 'Un biglietto stampato, per posta',
        price: `+ ${card('it')}`,
        description: 'Il suo messaggio e il codice, su un biglietto piegato in una busta, all’indirizzo che preferisce.',
        detail: 'Spedizione e carta regalo digitale incluse',
        arrival: 'Arriva di solito in 1-2 settimane',
      },
      {
        kind: 'book',
        name: 'Un libro di benvenuto, per posta',
        price: `+ ${book('it')}`,
        description: 'Un libro in brossura di 60 pagine, con il nome di chi lo riceve in copertina: come iniziare, consigli per scrivere la storia di una vita e le istruzioni di Life Story.',
        detail: 'Spedizione e carta regalo digitale incluse',
        arrival: 'Arriva di solito in 2-3 settimane',
      },
    ],
    note: 'Spediamo il libro di benvenuto nella maggior parte dei paesi e il biglietto stampato in un numero minore. La pagina di acquisto lo indica prima del pagamento.',
  },
  pt: {
    title: 'Três formas de presentear',
    description: 'Você escolhe na hora da compra, em qualquer plano.',
    items: [
      {
        kind: 'digital',
        name: 'Um cartão digital',
        price: 'Incluído',
        description: 'Por e-mail logo após o pagamento, com o nome da pessoa, sua mensagem e o código de ativação. Imprima-o ou encaminhe-o.',
        detail: 'Em todos os presentes',
      },
      {
        kind: 'card',
        name: 'Um cartão impresso pelo correio',
        price: `+ ${card('pt')}`,
        description: 'Sua mensagem e o código, em um cartão dobrado dentro de um envelope, enviado para o endereço que você escolher.',
        detail: 'Frete e cartão digital incluídos',
        arrival: 'Costuma chegar em 1 a 2 semanas',
      },
      {
        kind: 'book',
        name: 'Um livro de boas-vindas pelo correio',
        price: `+ ${book('pt')}`,
        description: 'Um livro em brochura de 60 páginas, com o nome de quem recebe na capa: como começar, conselhos para escrever a história de uma vida e como usar o Life Story.',
        detail: 'Frete e cartão digital incluídos',
        arrival: 'Costuma chegar em 2 a 3 semanas',
      },
    ],
    note: 'Ainda não enviamos o cartão impresso nem o livro de boas-vindas para o Brasil. Enviamos os dois para Portugal, o livro para a maioria dos outros países e o cartão para um número menor. A página de compra informa isso antes do pagamento.',
  },
  zh: {
    title: '三种送礼方式',
    description: '购买时选择，任何套餐都适用。',
    items: [
      {
        kind: 'digital',
        name: '电子礼品卡',
        price: '已包含',
        description: '付款后马上通过邮件发给您，上面有对方的名字、您的赠言和激活码。可以打印，也可以转发。',
        detail: '每份礼物都附赠',
      },
      {
        kind: 'card',
        name: '邮寄纸质贺卡',
        price: `+ ${card('zh')}`,
        description: '折叠贺卡印有您的赠言和激活码，装入信封，寄到您指定的地址。',
        detail: '已含运费和电子礼品卡',
        arrival: '通常 1 至 2 周送达',
      },
      {
        kind: 'book',
        name: '邮寄欢迎手册',
        price: `+ ${book('zh')}`,
        description: '一本 60 页的平装小书，封面印有收礼人的名字：介绍如何开始、撰写人生故事的建议，以及 Life Story 的使用方法。',
        detail: '已含运费和电子礼品卡',
        arrival: '通常 2 至 3 周送达',
      },
    ],
    note: '欢迎手册可寄往中国大陆、香港、澳门和新加坡，纸质贺卡暂不寄往这些地区；两者都暂不寄往台湾。其他国家和地区能否寄送，付款前可在购买页面查看。',
  },
};
