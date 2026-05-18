import React from 'react';
import { Switch, Route } from 'react-router-dom';

import Header from './layout/Header';
import Footer from './layout/Footer';
import PageContent from './layout/PageContent';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-['Montserrat']">
      <Header />
      <PageContent>
        <Switch>
          <Route exact path="/">
            <HomePage />
          </Route>
          <Route exact path="/shop">
            <ShopPage />
          </Route>
          <Route path="/product/:id">
            <ProductDetailPage />
          </Route>
        </Switch>
      </PageContent>
      <Footer />
    </div>
  );
}

export default App;