# E-Commerce Website — Full-Stack React Project

## English

### Task: Workintech Full-Stack E-Commerce Project

### Task Description

As a capstone project for the **Workintech Full-Stack Bootcamp**, I built a fully functional e-commerce web application from scratch. The project covers the complete shopping flow — from browsing products and filtering by category to user authentication, cart management, address/payment handling, and order placement. The application communicates with a REST API backend and manages global state with Redux.

### Technical Requirements:

- **React 19** with Vite for fast development and builds
- **React Router v5** for client-side routing with dynamic and protected routes
- **Redux (Vanilla)** with Thunk middleware for async API operations and Logger for debugging
- **Tailwind CSS** for responsive, mobile-first styling with no custom CSS files
- **Axios** with a configured instance for all API communication
- **React Hook Form** for form validation (signup, login, address, card forms)
- **React Toastify** for user-friendly notification messages
- **Swiper.js** for hero and product sliders
- **Gravatar (md5)** for user avatar display

### Completed Tasks (T01–T23):

- **T01:** Project setup — Vite, React, Redux, Router v5, Tailwind, Axios, deployment to Vercel
- **T02:** Home Page — Hero slider (Swiper.js), Editor's Pick, Bestseller Products, CTA Banner, Featured Posts
- **T03:** Shop Page — Product grid/list view toggle, category cards with images
- **T04:** Product Detail Page — Image slider, tabs (description/additional/reviews), bestseller section
- **T05:** Contact Page — Hero section with social media links
- **T06:** Team Page — Team member cards with photos and social links
- **T07:** About Page — Custom header, stats section, video thumbnail, team cards, brand logos, CTA
- **T07b:** Pricing Page — Monthly/Yearly toggle, pricing cards, FAQs, brand logos
- **T08:** Sign Up Form — Role-based form (Customer/Store), conditional store fields, regex validation, API integration
- **T09:** Redux Store — Client, Product, and ShoppingCart reducers with action creators and thunk middleware
- **T10:** Login Form — Email/password auth, remember me with localStorage, Gravatar avatar, toast notifications
- **T11:** Auto-Login — Token verification on app start, token renewal from /verify endpoint
- **T12:** Fetch Categories — Category dropdown in header (Kadın/Erkek columns), dynamic shop routes
- **T13:** Fetch Products — Thunk action with loading spinner, product list in store
- **T14:** Query Parameters — Category filter from URL, sort select, text filter input, combined query params
- **T15:** Pagination — Smart page number display with ellipsis, limit/offset API integration
- **T16:** Product Detail — Fetch single product by ID, image gallery, product specs, back navigation
- **T17:** Add to Cart — Redux cart with count increment for duplicate products
- **T18:** Shopping Cart Page — Data table with checkbox select, quantity controls, remove, order summary
- **T19:** Order Summary — Shipping cost calculation, free shipping discount ($150+), grand total
- **T20:** Create Order — Address CRUD (GET/POST/PUT/DELETE), protected routing, city dropdown (81 provinces)
- **T21:** Credit Card — Card CRUD (GET/POST/PUT/DELETE), masked card numbers, CVV input
- **T22:** Complete Order — POST /order with full payload, congratulations screen, cart reset
- **T23:** Previous Orders — Order history with collapsible detail panels, user dropdown menu in header

### My Learning Journey & Reflection

**State Management Architecture:** Building Redux from scratch (without RTK) taught me the core concepts — actions, reducers, thunks, and middleware. Understanding the data flow from component → dispatch → action → reducer → store → re-render became second nature through this project.

**API Integration Patterns:** Working with a real backend API taught me practical lessons about Content-Type headers, token-based authentication, query parameter construction, and handling various response formats. The Postman testing workflow before implementation became an essential habit.

**Protected Routing & Auth Flow:** Implementing the full authentication cycle — signup, login, token storage, auto-login on refresh, and protected routes — gave me a deep understanding of how real-world applications handle user sessions.

**Component Architecture:** Organizing the project into layout components (Header, Footer, PageContent), page components, and reusable components (ProductCard, OrderSummary) taught me how to think in terms of composition and reusability.

**Debugging & Problem Solving:** From Content-Type header issues causing 401 errors to ESLint rules about hooks ordering, each bug became a learning opportunity. The most valuable skill I developed was reading error messages carefully and understanding the "why" behind each fix.

### Tech Stack

- React 19 (Vite)
- React Router v5
- Redux + Redux Thunk + Redux Logger
- Tailwind CSS
- Axios (configured instance)
- React Hook Form
- React Toastify
- Swiper.js
- Gravatar (md5)
- Lucide React (icons)
- React Icons (brand logos)

