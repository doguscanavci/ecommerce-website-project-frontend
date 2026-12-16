import { describe, it, expect, beforeEach } from 'vitest';
import { loadCart, saveCart } from './cartStorage';
import type { CartItem } from '../types/store';

const item: CartItem = {
  count: 2,
  checked: true,
  product: {
    id: 1,
    name: 'Product 1',
    description: null,
    price: 10,
    stock: 5,
    rating: 4,
    sell_count: 0,
    category_id: 1,
    store_id: null,
    images: [],
  },
};

describe('cartStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('round-trips a cart through saveCart and loadCart', () => {
    saveCart([item]);

    expect(JSON.parse(localStorage.getItem('cart') ?? '')).toEqual({ v: 1, items: [item] });
    expect(loadCart()).toEqual([item]);
  });

  it('returns an empty cart when nothing is stored', () => {
    expect(loadCart()).toEqual([]);
  });

  it('ignores and removes data saved with a different version', () => {
    localStorage.setItem('cart', JSON.stringify({ v: 999, items: [item] }));

    expect(loadCart()).toEqual([]);
    expect(localStorage.getItem('cart')).toBeNull();
  });

  it('returns an empty cart for corrupted JSON and removes it', () => {
    localStorage.setItem('cart', '{not json');

    expect(loadCart()).toEqual([]);
    expect(localStorage.getItem('cart')).toBeNull();
  });

  it('drops invalid items and keeps the valid ones', () => {
    const invalidItems = [
      { count: 'two', checked: true, product: item.product },
      { count: 1, checked: true, product: { id: 2, name: 'No price' } },
      null,
    ];
    localStorage.setItem('cart', JSON.stringify({ v: 1, items: [item, ...invalidItems] }));

    expect(loadCart()).toEqual([item]);
  });
});
