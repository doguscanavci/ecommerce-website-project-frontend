import { describe, it, expect } from 'vitest';
import { shoppingCartReducer } from './shoppingCartReducer';
import type { ShoppingCartState } from './shoppingCartReducer';
import { addToCart, updateItemCount } from '../actions/shoppingCartActions';
import type { Product } from '../../types/api';
import type { CartItem } from '../../types/store';

const makeProduct = (id: number, stock: number): Product => ({
  id,
  name: `Product ${id}`,
  description: null,
  price: 10,
  stock,
  rating: 4,
  sell_count: 0,
  category_id: 1,
  store_id: null,
  images: [],
});

// Old carts saved in localStorage may not have product.stock at all
const makeLegacyProduct = (id: number): Product => {
  const product: Partial<Product> = makeProduct(id, 0);
  delete product.stock;
  return product as Product;
};

// The reducer's own initialState reads localStorage; tests pass their own state instead
const stateWith = (cart: CartItem[]): ShoppingCartState => ({
  cart,
  payment: {},
  address: {},
  isOpen: false,
});

const countOf = (state: ShoppingCartState, productId: number) =>
  state.cart.find((item) => item.product.id === productId)?.count;

describe('shoppingCartReducer: ADD_TO_CART', () => {
  it('adds a new product with count 1, checked, and opens the cart', () => {
    const product = makeProduct(1, 5);
    const next = shoppingCartReducer(stateWith([]), addToCart(product));

    expect(next.cart).toEqual([{ count: 1, checked: true, product }]);
    expect(next.isOpen).toBe(true);
  });

  it('increments an existing product below its stock', () => {
    const product = makeProduct(1, 5);
    const next = shoppingCartReducer(stateWith([{ count: 2, checked: true, product }]), addToCart(product));

    expect(countOf(next, 1)).toBe(3);
  });

  it('does not increase the count once it has reached the stock', () => {
    const product = makeProduct(1, 2);
    const next = shoppingCartReducer(stateWith([{ count: 2, checked: true, product }]), addToCart(product));

    expect(countOf(next, 1)).toBe(2);
  });

  it('does not add a new product whose stock is 0 (returns the same state)', () => {
    const state = stateWith([]);
    const next = shoppingCartReducer(state, addToCart(makeProduct(1, 0)));

    expect(next).toBe(state);
    expect(next.cart).toHaveLength(0);
  });

  it('applies no upper limit to a legacy cart item without stock', () => {
    const product = makeLegacyProduct(1);
    const next = shoppingCartReducer(stateWith([{ count: 50, checked: true, product }]), addToCart(product));

    expect(countOf(next, 1)).toBe(51);
  });
});

describe('shoppingCartReducer: UPDATE_ITEM_COUNT', () => {
  it('clamps 0 and negative counts to 1', () => {
    const state = stateWith([{ count: 3, checked: true, product: makeProduct(1, 5) }]);

    expect(countOf(shoppingCartReducer(state, updateItemCount(1, 0)), 1)).toBe(1);
    expect(countOf(shoppingCartReducer(state, updateItemCount(1, -4)), 1)).toBe(1);
  });

  it('clamps counts above the stock to the stock', () => {
    const state = stateWith([{ count: 3, checked: true, product: makeProduct(1, 5) }]);

    expect(countOf(shoppingCartReducer(state, updateItemCount(1, 9)), 1)).toBe(5);
  });

  it('sets a count within the limits as is', () => {
    const state = stateWith([{ count: 3, checked: true, product: makeProduct(1, 5) }]);

    expect(countOf(shoppingCartReducer(state, updateItemCount(1, 4)), 1)).toBe(4);
  });

  it('applies no upper limit to a legacy cart item without stock', () => {
    const state = stateWith([{ count: 1, checked: true, product: makeLegacyProduct(1) }]);

    expect(countOf(shoppingCartReducer(state, updateItemCount(1, 99)), 1)).toBe(99);
  });

  it('leaves other products untouched', () => {
    const other: CartItem = { count: 7, checked: false, product: makeProduct(2, 10) };
    const state = stateWith([{ count: 1, checked: true, product: makeProduct(1, 5) }, other]);
    const next = shoppingCartReducer(state, updateItemCount(1, 3));

    expect(countOf(next, 1)).toBe(3);
    expect(next.cart[1]).toBe(other);
  });
});
