import { isAxiosError } from 'axios';
import { login, verifyToken as verifyTokenService } from '../../api/authService';
import api from '../../api/axiosInstance';
import { setCart } from './shoppingCartActions';
import { clearToken, readToken, writeToken } from '../tokenStorage';
import type { Address, Card } from '../../types/api';
import type { User } from '../../types/store';
import type { AppThunk } from '../store';

// ======================== BASIC SET ACTIONS ======================== //
// `as const`: type alanı genel `string` değil, tam olarak o metin olsun (discriminated union için gerekli)
// setUser Partial<User> alır: çıkışta `{}` gönderiliyor
export const setUser = (user: Partial<User>) => ({ type: 'SET_USER' as const, payload: user });
export const setAddressList = (addressList: Address[]) => ({ type: 'SET_ADDRESS_LIST' as const, payload: addressList });
export const setCreditCards = (creditCards: Card[]) => ({ type: 'SET_CREDIT_CARDS' as const, payload: creditCards });
// Uygulama açılışındaki token kontrolü bitti (token yok, başarılı veya hatalı). Değer hiç false'a dönmediği için payload yok.
export const setAuthChecked = () => ({ type: 'SET_AUTH_CHECKED' as const });

/** Bu dosyadaki tüm düz action'ların birleşimi (union) */
export type ClientAction =
  | ReturnType<typeof setUser>
  | ReturnType<typeof setAddressList>
  | ReturnType<typeof setCreditCards>
  | ReturnType<typeof setAuthChecked>;

// Header'a "Bearer " önekiyle yazılır; depoya ve user.token'a ham token gider (backend ikisini de kabul ediyor)
const setAuthHeader = (token: string) => {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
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
  setAuthHeader(token);

  // Remember me: localStorage (tarayıcı kapanınca da kalır); değilse sessionStorage (F5'te kalır, sekme kapanınca gider).
  // Önce ikisini de temizle: son giriş belirler (işaretsiz girişte eski kalıcı token geride kalmasın).
  clearToken();
  writeToken(token, rememberMe ? 'local' : 'session');

  return user;
};

// ======================== THUNK: VERIFY TOKEN ON APP START (AUTO-LOGIN) ======================== //
export const verifyToken = (): AppThunk<Promise<void>> => async (dispatch) => {
  const found = readToken();
  if (!found) {
    dispatch(setAuthChecked());
    return;
  }
  const { token, persistence } = found;

  try {
    setAuthHeader(token);
    const userData = await verifyTokenService();
    const newToken = userData.token || token;
    dispatch(setUser({ ...userData, token: newToken }));
    setAuthHeader(newToken);
    // Yenilenen token'ı bulunduğu depoya geri yaz (diğer depoya dokunma)
    writeToken(newToken, persistence);
  } catch (err) {
    // Yalnızca 401 (geçersiz/süresi dolmuş token) depodaki token'ı siler. Ağ hatası, timeout ve 5xx'te
    // (ör. sunucu uyanırken 502/503) token kalır: kullanıcı bu açılışta giriş yapmamış görünür, yenilemede tekrar denenir.
    if (isAxiosError(err) && err.response?.status === 401) clearToken();
    delete api.defaults.headers.common['Authorization'];
  } finally {
    // setUser'dan SONRA: "kontrol bitti ama user boş" ara durumu oluşmasın (sayfalar yanlışlıkla /login'e atmasın)
    dispatch(setAuthChecked());
  }
};

// ======================== THUNK: LOGOUT USER ======================== //
export const logoutUser = (): AppThunk => (dispatch) => {
  dispatch(setUser({}));
  // Sepet tarayıcıda (localStorage) saklanıyor ve kullanıcıya bağlı değil:
  // ortak bilgisayarda sonraki kişi önceki kullanıcının sepetini görmesin
  dispatch(setCart([]));
  clearToken();
  delete api.defaults.headers.common['Authorization'];
};
