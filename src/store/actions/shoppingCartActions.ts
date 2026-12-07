import type { Address, Card, Product } from '../../types/api';
import type { CartItem } from '../../types/store';

// ======================== BASIC SET ACTIONS ======================== //
// payment / address Partial alır: sipariş sonrası `{}` gönderiliyor
export const setCart = (cart: CartItem[]) => ({ type: 'SET_CART' as const, payload: cart });
export const setPayment = (payment: Partial<Card>) => ({ type: 'SET_PAYMENT' as const, payload: payment });
export const setAddress = (address: Partial<Address>) => ({ type: 'SET_ADDRESS' as const, payload: address });

// ======================== CART ITEM ACTIONS ======================== //
// `as const`: sabit, bir nesnenin alanına konunca da tam metin tipini korusun
export const ADD_TO_CART = 'ADD_TO_CART' as const;
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART' as const;
export const UPDATE_ITEM_COUNT = 'UPDATE_ITEM_COUNT' as const;
export const TOGGLE_ITEM_CHECKED = 'TOGGLE_ITEM_CHECKED' as const;
export const SET_CART_OPEN = 'SET_CART_OPEN' as const;

export const addToCart = (product: Product) => ({ type: ADD_TO_CART, payload: product });
export const removeFromCart = (productId: number) => ({ type: REMOVE_FROM_CART, payload: productId });
export const updateItemCount = (productId: number, count: number) => ({ type: UPDATE_ITEM_COUNT, payload: { productId, count } });
export const toggleItemChecked = (productId: number) => ({ type: TOGGLE_ITEM_CHECKED, payload: productId });
export const setCartOpen = (isOpen: boolean) => ({ type: SET_CART_OPEN, payload: isOpen });

/** Bu dosyadaki tüm düz action'ların birleşimi (union) */
export type ShoppingCartAction =
  | ReturnType<typeof setCart>
  | ReturnType<typeof setPayment>
  | ReturnType<typeof setAddress>
  | ReturnType<typeof addToCart>
  | ReturnType<typeof removeFromCart>
  | ReturnType<typeof updateItemCount>
  | ReturnType<typeof toggleItemChecked>
  | ReturnType<typeof setCartOpen>;
