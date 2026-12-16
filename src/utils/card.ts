// Kart gösterimi için ortak yardımcılar.
// Backend tam numarayı döndürmüyor, yalnızca card_last4.

interface CardNumberSource {
  card_last4?: string | null;
}

/** Kartın son 4 hanesi; yoksa boş metin */
export const getCardLast4 = (card: CardNumberSource): string => card.card_last4 ?? '';

/** "**** **** **** 1234" biçiminde maskeli gösterim */
export const formatMaskedCard = (card: CardNumberSource): string =>
  `**** **** **** ${getCardLast4(card) || '****'}`;
