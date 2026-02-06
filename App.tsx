import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import BestSellers from './pages/BestSellers';
import Product from './pages/Product';
import TrackOrder from './pages/TrackOrder';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import ThankYou from './pages/ThankYou';
import CartDrawer from './components/CartDrawer';

const App: React.FC = () => {
  return (
    <CurrencyProvider>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Header />
            <CartDrawer />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/best-sellers" element={<BestSellers />} />
                <Route path="/product/:id" element={<Product />} />
                <Route path="/track-order" element={<TrackOrder />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/thank-you" element={<ThankYou />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </CurrencyProvider>
  );
};

export default App;