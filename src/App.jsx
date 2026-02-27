import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Footer from "./components/Footer.jsx";
import Trusted from "./components/Trusted.jsx";
import { CartProvider } from "./components/CartContext.jsx";
import Cart from "./components/Cart.jsx";

function HomePage() {
  return (
    <>
      <Hero />
      <Trusted />
      <Products />
      <WhyChooseUs />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;