import type { Address, Card, Role } from '../../types/api';
import type { User } from '../../types/store';
import type { ClientAction } from '../actions/clientActions';

export interface ClientState {
  // giriş yokken `{}`. Readonly: Redux state'i doğrudan değiştirilmez; ayrıca TypeScript'in
  // `const isLoggedIn = user && user.email` gibi bir değişken üzerinden `user.email`'i daraltabilmesi için gerekli
  user: Readonly<Partial<User>>;
  addressList: Address[];
  creditCards: Card[];
  roles: Role[];
  theme: string;
  language: string;
  // Açılıştaki verifyToken bitti mi? false iken korumalı sayfalar /login'e yönlendirmez, bekler.
  authChecked: boolean;
}

const initialState: ClientState = {
  user: {},
  addressList: [],
  creditCards: [],
  roles: [],
  theme: '',
  language: '',
  authChecked: false,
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
    case 'SET_AUTH_CHECKED':
      return { ...state, authChecked: true };
    default:
      return state;
  }
};
