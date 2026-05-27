import { ADD_TO_CART, REMOVE_FROM_CART, UPDATE_ITEM_COUNT, TOGGLE_ITEM_CHECKED } from '../actions/shoppingCartActions';

const initialState = {
  cart: [],
  payment: {},
  address: {},
};

export const shoppingCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'SET_PAYMENT':
      return { ...state, payment: action.payload };
    case 'SET_ADDRESS':
      return { ...state, address: action.payload };

    case ADD_TO_CART: {
      const productToAdd = action.payload;
      const existingIndex = state.cart.findIndex(
        (item) => item.product.id === productToAdd.id
      );

      if (existingIndex > -1) {
        const updatedCart = state.cart.map((item, index) =>
          index === existingIndex
            ? { ...item, count: item.count + 1 }
            : item
        );
        return { ...state, cart: updatedCart };
      } else {
        return {
          ...state,
          cart: [...state.cart, { count: 1, checked: true, product: productToAdd }],
        };
      }
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.payload),
      };

    case UPDATE_ITEM_COUNT: {
      const { productId, count } = action.payload;
      if (count < 1) {
        return {
          ...state,
          cart: state.cart.filter((item) => item.product.id !== productId),
        };
      }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === productId
            ? { ...item, count }
            : item
        ),
      };
    }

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