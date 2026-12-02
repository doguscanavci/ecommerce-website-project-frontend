import { login, verifyToken as verifyTokenService } from '../../api/authService';
import { getRoles as getRolesService } from '../../api/roleService';
import api from '../../api/axiosInstance';
import type { Address, Card, Role } from '../../types/api';
import type { User } from '../../types/store';
import type { AppThunk } from '../store';

// ======================== BASIC SET ACTIONS ======================== //
// `as const`: type alanı genel `string` değil, tam olarak o metin olsun (discriminated union için gerekli)
// setUser Partial<User> alır: çıkışta `{}` gönderiliyor
export const setUser = (user: Partial<User>) => ({ type: 'SET_USER' as const, payload: user });
export const setRoles = (roles: Role[]) => ({ type: 'SET_ROLES' as const, payload: roles });
export const setTheme = (theme: string) => ({ type: 'SET_THEME' as const, payload: theme });
export const setLanguage = (language: string) => ({ type: 'SET_LANGUAGE' as const, payload: language });
export const setAddressList = (addressList: Address[]) => ({ type: 'SET_ADDRESS_LIST' as const, payload: addressList });
export const setCreditCards = (creditCards: Card[]) => ({ type: 'SET_CREDIT_CARDS' as const, payload: creditCards });

/** Bu dosyadaki tüm düz action'ların birleşimi (union) */
export type ClientAction =
  | ReturnType<typeof setUser>
  | ReturnType<typeof setRoles>
  | ReturnType<typeof setTheme>
  | ReturnType<typeof setLanguage>
  | ReturnType<typeof setAddressList>
  | ReturnType<typeof setCreditCards>;

// ======================== THUNK: FETCH ROLES ONLY IF NOT ALREADY FETCHED ======================== //
export const fetchRoles = (): AppThunk<Promise<void>> => async (dispatch, getState) => {
  const { client } = getState();
  if (client.roles.length > 0) return;

  try {
    const data = await getRolesService();
    dispatch(setRoles(data));
  } catch (err) {
    console.error('Failed to fetch roles:', err);
  }
};

// ======================== THUNK: LOGIN USER ======================== //
export const loginUser = (
  email: string,
  password: string,
  rememberMe: boolean
): AppThunk<Promise<User>> => async (dispatch) => {
  const data = await login(email, password);
  const { token, name, email: userEmail, role_id } = data;

  // Save user to store
  const user: User = { name, email: userEmail, role_id, token };
  dispatch(setUser(user));

  // Set token on axios instance for future requests
  api.defaults.headers.common['Authorization'] = token;

  // Save token to localStorage if remember me is checked
  if (rememberMe) {
    localStorage.setItem('token', token);
  }

  return user;
};

// ======================== THUNK: VERIFY TOKEN ON APP START (AUTO-LOGIN) ======================== //
export const verifyToken = (): AppThunk<Promise<void>> => async (dispatch) => {
  const token = localStorage.getItem('token');
  if (!token) return;

  try {
    api.defaults.headers.common['Authorization'] = token;
    const userData = await verifyTokenService();
    const newToken = userData.token || token;
    dispatch(setUser({ ...userData, token: newToken }));
    api.defaults.headers.common['Authorization'] = newToken;
    localStorage.setItem('token', newToken);
  } catch (err) {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }
};

// ======================== THUNK: LOGOUT USER ======================== //
export const logoutUser = (): AppThunk => (dispatch) => {
  dispatch(setUser({}));
  localStorage.removeItem('token');
  delete api.defaults.headers.common['Authorization'];
};
