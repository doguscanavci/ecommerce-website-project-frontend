import { describe, it, expect } from 'vitest';
import { formatMaskedCard, getCardLast4 } from './card';

describe('getCardLast4', () => {
  it('returns card_last4 when present', () => {
    expect(getCardLast4({ card_last4: '1234' })).toBe('1234');
  });

  it('returns an empty string when card_last4 is null', () => {
    expect(getCardLast4({ card_last4: null })).toBe('');
  });

  it('returns an empty string when card_last4 is undefined', () => {
    expect(getCardLast4({})).toBe('');
  });
});

describe('formatMaskedCard', () => {
  it('masks everything but the last four digits', () => {
    expect(formatMaskedCard({ card_last4: '0123' })).toBe('**** **** **** 0123');
  });

  it('masks all groups when the last four digits are missing', () => {
    expect(formatMaskedCard({})).toBe('**** **** **** ****');
    expect(formatMaskedCard({ card_last4: '' })).toBe('**** **** **** ****');
  });
});
