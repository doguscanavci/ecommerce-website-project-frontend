// Redux store'da birden fazla yerde kullanılan ortak tipler.
import type { AuthResponse, Product } from './api';

/** Bir isteğin durumu: sadece bu 4 metinden biri olabilir (literal union) */
export type FetchState = 'NOT_FETCHED' | 'FETCHING' | 'FETCHED' | 'FAILED';

/**
 * Giriş yapmış kullanıcı: { name, email, role_id, token }.
 * Backend'in /login ve /verify cevabıyla birebir aynı yapıda olduğu için
 * yeni bir interface yazmak yerine ona takma ad (type alias) veriyoruz.
 */
export type User = AuthResponse;

/** Sepetteki bir satır */
export interface CartItem {
  count: number;
  checked: boolean;
  product: Product;
}