### Project Structure

```
src/
├── api/
│   └── axiosInstance.js          # Axios config with baseURL and Content-Type
├── components/
│   └── ProductCard.jsx           # Reusable product card with category-based URL
├── layout/
│   ├── Header.jsx                # Navigation, shop dropdown, cart dropdown, user menu
│   ├── Footer.jsx                # Link columns, email subscribe, social icons
│   └── PageContent.jsx           # Main content wrapper
├── pages/
│   ├── HomePage.jsx              # Hero slider, editor's pick, bestsellers, CTA, posts
│   ├── ShopPage.jsx              # Categories, filter/sort, product grid/list, pagination
│   ├── ProductDetailPage.jsx     # Product images, info, tabs, bestsellers
│   ├── ShoppingCartPage.jsx      # Cart table, quantity controls, order summary
│   ├── CreateOrderPage.jsx       # Step 1: Address, Step 2: Card, order completion
│   ├── PreviousOrdersPage.jsx    # Order history with collapsible details
│   ├── SignUpPage.jsx            # Registration with role-based fields
│   ├── LoginPage.jsx             # Email/password auth with remember me
│   ├── AboutPage.jsx             # Company info, stats, team, video
│   ├── PricingPage.jsx           # Pricing plans with monthly/yearly toggle
│   ├── ContactPage.jsx           # Contact hero with social links
│   └── TeamPage.jsx              # Team members grid
├── store/
│   ├── store.js                  # Redux store with thunk + logger middleware
│   ├── actions/
│   │   ├── clientActions.js      # Login, logout, verify token, fetch roles
│   │   ├── productActions.js     # Fetch products, categories, product detail
│   │   └── shoppingCartActions.js # Cart CRUD, payment, address actions
│   └── reducers/
│       ├── clientReducer.js      # User, roles, theme, language state
│       ├── productReducer.js     # Products, categories, pagination, detail state
│       └── shoppingCartReducer.js # Cart items, payment, address state
└── App.jsx                       # Root component with routing and auto-login
```

### API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /roles | Fetch user roles |
| POST | /signup | Register new user |
| POST | /login | User authentication |
| GET | /verify | Token verification & renewal |
| GET | /categories | Fetch product categories |
| GET | /products | Fetch products with query params |
| GET | /products/:id | Fetch single product detail |
| GET | /user/address | Get saved addresses |
| POST | /user/address | Add new address |
| PUT | /user/address | Update address |
| DELETE | /user/address/:id | Delete address |
| GET | /user/card | Get saved cards |
| POST | /user/card | Add new card |
| PUT | /user/card | Update card |
| DELETE | /user/card/:id | Delete card |
| POST | /order | Create order |
| GET | /order | Get previous orders |

---

## Türkçe

### Görev: Workintech Full-Stack E-Ticaret Projesi

### Görev Tanımı

**Workintech Full-Stack Bootcamp** bitirme projesi olarak, sıfırdan tam fonksiyonlu bir e-ticaret web uygulaması geliştirdim. Proje, ürün listeleme ve kategori filtrelemeden kullanıcı kimlik doğrulama, sepet yönetimi, adres/ödeme işlemlerine ve sipariş oluşturmaya kadar tüm alışveriş akışını kapsıyor. Uygulama, bir REST API backend ile iletişim kuruyor ve global state yönetimini Redux ile gerçekleştiriyor.

### Teknik Gereksinimler:

- **React 19** ve Vite ile hızlı geliştirme ortamı
- **React Router v5** ile dinamik ve korumalı route'lar
- **Redux (Vanilla)** — Thunk middleware ile asenkron API işlemleri, Logger ile debugging
- **Tailwind CSS** ile responsive, mobil öncelikli tasarım
- **Axios** ile yapılandırılmış API iletişimi
- **React Hook Form** ile form doğrulama (kayıt, giriş, adres, kart formları)
- **React Toastify** ile kullanıcı dostu bildirimler
- **Swiper.js** ile slider bileşenleri
- **Gravatar (md5)** ile kullanıcı avatarı

### Tamamlanan Görevler (T01–T23):

