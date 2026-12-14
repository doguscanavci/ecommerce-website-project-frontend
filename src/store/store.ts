import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import type { ThunkAction, ThunkDispatch } from 'redux-thunk';
import { createLogger } from 'redux-logger';
import { clientReducer } from './reducers/clientReducer';
import { productReducer } from './reducers/productReducer';
import { shoppingCartReducer } from './reducers/shoppingCartReducer';
import { saveCart } from './cartStorage';
import type { ClientAction } from './actions/clientActions';
import type { ProductAction } from './actions/productActions';
import type { ShoppingCartAction } from './actions/shoppingCartActions';

// Logger yalnızca geliştirmede: üretimde her action'ı konsola dökmek hem performansı düşürür hem de
// state'teki kullanıcı verilerini (token, sepet vb.) tarayıcı konsolunda açığa çıkarır.
const middlewareEnhancer = import.meta.env.DEV
  ? applyMiddleware(thunk, createLogger())
  : applyMiddleware(thunk);

const rootReducer = combineReducers({
  client: clientReducer,
  product: productReducer,
  shoppingCart: shoppingCartReducer,
});

// Neden ortada açıkça `undefined` var?
// Redux 5'in tipleri, reducer'ların her action'ı (UnknownAction) kabul etmesini bekler. Bizim reducer'lar
// sadece kendi action union'larını kabul ettiği için "ön yüklü state" (preloadedState) tipi `never` hesaplanıyor
// ve 2 parametreli createStore(reducer, enhancer) imzası tip hatası veriyor.
// 3 parametreli imzada preloadedState tipi ayrı tutulduğu için sorun yok.
// Çalışma anında fark yok: Redux, createStore(reducer, enhancer) çağrısını zaten içeride
// createStore(reducer, undefined, enhancer) olarak yorumluyor (redux kaynak kodu, createStore başı).
// Not: sepetin localStorage'dan yüklenmesi burada preloadedState ile DEĞİL, shoppingCartReducer'ın
// initialState'inde yapılıyor. Sebep yukarıdaki tip sorunuyla aynı: preloadedState tipi `never` hesaplanıyor
// ve bir nesne verilemiyor (tip zorlaması/any kullanmamak için bu yol seçildi).
export const store = createStore(rootReducer, undefined, middlewareEnhancer);

// Sepet her değiştiğinde localStorage'a yaz. Middleware yerine subscribe: bize "hangi action" değil
// "sepet değişti mi" lazım. Referans karşılaştırması sayesinde sepet değişmeyen action'larda yazılmaz.
let lastCart = store.getState().shoppingCart.cart;
store.subscribe(() => {
  const { cart } = store.getState().shoppingCart;
  if (cart !== lastCart) {
    lastCart = cart;
    saveCart(cart);
  }
});

// ======================== TİPLER ======================== //

/** Tüm store state'inin tipi: reducer'lardan otomatik türetilir */
export type RootState = ReturnType<typeof rootReducer>;

/** Uygulamadaki tüm düz (thunk olmayan) action'lar */
export type AppAction = ClientAction | ProductAction | ShoppingCartAction;

/**
 * Hem düz action hem thunk dispatch edebilen dispatch tipi.
 * `typeof store.dispatch` yerine elle yazıyoruz: redux-thunk'ın kendi tipindeki `any` bize sızmasın.
 */
export type AppDispatch = ThunkDispatch<RootState, unknown, AppAction>;

/**
 * Thunk fonksiyonlarının tipi. R = thunk'ın döndürdüğü değer (async ise Promise<...>).
 * `R = void`: tip parametresi verilmezse varsayılan void.
 */
export type AppThunk<R = void> = ThunkAction<R, RootState, unknown, AppAction>;
