// Kart gösterimi için ortak yardımcılar.
// Backend artık tam numarayı değil yalnızca card_last4'ü döndürüyor. Geçiş döneminde eski backend
// hâlâ card_no gönderebileceği için ona da düşüyoruz (card_last4 ?? card_no'nun son 4 hanesi).

interface CardNumberSource {
  card_last4?: string | null;
  card_no?: string | null;
}

/** Kartın son 4 hanesi; hiçbiri yoksa boş metin */
export const getCardLast4 = (card: CardNumberSource): string =>
  card.card_last4 ?? (card.card_no != null ? String(card.card_no).slice(-4) : '');

/** "**** **** **** 1234" biçiminde maskeli gösterim */
export const formatMaskedCard = (card: CardNumberSource): string =>
  `**** **** **** ${getCardLast4(card) || '****'}`;
