import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home/Home';
import Products from './pages/Products/Products';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import Register from './pages/Register/Register';
import MyAccount from './pages/MyAccount/MyAccount';
import Blog from './pages/Blog/Blog';
import Contact from './pages/Contact/Contact';

// ============================================================================
// MAIN APPLICATION ROUTING
// - ProductGrid (/products) -> clicking card opens ProductDetail (/products/:slug)
// - Cart (/cart) -> clicking "Update Cart" opens Checkout (/checkout)
// - All routes share Layout (Navbar + Footer)
// ============================================================================
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:slug" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="register" element={<Register />} />
            <Route path="account" element={<MyAccount />} />
            <Route path="blog" element={<Blog />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