- **T01:** Proje kurulumu — Vite, React, Redux, Router v5, Tailwind, Axios, Vercel deploy
- **T02:** Ana Sayfa — Hero slider (Swiper.js), Editör Seçimi, Çok Satanlar, CTA Banner, Blog Yazıları
- **T03:** Mağaza Sayfası — Grid/liste görünüm değiştirme, kategori kartları
- **T04:** Ürün Detay Sayfası — Görsel slider, sekmeler (açıklama/ek bilgi/yorumlar)
- **T05:** İletişim Sayfası — Sosyal medya linkleri ile hero bölümü
- **T06:** Ekip Sayfası — Ekip üyesi kartları
- **T07:** Hakkımızda Sayfası — İstatistikler, video, ekip, marka logoları, CTA
- **T07b:** Fiyatlandırma Sayfası — Aylık/Yıllık geçiş, fiyat kartları, SSS
- **T08:** Kayıt Formu — Rol bazlı form (Müşteri/Mağaza), koşullu alanlar, regex doğrulama
- **T09:** Redux Store — Client, Product, ShoppingCart reducer'ları ve thunk middleware
- **T10:** Giriş Formu — Email/şifre doğrulama, beni hatırla, Gravatar avatarı
- **T11:** Otomatik Giriş — Uygulama başlangıcında token doğrulama ve yenileme
- **T12:** Kategoriler — Header'da Kadın/Erkek dropdown menüsü, dinamik shop route'ları
- **T13:** Ürün Listeleme — Thunk action ile yükleme spinner'ı, store'a ürün kaydetme
- **T14:** Sorgu Parametreleri — URL'den kategori filtresi, sıralama, metin filtresi
- **T15:** Sayfalama — Akıllı sayfa numaraları, limit/offset API entegrasyonu
- **T16:** Ürün Detayı — ID ile tek ürün çekme, görsel galeri, ürün özellikleri
- **T17:** Sepete Ekleme — Redux cart'ta aynı ürün için sayı artırma
- **T18:** Sepet Sayfası — Checkbox seçim, adet kontrolü, silme, sipariş özeti
- **T19:** Sipariş Özeti — Kargo hesaplama, ücretsiz kargo indirimi ($150+), genel toplam
- **T20:** Sipariş Oluşturma — Adres CRUD işlemleri, korumalı route, 81 il dropdown'u
- **T21:** Kredi Kartı — Kart CRUD işlemleri, maskeli kart numaraları, CVV girişi
- **T22:** Siparişi Tamamlama — POST /order, tebrik ekranı, sepet sıfırlama
- **T23:** Önceki Siparişler — Sipariş geçmişi, açılır detay panelleri, header'da kullanıcı menüsü

### Gelişim Süreci ve Notlarım

**State Yönetimi Mimarisi:** Redux'ı RTK kullanmadan sıfırdan kurmak, temel kavramları — action'lar, reducer'lar, thunk'lar ve middleware — derinlemesine öğrenmemi sağladı. Component'ten dispatch'e, action'dan reducer'a, store'dan yeniden render'a kadar olan veri akışını bu proje sayesinde içselleştirdim.

**API Entegrasyon Kalıpları:** Gerçek bir backend API ile çalışmak bana Content-Type header'ları, token tabanlı kimlik doğrulama, query parameter oluşturma ve farklı response formatlarını işleme konularında pratik dersler verdi. Uygulamadan önce Postman ile test etme alışkanlığı vazgeçilmez bir iş akışı haline geldi.

**Korumalı Route'lar ve Auth Akışı:** Tam kimlik doğrulama döngüsünü — kayıt, giriş, token saklama, sayfa yenilemede otomatik giriş ve korumalı route'lar — uygulamak, gerçek dünya uygulamalarının kullanıcı oturumlarını nasıl yönettiğini derinlemesine anlamamı sağladı.

**Component Mimarisi:** Projeyi layout bileşenleri (Header, Footer, PageContent), sayfa bileşenleri ve yeniden kullanılabilir bileşenler (ProductCard, OrderSummary) olarak organize etmek, kompozisyon ve yeniden kullanılabilirlik açısından düşünmeyi öğretti.

**Debugging ve Problem Çözme:** Content-Type header eksikliğinden kaynaklanan 401 hatalarından, ESLint'in hook sıralama kurallarına kadar her hata bir öğrenme fırsatı oldu. Geliştirdiğim en değerli beceri, hata mesajlarını dikkatli okumak ve her düzeltmenin arkasındaki "neden"i anlamak oldu.

### Kullanılan Teknolojiler

- React 19 (Vite)
- React Router v5
- Redux + Redux Thunk + Redux Logger
- Tailwind CSS
- Axios (yapılandırılmış instance)
- React Hook Form
- React Toastify
- Swiper.js
- Gravatar (md5)
- Lucide React (ikonlar)
- React Icons (marka logoları)