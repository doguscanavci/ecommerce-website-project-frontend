# Bandage E-Commerce Frontend

Bandage e-ticaret mağazası için React ve TypeScript ile yazılmış tek sayfalık (SPA) frontend; REST API ayrı bir backend reposunda.

[![CI](https://github.com/doguscanavci/ecommerce-website-project-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/doguscanavci/ecommerce-website-project-frontend/actions/workflows/ci.yml)

[English](README.md) | Türkçe

## Canlı demo

- Frontend: https://e-commerce-website-project-kappa.vercel.app
- Backend reposu: https://github.com/doguscanavci/ecommerce-website-project-backend

API, Render'ın ücretsiz katmanında çalışıyor. Boştayken uykuya geçtiği için, bir süre istek gelmedikten sonraki ilk isteğin yanıtı gecikebilir.

## Özellikler

- **Kimlik doğrulama**: kayıt (müşteri veya mağaza rolü; mağaza için ek alanlar), giriş ve çıkış. "Remember me" işaretliyse token `localStorage`'da, değilse `sessionStorage`'da tutulur. Uygulama açılışta kayıtlı token'ı `GET /verify` ile doğrular; token yalnızca `401`'de silinir, ağ hatalarında veya `5xx` yanıtlarında silinmez. İstekler `Authorization: Bearer <token>` header'ı taşır.
- **Katalog**: header'da kategoriler (kadın / erkek), kategoriye göre ürün listesi, sıralama ve sayfalama (sayfa başına 25 ürün).
- **Ürün detayı**: görsel galerisi, stok durumu, açıklama sekmeleri; stokta olmayan ürünler sepete eklenemez.
- **Sepet**: adetler 1 ile ürünün stoğu arasında sınırlıdır, ürünler sipariş için seçilebilir veya seçimden çıkarılabilir; sepet `localStorage`'a kaydedildiği için sayfa yenilemede korunur. Çıkışta temizlenir. Kargo 29.99'dur; seçili ürünlerin toplamı 150 veya üzerindeyse ücretsizdir.
- **Adresler ve kartlar**: kayıtlı adresleri (81 ilin tamamı) ve ödeme kartlarını ekleme, düzenleme ve silme. Backend, kart numarasının yalnızca son dört hanesini döndürür.
- **Sipariş**: iki adım; önce adres, sonra ödeme. Sipariş `POST /order` ile `address_id`, `card_id`, `card_ccv`, `price` ve seçili ürünlerle gönderilir. CVV yalnızca sipariş bileşeninin yerel state'inde tutulur; Redux'a, depolamaya veya konsola yazılmaz.
- **Sipariş geçmişi**: detayları açılabilen geçmiş siparişler.
- **Rota koruması**: `/order` ve `/orders`, açılıştaki token kontrolünü bekler; kullanıcı giriş yapmamışsa `/login`'e yönlendirir.
- **404 sayfası**: bilinmeyen rotalar için.
- **Code splitting**: ana sayfa dışındaki tüm sayfalar `React.lazy` ile yüklenir.

## Teknoloji yığını

Sürümler, `package-lock.json`'dan kurulan sürümlerdir.

| Alan | Kütüphane | Sürüm |
|---|---|---|
| UI | React / React DOM | 19.2.6 |
| Dil | TypeScript (`strict` mod) | 6.0.3 |
| Build aracı | Vite | 8.4.4 |
| State | Redux / React Redux / Redux Thunk | 5.0.1 / 9.2.0 / 3.1.0 |
| State loglama (yalnızca geliştirmede) | Redux Logger | 3.0.6 |
| Routing | React Router DOM | 5.3.4 |
| HTTP | Axios | 1.22.0 |
| Stil | Tailwind CSS (`@tailwindcss/postcss` ile) | 4.3.0 |
| Formlar | React Hook Form | 7.76.0 |
| Bildirimler | React Toastify | 11.1.0 |
| Slider'lar | Swiper | 12.1.4 |
| İkonlar | Lucide React / React Icons | 1.16.0 / 5.6.0 |
| Avatarlar | md5 (Gravatar hash) | 2.3.0 |
| Testler | Vitest + happy-dom | 5.1.2 + 21.0.4 |
| Linting | ESLint / typescript-eslint | 10.17.0 / 8.74.0 |

## Proje yapısı

```
src/
├── api/                     # Axios instance and one service per resource
│   ├── axiosInstance.ts     # baseURL from VITE_API_BASE_URL, JSON headers
│   ├── addressService.ts    # /user/address
│   ├── authService.ts       # /login, /signup, /verify
│   ├── cardService.ts       # /user/card
│   ├── categoryService.ts   # /categories
│   ├── orderService.ts      # /order
│   ├── productService.ts    # /products, /products/:id
│   └── roleService.ts       # /roles
├── components/
│   └── ProductCard.tsx
├── layout/
│   ├── Header.tsx           # navigation, category menu, cart dropdown, user menu
│   ├── Footer.tsx
│   └── PageContent.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── ShopPage.tsx
│   ├── ProductDetailPage.tsx
│   ├── ShoppingCartPage.tsx
│   ├── CreateOrderPage.tsx
│   ├── PreviousOrdersPage.tsx
│   ├── LoginPage.tsx
│   ├── SignUpPage.tsx
│   ├── AboutPage.tsx
│   ├── BlogPage.tsx
│   ├── ContactPage.tsx
│   ├── PricingPage.tsx
│   ├── TeamPage.tsx
│   └── NotFoundPage.tsx
├── store/
│   ├── store.ts             # store, middleware, cart persistence subscription
│   ├── hooks.ts             # typed useAppDispatch / useAppSelector
│   ├── cartStorage.ts       # versioned cart in localStorage
│   ├── cartStorage.test.ts
│   ├── tokenStorage.ts      # token in localStorage or sessionStorage
│   ├── tokenStorage.test.ts
│   ├── actions/
│   │   ├── clientActions.ts         # login, logout, verifyToken
│   │   ├── clientActions.test.ts
│   │   ├── productActions.ts
│   │   └── shoppingCartActions.ts
│   └── reducers/
│       ├── clientReducer.ts
│       ├── productReducer.ts
│       ├── shoppingCartReducer.ts
│       └── shoppingCartReducer.test.ts
├── types/
│   ├── api.ts               # request and response types of the backend API
│   └── store.ts
├── utils/
│   ├── card.ts              # masked card display
│   ├── card.test.ts
│   ├── logError.ts          # logs a short error summary without request headers
│   ├── slug.ts              # URL slugs with Turkish character mapping
│   └── slug.test.ts
├── App.tsx                  # routes, lazy-loaded pages, token check on start-up
├── main.tsx
├── index.css
└── vite-env.d.ts
```

## Başlarken

### Önkoşullar

- Node.js 22 (CI'ın ve Dockerfile'ın kullandığı sürüm; Vite 8 `^20.19.0 || >=22.12.0` gerektirir)
- npm

### Kurulum ve çalıştırma

```bash
npm ci
cp .env.example .env
npm run dev
```

### Ortam değişkenleri

| Değişken | Açıklama | Varsayılan |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API'nin temel adresi | `http://localhost:8080` (değişken tanımlı değilse kullanılır) |

`.env.example` yerel varsayılanı içerir. `.env.production` git'te takip edilir ve `npm run build`'in kullandığı herkese açık production API adresini tutar. Diğer `.env` dosyaları git tarafından yok sayılır.

### Script'ler

| Script | Komut | Açıklama |
|---|---|---|
| `npm run dev` | `vite` | Geliştirme sunucusunu başlatır |
| `npm run build` | `vite build` | Production build'ini `dist/` klasörüne üretir |
| `npm run preview` | `vite preview` | Production build'ini yerelde sunar |
| `npm run lint` | `eslint .` | Projeyi lint'ler |
| `npm run typecheck` | `tsc --noEmit` | Dosya üretmeden tip kontrolü yapar |
| `npm test` | `vitest run` | Birim testlerini bir kez çalıştırır |

## Docker

`Dockerfile` iki aşamalıdır:

1. **Build** (`node:22-alpine`): bağımlılıkları `npm ci` ile kurar ve `npm run build` çalıştırır. API adresi `VITE_API_BASE_URL` build argümanından alınır ve build sırasında pakete gömülür; varsayılanı Render'daki production backend'idir.
2. **Sunum** (`nginx:1.27-alpine`): `dist/` ve `nginx.conf` dosyalarını kopyalar ve 80 numaralı portu dinler. `nginx.conf`, istemci tarafı rotalar yenilemede çalışsın diye `index.html`'e düşer (`try_files $uri $uri/ /index.html`) ve `/assets/` altındaki hash'li dosyaları bir yıl cache'ler.

```bash
# Build with the default (production) API address
docker build -t bandage-frontend .

# Or point the bundle at a local backend
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bandage-frontend .

# Run and open http://localhost:3000
docker run --rm -p 3000:80 bandage-frontend
```

## Rotalar

Rotalar `src/App.tsx` içinde tanımlıdır. Ana sayfa dışındaki tüm sayfalar `React.lazy` ile yüklenir.

| Path | Sayfa | Erişim |
|---|---|---|
| `/` | HomePage | Herkese açık |
| `/shop` | ShopPage | Herkese açık |
| `/shop/:gender/:categoryName/:categoryId` | ShopPage (kategoriye göre filtreli) | Herkese açık |
| `/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId` | ProductDetailPage | Herkese açık |
| `/blog` | BlogPage | Herkese açık |
| `/cart` | ShoppingCartPage | Herkese açık |
| `/order` | CreateOrderPage | Giriş yapmış kullanıcılar (`/login`'e yönlendirir) |
| `/orders` | PreviousOrdersPage | Giriş yapmış kullanıcılar (`/login`'e yönlendirir) |
| `/contact` | ContactPage | Herkese açık |
| `/team` | TeamPage | Herkese açık |
| `/about` | AboutPage | Herkese açık |
| `/pricing` | PricingPage | Herkese açık |
| `/signup` | SignUpPage | Herkese açık |
| `/login` | LoginPage | Herkese açık |
| diğer tüm yollar | NotFoundPage | Herkese açık (`Switch` içindeki son rota) |

## Tasarım notları

- **Auth**
  - Token `token` anahtarıyla saklanır: "Remember me" ile `localStorage`'da, aksi halde `sessionStorage`'da. Önce `sessionStorage`'daki değer okunur (`src/store/tokenStorage.ts`).
  - İstekler `Authorization: Bearer <token>` gönderir. Saklanan, ham token'dır.
  - `verifyToken` açılışta bir kez çalışır. Kayıtlı token'ı yalnızca `/verify` `401` döndürdüğünde siler; ağ hatasından veya `5xx` yanıtından sonra token korunur ve bir sonraki yüklemede tekrar kontrol edilir.
  - Korumalı sayfalar yönlendirme kararı vermeden önce bu kontrolü bekler; böylece sayfa yenilemesi giriş yapmış kullanıcıyı `/login`'e göndermez.
- **Sepet**
  - Adetler 1 ile ürünün `stock` değeri arasında tutulur. Stoğu sıfır olan ürünler eklenmez. `stock` saklanmaya başlamadan önce kaydedilmiş sepet öğelerinde üst sınır yoktur; stokta son sözü backend söyler.
  - Sepet `localStorage`'da `cart` anahtarı altında `{ v: 1, items: [...] }` biçiminde saklanır. Farklı sürümdeki veya bozuk biçimli veri atılır, geçersiz öğeler ayıklanır.
  - Sepet bir kullanıcı hesabına bağlı olmadığı için çıkışta temizlenir.
- **Sipariş**
  - 1. adımda adres, 2. adımda kayıtlı bir kart seçilir ve CVV istenir.
  - `POST /order` gövdesi: `address_id`, `card_id`, `card_ccv` (baştaki sıfırlar korunsun diye string), `price` ve `products` (`product_id`, `count`, `detail`).
  - CVV yalnızca sipariş bileşeninin yerel state'inde yaşar. Başka bir kart seçildiğinde, seçili kart silindiğinde ve başarılı siparişten sonra temizlenir.
  - Frontend `price` gönderir, ancak backend toplamı kendisi hesaplar (aynı kargo kuralı: 29.99, 150'den itibaren ücretsiz) ve kendi değerini kaydeder. Farklı bir istemci fiyatı sunucuda yalnızca loglanır.
  - Başarılı siparişten sonra sepetten yalnızca sipariş edilen (seçili) ürünler çıkarılır.
- **Kartlar**: backend tam kart numarasını hiçbir zaman döndürmez, yalnızca `card_last4` döner. Kartlar `**** **** **** 1234` biçiminde gösterilir. Kart düzenlenirken numara alanı boş bırakılırsa mevcut numara korunur.

## Testler ve CI

`npm test`, Vitest ve happy-dom ile 6 dosyada 37 birim testi çalıştırır:

| Dosya | Test | Kapsam |
|---|---|---|
| `src/utils/slug.test.ts` | 6 | Türkçe karakter dönüşümü, boşluk ve noktalama işleme, cinsiyet slug'ları |
| `src/utils/card.test.ts` | 5 | Son dört hanenin alınması ve maskeli kart biçimi |
| `src/store/reducers/shoppingCartReducer.test.ts` | 10 | Sepete ekleme ve adetleri stok ve alt sınır içinde değiştirme |
| `src/store/tokenStorage.test.ts` | 6 | Seçilen depoya yazma, okuma önceliği, iki depoyu da temizleme |
| `src/store/cartStorage.test.ts` | 5 | Kaydet/yükle döngüsü; boş, yanlış sürümlü, bozuk ve kısmen geçersiz veri |
| `src/store/actions/clientActions.test.ts` | 5 | `verifyToken`: başarıda, `401`'de, `503`'te ve ağ hatalarında, kayıtlı token yokken |

Bileşen veya sayfa testi yok.

CI workflow'u (`.github/workflows/ci.yml`), `main`'e yapılan push'larda ve pull request'lerde şu adımlarla çalışır: checkout, npm cache ile Node 22, `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` ve `npm run build`.

## Dağıtım

- Frontend Vercel'de yayında (bkz. [Canlı demo](#canlı-demo)).
- `vercel.json`, her yolu `/index.html`'e gönderen tek bir rewrite içerir; böylece istemci tarafı rotalar yenilemede ve doğrudan bağlantılarda çalışır.
- Production build'i, herkese açık API adresini git'te takip edilen `.env.production` dosyasından okur.
- Backend Render'da çalışıyor. Backend'in CORS ayarı, yayındaki frontend adresine izin vermelidir.

## Bilinen sınırlamalar

- Kargo kuralı (29.99, 150'den itibaren ücretsiz) frontend'de iki yerde (`ShoppingCartPage.tsx`, `CreateOrderPage.tsx`) ve ayrıca backend'de tanımlı.
- Sepet kullanıcı hesabına değil tarayıcıya aittir. Adet sınırı için kullanılan stok değeri, ürünün sepete eklendiği andaki değerdir.
- Sipariş sayfasındaki "3D Secure" kutusu yalnızca görseldir; değeri siparişle gönderilmez.
- Header'daki arama ikonunun ve ürün detay sayfasındaki favori (kalp) ve hızlı bakış (göz) butonlarının bir işlevi yoktur.
- Mağaza sayfasında metin filtresi yoktur ve seçilen sıralama URL'de tutulmaz.
- Team, About, Pricing, Blog ve Contact sayfaları statik içerik barındırır; ekip fotoğrafları randomuser.me'den gelir. Ürün detay sayfasındaki yorumlar sekmesi sabit bir "Reviews (10)" etiketi gösterir.
- Footer'daki birkaç bağlantı `href="#"`'e gider.
- Başarısız bir ürün isteği yalnızca kısa bir hata mesajı gösterir, tekrar deneme seçeneği yoktur. Başarısız bir kategori isteği kullanıcıya gösterilmez; kategori menüsü ve kartları boş kalır.
- Yalnızca ikondan oluşan butonlarda `aria-label` var, ancak header'daki sepet aç/kapa öğeleri tıklama işleyicili `<div>` öğeleridir ve klavyeyle erişilemez.
- Bileşen veya sayfa testi yok.
- API Render'ın ücretsiz katmanında çalışır ve uykudan sonra geç yanıt verebilir.

## Yol haritası (planlanan)

- Bileşen ve uçtan uca (end-to-end) testler
- Mağaza sayfasında metin filtresi ve URL'de sıralama
- Ürün ve kategori istekleri için tekrar denemeli hata durumları
- Erişilebilirlik iyileştirmeleri, örneğin klavyeyle erişilebilir sepet aç/kapa öğeleri
- Sipariş öncesi sepet stoğunun sunucu tarafında doğrulanması
