import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_ITEM_COUNT,
  TOGGLE_ITEM_CHECKED,
  SET_CART_OPEN,
} from '../actions/shoppingCartActions';

const initialState = {
  cart: [],
  payment: {},
  address: {},
  isOpen: false, // Sepet dropdown görünürlük state'i
};

export const shoppingCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingIndex = state.cart.findIndex(
        (item) => item.product.id === action.payload.id
      );

      let updatedCart;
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