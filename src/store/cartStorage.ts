import type { CartItem } from '../types/store';

// Sepeti sayfa yenilemelerinde korumak için localStorage'a yazar/okur.
// Saklanan biçim: { v: 1, items: CartItem[] }. Şema değişirse CART_VERSION artırılır ve eski veri yok sayılır.
const CART_KEY = 'cart';
const CART_VERSION = 1;

const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);

// Bilinçli olarak sade: yalnızca sepetin çalışması için gereken alanlar kontrol ediliyor
// (count, checked, product.id/price/name). Ürünün diğer alanları (stock, images vb.) doğrulanmıyor.
const isCartItem = (x: unknown): x is CartItem =>
  isRecord(x) &&
  typeof x.count === 'number' &&
  typeof x.checked === 'boolean' &&
  isRecord(x.product) &&
  typeof x.product.id === 'number' &&
  typeof x.product.price === 'number' &&
  typeof x.product.name === 'string';

/** localStorage'daki sepeti okur. Veri yoksa, bozuksa veya sürümü farklıysa boş sepet döner. */
export const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw === null) return [];

    const data: unknown = JSON.parse(raw);
    if (!isRecord(data) || data.v !== CART_VERSION || !Array.isArray(data.items)) {
      localStorage.removeItem(CART_KEY); // bozuk/eski veri her açılışta tekrar denenmesin
      return [];
    }

    // Geçersiz öğeler atılır, geçerli olanlar kalır
    return data.items.filter(isCartItem);
  } catch {
    // JSON.parse hatası veya localStorage'a erişilemiyor (ör. tarayıcı ayarları)
    try {
      localStorage.removeItem(CART_KEY);
    } catch {
      // localStorage hiç kullanılamıyor: yapılacak bir şey yok
    }
    return [];
  }
};

/** Sepeti localStorage'a yazar. Yazılamazsa (kota dolu, gizli mod vb.) sessizce geçer. */
export const saveCart = (cart: CartItem[]): void => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify({ v: CART_VERSION, items: cart }));
  } catch {
    // Sepet bellekte çalışmaya devam eder; yalnızca yenilemede korunmaz
  }
};
