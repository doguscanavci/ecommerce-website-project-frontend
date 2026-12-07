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

/** CreditCardRequest (PUT) */
export interface CardUpdatePayload extends CardPayload {
  id: number;
}

/** CreditCardResponse */
export interface Card {
  id: number;
  card_no: string;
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
 * CreateOrderRequest: Java'da card_no Long, card_ccv Integer. Yine de string gönderiyoruz:
 * Jackson (Spring Boot varsayılanı) metinsel sayıyı ("9792...") Long/Integer'a tam çevirir.
 * Number() ile göndermek 16 haneli numaralarda (ör. 9792 ile başlayan Troy) hassasiyet kaybına yol açıyordu.
 * Not: CVV backend'de Integer olduğu için baştaki sıfır ("012") orada düşer; bu ayrı bir backend işi.
 */
export interface CreateOrderPayload {
  address_id: number;
  card_no: string;
  card_name: string;
  card_expire_month: number;
  card_expire_year: number;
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

/** OrderResponse: dikkat, burada card_no string */
export interface Order {
  id: number;
  order_date: string; // LocalDateTime -> ISO tarih metni
  card_no: string;
  card_name: string;
  card_expire_month: number;
  card_expire_year: number;
  price: number;
  products: OrderProduct[];
}
