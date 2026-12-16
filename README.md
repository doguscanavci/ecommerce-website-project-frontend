# Bandage E-Commerce Frontend

React and TypeScript single-page frontend for the Bandage e-commerce store; the REST API lives in a separate backend repository.

[![CI](https://github.com/doguscanavci/ecommerce-website-project-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/doguscanavci/ecommerce-website-project-frontend/actions/workflows/ci.yml)

English | [Türkçe](README.tr.md)

## Live demo

- Frontend: https://e-commerce-website-project-kappa.vercel.app
- Backend repository: https://github.com/doguscanavci/ecommerce-website-project-backend

The API runs on Render's free tier. It sleeps when idle, so the first request after a quiet period can take a while to respond.

## Features

- **Authentication**: sign up (customer or store role, with extra store fields), log in and log out. The token is kept in `localStorage` when "Remember me" is checked and in `sessionStorage` otherwise. On start-up the app verifies the stored token with `GET /verify`; the token is cleared only on a `401`, not on network errors or `5xx` responses. Requests carry `Authorization: Bearer <token>`.
- **Catalog**: categories in the header (women / men), product list per category with sorting and pagination (25 products per page).
- **Product detail**: image gallery, stock status, description tabs; out-of-stock products cannot be added to the cart.
- **Cart**: quantities are limited to 1 and the product's stock, items can be selected or deselected for checkout, and the cart is saved in `localStorage` so it survives a page reload. It is cleared on logout. Shipping is 29.99 and free for selected items totalling 150 or more.
- **Addresses and cards**: create, edit and delete saved addresses (all 81 Turkish provinces) and payment cards. The backend returns only the last four digits of a card number.
- **Checkout**: two steps, address then payment. The order is sent as `POST /order` with `address_id`, `card_id`, `card_ccv`, `price` and the selected products. The CVV is kept only in the checkout component's local state; it is not written to Redux, storage or the console.
- **Order history**: past orders with expandable details.
- **Route protection**: `/order` and `/orders` wait for the start-up token check and redirect to `/login` when the user is not signed in.
- **404 page** for unknown routes.
- **Code splitting**: every page except the home page is loaded with `React.lazy`.

## Tech stack

Versions are the ones installed from `package-lock.json`.

| Area | Library | Version |
|---|---|---|
| UI | React / React DOM | 19.2.6 |
| Language | TypeScript (`strict` mode) | 6.0.3 |
| Build tool | Vite | 8.4.4 |
| State | Redux / React Redux / Redux Thunk | 5.0.1 / 9.2.0 / 3.1.0 |
| State logging (development only) | Redux Logger | 3.0.6 |
| Routing | React Router DOM | 5.3.4 |
| HTTP | Axios | 1.22.0 |
| Styling | Tailwind CSS (via `@tailwindcss/postcss`) | 4.3.0 |
| Forms | React Hook Form | 7.76.0 |
| Notifications | React Toastify | 11.1.0 |
| Sliders | Swiper | 12.1.4 |
| Icons | Lucide React / React Icons | 1.16.0 / 5.6.0 |
| Avatars | md5 (Gravatar hash) | 2.3.0 |
| Tests | Vitest + happy-dom | 5.1.2 + 21.0.4 |
| Linting | ESLint / typescript-eslint | 10.17.0 / 8.74.0 |

## Project structure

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

## Getting started

### Prerequisites

- Node.js 22 (the version used by CI and the Dockerfile; Vite 8 requires `^20.19.0 || >=22.12.0`)
- npm

### Install and run

```bash
npm ci
cp .env.example .env
npm run dev
```

### Environment variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the backend API | `http://localhost:8080` (used when the variable is not set) |

`.env.example` contains the local default. `.env.production` is tracked in git and holds the public production API address used by `npm run build`. Other `.env` files are ignored by git.

### Scripts

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `vite` | Start the development server |
| `npm run build` | `vite build` | Build for production into `dist/` |
| `npm run preview` | `vite preview` | Serve the production build locally |
| `npm run lint` | `eslint .` | Lint the project |
| `npm run typecheck` | `tsc --noEmit` | Type-check without emitting files |
| `npm test` | `vitest run` | Run the unit tests once |

## Docker

The `Dockerfile` has two stages:

1. **Build** (`node:22-alpine`): installs dependencies with `npm ci` and runs `npm run build`. The API address is taken from the build argument `VITE_API_BASE_URL` and embedded in the bundle at build time; it defaults to the production backend on Render.
2. **Serve** (`nginx:1.27-alpine`): copies `dist/` and `nginx.conf` and listens on port 80. `nginx.conf` falls back to `index.html` (`try_files $uri $uri/ /index.html`) so client-side routes work on reload, and caches the hashed files under `/assets/` for one year.

```bash
# Build with the default (production) API address
docker build -t bandage-frontend .

# Or point the bundle at a local backend
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bandage-frontend .

# Run and open http://localhost:3000
docker run --rm -p 3000:80 bandage-frontend
```

## Routes

Routes are defined in `src/App.tsx`. Every page except the home page is loaded with `React.lazy`.

| Path | Page | Access |
|---|---|---|
| `/` | HomePage | Public |
| `/shop` | ShopPage | Public |
| `/shop/:gender/:categoryName/:categoryId` | ShopPage (filtered by category) | Public |
| `/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId` | ProductDetailPage | Public |
| `/blog` | BlogPage | Public |
| `/cart` | ShoppingCartPage | Public |
| `/order` | CreateOrderPage | Signed-in users (redirects to `/login`) |
| `/orders` | PreviousOrdersPage | Signed-in users (redirects to `/login`) |
| `/contact` | ContactPage | Public |
| `/team` | TeamPage | Public |
| `/about` | AboutPage | Public |
| `/pricing` | PricingPage | Public |
| `/signup` | SignUpPage | Public |
| `/login` | LoginPage | Public |
| any other path | NotFoundPage | Public (last route in the `Switch`) |

## Design notes

- **Auth**
  - The token is stored under the key `token`: in `localStorage` with "Remember me", otherwise in `sessionStorage`. The `sessionStorage` value is read first (`src/store/tokenStorage.ts`).
  - Requests send `Authorization: Bearer <token>`. The raw token is what gets stored.
  - `verifyToken` runs once on start-up. It removes the stored token only when `/verify` returns `401`; after a network error or a `5xx` response the token is kept and checked again on the next load.
  - Protected pages wait for this check before deciding to redirect, so a page reload does not send a signed-in user to `/login`.
- **Cart**
  - Quantities are kept between 1 and the product's `stock`. Products with zero stock are not added. Cart items saved before `stock` was stored have no upper limit; the backend has the final say on stock.
  - The cart is saved in `localStorage` under `cart` as `{ v: 1, items: [...] }`. Data with another version or a broken format is discarded, and invalid items are dropped.
  - The cart is not tied to a user account, so it is cleared on logout.
- **Checkout**
  - Step 1 selects an address, step 2 selects a saved card and asks for the CVV.
  - `POST /order` body: `address_id`, `card_id`, `card_ccv` (string, so leading zeros are kept), `price` and `products` (`product_id`, `count`, `detail`).
  - The CVV lives only in the checkout component's local state. It is cleared when another card is selected, when the selected card is deleted and after a successful order.
  - The frontend sends `price`, but the backend computes the total itself (same shipping rule: 29.99, free from 150) and stores its own value. A different client price is only logged on the server.
  - After a successful order only the ordered (selected) items are removed from the cart.
- **Cards**: the backend never returns the full card number, only `card_last4`. Cards are shown as `**** **** **** 1234`. When editing a card, the number field can be left empty to keep the existing one.

## Testing and CI

`npm test` runs 37 unit tests in 6 files with Vitest and happy-dom:

| File | Tests | Covers |
|---|---|---|
| `src/utils/slug.test.ts` | 6 | Turkish character mapping, whitespace and punctuation handling, gender slugs |
| `src/utils/card.test.ts` | 5 | Last-four extraction and masked card formatting |
| `src/store/reducers/shoppingCartReducer.test.ts` | 10 | Adding to cart and changing quantities within the stock and minimum limits |
| `src/store/tokenStorage.test.ts` | 6 | Writing to the selected storage, read priority, clearing both storages |
| `src/store/cartStorage.test.ts` | 5 | Save/load round trip, empty, wrong-version, corrupted and partially invalid data |
| `src/store/actions/clientActions.test.ts` | 5 | `verifyToken` on success, on `401`, on `503` and network errors, and without a stored token |

There are no component or page tests.

The CI workflow (`.github/workflows/ci.yml`) runs on pushes and pull requests to `main` with these steps: checkout, Node 22 with npm cache, `npm ci`, `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`.

## Deployment

- The frontend is deployed on Vercel (see [Live demo](#live-demo)).
- `vercel.json` contains a single rewrite that sends every path to `/index.html`, so client-side routes work on reload and direct links.
- The production build reads the public API address from `.env.production`, which is tracked in git.
- The backend runs on Render. Its CORS configuration must allow the deployed frontend origin.

## Known limitations

- The shipping rule (29.99, free from 150) is defined in two places in the frontend (`ShoppingCartPage.tsx`, `CreateOrderPage.tsx`) and again in the backend.
- The cart belongs to the browser, not to the user account. The stock value used for quantity limits is the one captured when the product was added to the cart.
- The "3D Secure" checkbox on the checkout page is visual only; its value is not sent with the order.
- The search icon in the header and the wishlist (heart) and quick view (eye) buttons on the product detail page have no action.
- The shop page has no text filter, and the selected sort order is not kept in the URL.
- The Team, About, Pricing, Blog and Contact pages contain static content; team photos come from randomuser.me. The reviews tab on the product detail page shows a fixed "Reviews (10)" label.
- Several footer links point to `href="#"`.
- A failed product request shows only a short error message with no retry. A failed category request is not shown to the user; the category menu and cards stay empty.
- Icon-only buttons have `aria-label` attributes, but the cart toggles in the header are `<div>` elements with click handlers and are not keyboard accessible.
- There are no component or page tests.
- The API runs on Render's free tier and can be slow to respond after sleeping.

## Roadmap (planned)

- Component and end-to-end tests
- Text filter and sort order in the URL on the shop page
- Error states with retry for product and category requests
- Accessibility improvements, such as keyboard-accessible cart toggles
- Server-side validation of cart stock before checkout
