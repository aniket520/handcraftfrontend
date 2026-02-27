// src/components/CartPage.jsx
import React from "react";
import { useCart } from "./CartContext.jsx";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // Handler for Proceed to Checkout
  const handleCheckout = () => {
    // Navigate to /order and pass cart data
    navigate("/order", { state: { cartItems, total } });
  };

  if (cartItems.length === 0)
    return (
      <div className="max-w-5xl mx-auto py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Your cart is empty 😢</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 inline-block py-3 px-6 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition"
        >
          Continue Shopping
        </button>
      </div>
    );

  return (
    <section className="max-w-5xl mx-auto py-24 px-6">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 border-b pb-4 last:border-b-0"
          >
            <img
              src={item.images[0]}
              alt={item.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-600">₹{item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center">
        <button
          onClick={clearCart}
          className="py-3 px-6 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
        >
          Clear Cart
        </button>

        <div className="text-right">
          <p className="text-lg font-semibold">Total: ₹{total}</p>
          <button
            onClick={handleCheckout}
            className="mt-2 py-3 px-6 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </section>
  );
}

export default CartPage;