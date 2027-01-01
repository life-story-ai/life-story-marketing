import type { Locale, OfferChipContent } from '../content/types';

/** Wording that changes once the first deadline of an offer has passed and the offer is extended. */
interface OfferTerms {
  /** Banner, after the campaign's own opening. */
  announcement: string;
  /** Same, on phones. */
  shortAnnouncement: string;
  /** Above the prices. */
  notice: string;
}

interface OfferCopy {
  current: OfferTerms;
  extended: OfferTerms;
  /** Under the main buttons: price of the main plan before and after the discount. */
  priceNote: string;
  /** The code in the banner, with its copy button. */
  chip: OfferChipContent;
}

/**
 * Wording of a percentage offer, shared by every campaign. Placeholders:
 * {offer} (name of the offer), {percent}, {code}, {date}, {oldPrice}, {newPrice}.
 */
export const offerCopy: Record<Locale, OfferCopy> = {
  en: {
    current: {
      announcement: '{percent}% off every plan until {date}.',
      shortAnnouncement: '{percent}% off until {date}.',
      notice: '{offer}: {percent}% off every plan with code {code} until {date}, applied automatically through the buttons on this page.',
    },
    extended: {
      announcement: 'Offer extended: {percent}% off every plan until {date}.',
      shortAnnouncement: 'Offer extended: {percent}% off until {date}.',
      notice: '{offer} extended: {percent}% off every plan with code {code} until {date}, applied automatically through the buttons on this page.',
    },
    priceNote: '{oldPrice} → {newPrice} with code {code} until {date}, applied automatically',
    chip: {
      code: '{code}',
      separator: '·',
      label: '{percent}% off',
      copyLabel: 'Copy code',
      copiedLabel: 'Copied',
      copiedAnnouncement: 'Code {code} copied',
      selectedTouchHint: 'Code selected – press and hold to copy it.',
      selectedKeyboardHint: 'Code selected – press {keys} to copy it.',
    },
  },
  fr: {
    current: {
      announcement: '\u2212{percent}\u00a0% sur toutes les formules jusqu’au {date}.',
      shortAnnouncement: '\u2212{percent}\u00a0% jusqu’au {date}.',
      notice: '{offer}\u00a0: \u2212{percent}\u00a0% sur toutes les formules avec le code {code} jusqu’au {date}, appliqué automatiquement via les boutons de cette page.',
    },
    extended: {
      announcement: 'Offre prolongée\u00a0: \u2212{percent}\u00a0% sur toutes les formules jusqu’au {date}.',
      shortAnnouncement: 'Offre prolongée\u00a0: \u2212{percent}\u00a0% jusqu’au {date}.',
      notice: '{offer} prolongée\u00a0: \u2212{percent}\u00a0% sur toutes les formules avec le code {code} jusqu’au {date}, appliqué automatiquement via les boutons de cette page.',
    },
    priceNote: '{oldPrice} → {newPrice} avec le code {code} jusqu’au {date}, appliqué automatiquement',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}\u00a0%',
      copyLabel: 'Copier le code',
      copiedLabel: 'Copié',
      copiedAnnouncement: 'Code {code} copié',
      selectedTouchHint: 'Code sélectionné : appui long pour le copier.',
      selectedKeyboardHint: 'Code sélectionné : {keys} pour le copier.',
    },
  },
  es: {
    current: {
      announcement: '{percent}\u00a0% de descuento en todos los planes hasta el {date}.',
      shortAnnouncement: '\u2212{percent}\u00a0% hasta el {date}.',
      notice: '{offer}: {percent}\u00a0% de descuento en todos los planes con el código {code} hasta el {date}. Se aplica automáticamente con los botones de esta página.',
    },
    extended: {
      announcement: 'Oferta prorrogada: {percent}\u00a0% de descuento en todos los planes hasta el {date}.',
      shortAnnouncement: 'Oferta prorrogada: \u2212{percent}\u00a0% hasta el {date}.',
      notice: '{offer} prorrogada: {percent}\u00a0% de descuento en todos los planes con el código {code} hasta el {date}. Se aplica automáticamente con los botones de esta página.',
    },
    priceNote: '{oldPrice} → {newPrice} con el código {code} hasta el {date}, aplicado automáticamente',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}\u00a0%',
      copyLabel: 'Copiar código',
      copiedLabel: 'Copiado',
      copiedAnnouncement: 'Código {code} copiado',
      selectedTouchHint: 'Código seleccionado: manténgalo pulsado para copiarlo.',
      selectedKeyboardHint: 'Código seleccionado: pulse {keys} para copiarlo.',
    },
  },
  de: {
    current: {
      announcement: '{percent}\u00a0% Rabatt auf alle Pakete bis zum {date}.',
      shortAnnouncement: '{percent}\u00a0% Rabatt bis zum {date}.',
      notice: '{offer}: {percent}\u00a0% Rabatt auf alle Pakete mit dem Code {code} bis zum {date}. Über die Schaltflächen auf dieser Seite wird er automatisch eingelöst.',
    },
    extended: {
      announcement: 'Angebot verlängert: {percent}\u00a0% Rabatt auf alle Pakete bis zum {date}.',
      shortAnnouncement: 'Angebot verlängert: {percent}\u00a0% Rabatt bis zum {date}.',
      notice: '{offer} verlängert: {percent}\u00a0% Rabatt auf alle Pakete mit dem Code {code} bis zum {date}. Über die Schaltflächen auf dieser Seite wird er automatisch eingelöst.',
    },
    priceNote: '{oldPrice} → {newPrice} mit dem Code {code} bis zum {date}, automatisch eingelöst',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}\u00a0%',
      copyLabel: 'Code kopieren',
      copiedLabel: 'Kopiert',
      copiedAnnouncement: 'Code {code} kopiert',
      selectedTouchHint: 'Code ausgewählt: zum Kopieren gedrückt halten.',
      selectedKeyboardHint: 'Code ausgewählt: mit {keys} kopieren.',
    },
  },
  it: {
    current: {
      announcement: 'Sconto del {percent}% su tutti i piani fino al {date}.',
      shortAnnouncement: '\u2212{percent}% fino al {date}.',
      notice: '{offer}: sconto del {percent}% su tutti i piani con il codice {code} fino al {date}. Si applica automaticamente con i pulsanti di questa pagina.',
    },
    extended: {
      announcement: 'Offerta prorogata: sconto del {percent}% su tutti i piani fino al {date}.',
      shortAnnouncement: 'Offerta prorogata: \u2212{percent}% fino al {date}.',
      notice: '{offer} prorogata: sconto del {percent}% su tutti i piani con il codice {code} fino al {date}. Si applica automaticamente con i pulsanti di questa pagina.',
    },
    priceNote: '{oldPrice} → {newPrice} con il codice {code} fino al {date}, applicato automaticamente',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}%',
      copyLabel: 'Copia codice',
      copiedLabel: 'Copiato',
      copiedAnnouncement: 'Codice {code} copiato',
      selectedTouchHint: 'Codice selezionato: lo tenga premuto per copiarlo.',
      selectedKeyboardHint: 'Codice selezionato: prema {keys} per copiarlo.',
    },
  },
  pt: {
    current: {
      announcement: '{percent}% de desconto em todos os planos até {date}.',
      shortAnnouncement: '\u2212{percent}% até {date}.',
      notice: '{offer}: {percent}% de desconto em todos os planos com o código {code} até {date}. O código é aplicado automaticamente pelos botões desta página.',
    },
    extended: {
      announcement: 'Oferta prorrogada: {percent}% de desconto em todos os planos até {date}.',
      shortAnnouncement: 'Oferta prorrogada: \u2212{percent}% até {date}.',
      notice: '{offer} prorrogada: {percent}% de desconto em todos os planos com o código {code} até {date}. O código é aplicado automaticamente pelos botões desta página.',
    },
    priceNote: '{oldPrice} → {newPrice} com o código {code} até {date}, aplicado automaticamente',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}%',
      copyLabel: 'Copiar código',
      copiedLabel: 'Copiado',
      copiedAnnouncement: 'Código {code} copiado',
      selectedTouchHint: 'Código selecionado: toque e segure para copiar.',
      selectedKeyboardHint: 'Código selecionado: pressione {keys} para copiar.',
    },
  },
  zh: {
    current: {
      announcement: '即日起至{date}，所有套餐优惠 {percent}%。',
      shortAnnouncement: '即日起至{date}，优惠 {percent}%。',
      notice: '{offer}：即日起至{date}，使用优惠码 {code}，所有套餐优惠 {percent}%。通过本页按钮购买时自动使用。',
    },
    extended: {
      announcement: '优惠延长：即日起至{date}，所有套餐优惠 {percent}%。',
      shortAnnouncement: '优惠延长：即日起至{date}，优惠 {percent}%。',
      notice: '{offer}延长：即日起至{date}，使用优惠码 {code}，所有套餐优惠 {percent}%。通过本页按钮购买时自动使用。',
    },
    priceNote: '{oldPrice} → {newPrice}，自动使用优惠码 {code}，有效期至{date}',
    chip: {
      code: '{code}',
      separator: '·',
      label: '\u2212{percent}%',
      copyLabel: '复制优惠码',
      copiedLabel: '已复制',
      copiedAnnouncement: '优惠码 {code} 已复制',
      selectedTouchHint: '已选中优惠码，长按即可复制。',
      selectedKeyboardHint: '已选中优惠码，按 {keys} 复制。',
    },
  },
};
