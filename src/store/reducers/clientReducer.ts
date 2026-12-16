import type { User } from '../../types/store';
import type { ClientAction } from '../actions/clientActions';

export interface ClientState {
  // giriş yokken `{}`. Readonly: Redux state'i doğrudan değiştirilmez; ayrıca TypeScript'in
  // `const isLoggedIn = user && user.email` gibi bir değişken üzerinden `user.email`'i daraltabilmesi için gerekli
  user: Readonly<Partial<User>>;
  // Açılıştaki verifyToken bitti mi? false iken korumalı sayfalar /login'e yönlendirmez, bekler.
  authChecked: boolean;
}

const initialState: ClientState = {
  user: {},
  authChecked: false,
};

export const clientReducer = (state: ClientState = initialState, action: ClientAction): ClientState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_AUTH_CHECKED':
      return { ...state, authChecked: true };
    default:
      return state;
  }
};
