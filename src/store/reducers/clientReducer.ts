import type { Address, Card, Role } from '../../types/api';
import type { User } from '../../types/store';
import type { ClientAction } from '../actions/clientActions';

export interface ClientState {
  user: Partial<User>; // giriş yokken `{}`
  addressList: Address[];
  creditCards: Card[];
  roles: Role[];
  theme: string;
  language: string;
}

const initialState: ClientState = {
  user: {},
  addressList: [],
  creditCards: [],
  roles: [],
  theme: '',
  language: '',
};

export const clientReducer = (state: ClientState = initialState, action: ClientAction): ClientState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_ROLES':
      return { ...state, roles: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'SET_ADDRESS_LIST':
      return { ...state, addressList: action.payload };
    case 'SET_CREDIT_CARDS':
      return { ...state, creditCards: action.payload };
    default:
      return state;
  }
};
