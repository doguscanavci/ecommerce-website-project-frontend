import type { Address, Card } from '../../types/api';
import type { CartItem } from '../../types/store';
import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_ITEM_COUNT,
  TOGGLE_ITEM_CHECKED,
  SET_CART_OPEN,
} from '../actions/shoppingCartActions';
import type { ShoppingCartAction } from '../actions/shoppingCartActions';
import { loadCart } from '../cartStorage';

export interface ShoppingCartState {
  cart: CartItem[];
  payment: Partial<Card>; // seçim yokken `{}`
  address: Partial<Address>; // seçim yokken `{}`
  isOpen: boolean;
}

const initialState: ShoppingCartState = {
  // Sayfa yenilenince sepet kaybolmasın: localStorage'dan yüklenir (yazma işi store.ts'teki subscribe'da).
  // Yalnızca cart saklanıyor; payment, address (kullanıcıya ait) ve isOpen (UI) her açılışta sıfırdan başlar.
  // preloadedState yerine burada: bkz. store.ts'teki tip notu.
  cart: loadCart(),
  payment: {},
  address: {},
  isOpen: false, // Sepet dropdown görünürlük state'i
};

export const shoppingCartReducer = (
  state: ShoppingCartState = initialState,
  action: ShoppingCartAction
): ShoppingCartState => {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.payload };

    case 'SET_PAYMENT':
      return { ...state, payment: action.payload };

    case 'SET_ADDRESS':
      return { ...state, address: action.payload };

    case ADD_TO_CART: {
      const existingIndex = state.cart.findIndex(
        (item) => item.product.id === action.payload.id
      );

      let updatedCart: CartItem[];
      if (existingIndex > -1) {
        updatedCart = state.cart.map((item, index) =>
          index === existingIndex
            ? { ...item, count: item.count + 1 }
            : item
        );
      } else {
        updatedCart = [...state.cart, { count: 1, checked: true, product: action.payload }];
      }

      return {
        ...state,
        cart: updatedCart,
        isOpen: true, // Sepete ürün eklendiğinde dropdown otomatik açılsın
      };
    }

    case SET_CART_OPEN:
      return {
        ...state,
        isOpen: action.payload,
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.payload),
      };

    case UPDATE_ITEM_COUNT:
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, count: action.payload.count }
            : item
        ),
      };

    case TOGGLE_ITEM_CHECKED:
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload
            ? { ...item, checked: !item.checked }
            : item
        ),
      };

    default:
      return state;
  }
};
