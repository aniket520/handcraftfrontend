// src/components/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

// 1️⃣ Create the context
const CartContext = createContext();

// 2️⃣ Custom hook to use cart
export const useCart = () => useContext(CartContext);

// 3️⃣ Provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};