// ======================== BASIC SET ACTIONS ======================== //
export const setCart = (cart) => ({ type: 'SET_CART', payload: cart });
export const setPayment = (payment) => ({ type: 'SET_PAYMENT', payload: payment });
export const setAddress = (address) => ({ type: 'SET_ADDRESS', payload: address });

// ======================== CART ITEM ACTIONS ======================== //
export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_ITEM_COUNT = 'UPDATE_ITEM_COUNT';
export const TOGGLE_ITEM_CHECKED = 'TOGGLE_ITEM_CHECKED';
export const SET_CART_OPEN = 'SET_CART_OPEN';

export const addToCart = (product) => ({ type: ADD_TO_CART, payload: product });
export const removeFromCart = (productId) => ({ type: REMOVE_FROM_CART, payload: productId });
export const updateItemCount = (productId, count) => ({ type: UPDATE_ITEM_COUNT, payload: { productId, count } });
export const toggleItemChecked = (productId) => ({ type: TOGGLE_ITEM_CHECKED, payload: productId });
export const setCartOpen = (isOpen) => ({ type: SET_CART_OPEN, payload: isOpen });