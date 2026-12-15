// Backend (Spring Boot) DTO'larının TypeScript karşılıkları.
// Java -> TS eşlemesi: Long/Integer/Double/BigDecimal -> number, String/LocalDateTime -> string.
// `| null`  : alan her zaman gelir ama değeri null olabilir (veritabanında nullable kolon).
// `?`       : alan hiç gönderilmeyebilir (opsiyonel).

// ======================== ORTAK ======================== //

/** DELETE işlemleri ve /signup'ın döndürdüğü cevap: Map.of("message", ...) */
export interface MessageResponse {
  message: string;
}

/**
 * Hata cevaplarının gövdesi.
 * message: backend'in ErrorResponse'u ({ message, status }).
 * error: Spring'in varsayılan hata cevabı ({ error, status, path, ... }).
 * İkisi de her zaman gelmeyebilir, bu yüzden opsiyonel.
 */
export interface ApiErrorBody {
  message?: string;
  error?: string;
}

// ======================== AUTH ======================== //

/** LoginRequest */
export interface LoginPayload {
  email: string;
  password: string;
}

/** StoreRequest */
export interface StorePayload {
  name: string;
  phone: string;
  tax_no: string;
  bank_account: string;
}

/** SignUpRequest */
export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  role_id: number;
  store?: StorePayload;
}

/** AuthResponse: /login ve /verify cevabı */
export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role_id: number;
}

// ======================== ROLE & CATEGORY ======================== //

/** RoleResponse */
export interface Role {
  id: number;
  name: string;
  code: string;
}

/** CategoryResponse */
export interface Category {
  id: number;
  title: string;
  img: string;
  gender: string;
  rating: number;
  code: string | null;
}

// ======================== PRODUCT ======================== //

/** ProductImageResponse */
export interface ProductImage {
  url: string;
  index: number | null;
}

/** ProductResponse */
export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  rating: number;
  sell_count: number;
  category_id: number;
  store_id: number | null;
  images: ProductImage[];
}

/** ProductListResponse: GET /products cevabı */
export interface ProductListResponse {
  products: Product[];
  total: number;
}

/** GET /products query parametreleri (hepsi opsiyonel) */
export interface ProductQueryParams {
  // URL'den (useParams) string olarak da gelebiliyor; axios ikisini de query string'e çevirir
  category?: number | string;
  sort?: string;
  filter?: string;
  limit?: number;
  offset?: number;
}

// ======================== ADDRESS ======================== //

/** AddressRequest (POST): id gönderilmez */
export interface AddressPayload {
  title: string;
  name: string;
  surname: string;
  phone: string;
  city: string;
  district: string;
  neighborhood: string;
  address?: string;
}

/** AddressRequest (PUT): güncellenecek adresin id'si zorunlu */
export interface AddressUpdatePayload extends AddressPayload {
  id: number;
}

/** AddressResponse */
export interface Address {
  id: number;
  title: string;
  name: string;
  surname: string;
  phone: string;
  city: string;
  district: string;
  neighborhood: string;
  address: string | null;
}

// ======================== CREDIT CARD ======================== //

/** CreditCardRequest (POST): card_no 16 haneli string */
export interface CardPayload {
  card_no: string;
  expire_month: number;
  expire_year: number;
  name_on_card: string;
}

/** CreditCardRequest (PUT): card_no opsiyonel; yoksa/boşsa backend eski son 4 haneyi korur */
export interface CardUpdatePayload extends Omit<CardPayload, 'card_no'> {
  id: number;
  card_no?: string;
}

/** CreditCardResponse: backend tam numarayı artık döndürmüyor, yalnızca son 4 hane */
export interface Card {
  id: number;
  card_last4?: string;
  /** @deprecated Eski backend sürümü için; yeni yanıtta yok. Gösterimde card_last4 kullanın. */
  card_no?: string;
  expire_month: number;
  expire_year: number;
  name_on_card: string;
}

// ======================== ORDER ======================== //

/** CreateOrderRequest.OrderProductItem */
export interface OrderProductItemPayload {
  product_id: number;
  count: number;
  detail?: string;
}

/**
 * CreateOrderRequest: kayıtlı kart card_id ile gönderilir; numara, isim ve son kullanma tarihini
 * backend kendi kaydından alır (card_no/card_name/card_expire_* artık gönderilmiyor).
 * card_ccv string (3-4 hane): baştaki sıfır ("012") korunur, Number()'a çevirmeyin.
 */
export interface CreateOrderPayload {
  address_id: number;
  card_id: number;
  card_ccv: string;
  price: number;
  products: OrderProductItemPayload[];
}

/** OrderProductResponse: siparişteki her ürün (Product'tan farklı, ayrı bir yapı) */
export interface OrderProduct {
  id: number;
  name: string;
  description: string | null;
  price: number;
  count: number;
  images: ProductImage[];
}

/** OrderResponse: tam numara yok, yalnızca card_last4 */
export interface Order {
  id: number;
  order_date: string; // ISO-8601 UTC, 'Z' ile biter (Instant)
  card_last4?: string;
  /** @deprecated Eski backend sürümü için; yeni yanıtta yok. Gösterimde card_last4 kullanın. */
  card_no?: string;
  card_name: string;
  card_expire_month: number;
  card_expire_year: number;
  price: number;
  products: OrderProduct[];
}
