// src/components/OrderForm.jsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderForm() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get cart data from state
  const { cartItems = [], total = 0 } = location.state || {};

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can handle payment or order submission here
    alert(`Thank you ${name}! Your order of ₹${total} has been placed.`);
    navigate("/"); // Redirect back to homepage after order
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-5xl mx-auto py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Your cart is empty 😢</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 inline-block py-3 px-6 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto py-24 px-6">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Cart Summary */}
        <div className="space-y-4 border p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Your Items</h2>
          {cartItems.map((item, idx) => (
            <div key={idx} className="flex justify-between">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
          <hr className="my-2" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Order Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border p-6 rounded-lg"
        >
          <h2 className="text-xl font-semibold mb-4">Your Details</h2>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded-lg"
          />
          <textarea
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            className="w-full p-3 border rounded-lg"
          />
          <button
            type="submit"
            className="w-full py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-500 transition"
          >
            Place Order
          </button>
        </form>
      </div>
    </section>
  );
}

export default OrderForm;