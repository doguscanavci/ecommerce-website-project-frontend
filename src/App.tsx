import { lazy, Suspense, useEffect } from 'react';
import { Switch, Route } from 'react-router-dom';
import { useAppDispatch } from './store/hooks';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './layout/Header';
import Footer from './layout/Footer';
import PageContent from './layout/PageContent';

import HomePage from './pages/HomePage';

import { verifyToken } from './store/actions/clientActions';

// Ana sayfa ilk açılışta gerektiği için statik; diğer sayfalar ziyaret edilince ayrı chunk olarak yüklenir
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const ShoppingCartPage = lazy(() => import('./pages/ShoppingCartPage'));
const CreateOrderPage = lazy(() => import('./pages/CreateOrderPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const SignUpPage = lazy(() => import('./pages/SignUpPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const PreviousOrdersPage = lazy(() => import('./pages/PreviousOrdersPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(verifyToken());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col font-['Montserrat']">
     <Header />
      <PageContent>
        {/* Suspense, Switch'in DIŞINDA: Switch'in doğrudan çocukları Route kalmalı. Header/Footer etkilenmez. */}
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-[60vh]">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#23A6F0] border-t-transparent"></div>
            </div>
          }
        >
        <Switch>
          <Route exact path="/">
            <HomePage />
          </Route>
          <Route exact path="/shop">
            <ShopPage />
          </Route>
          <Route exact path="/shop/:gender/:categoryName/:categoryId">
            <ShopPage />
          </Route>
          <Route exact path="/blog">
            <BlogPage />
          </Route>
          <Route path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId">
            <ProductDetailPage />
          </Route>
          <Route path="/cart">
            <ShoppingCartPage />
          </Route>
          <Route path="/order">
            <CreateOrderPage />
          </Route>
          <Route path="/orders">
            <PreviousOrdersPage />
          </Route>
          <Route path="/contact">
            <ContactPage />
          </Route>
          <Route path="/team">
            <TeamPage />
          </Route>
          <Route path="/about">
            <AboutPage />
          </Route>
          <Route path="/pricing">
            <PricingPage />
          </Route>
          <Route path="/signup">
            <SignUpPage />
          </Route>
          <Route path="/login">
            <LoginPage />
          </Route>
          {/* path'siz Route her yolla eşleşir: en sonda kalmalı, yoksa sonraki rotaları gölgeler */}
          <Route>
            <NotFoundPage />
          </Route>
        </Switch>
        </Suspense>
      </PageContent>
      <Footer />
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;