import React from "react";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext.jsx";

function Navbar() {
  const { cartItems } = useCart();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight text-gray-800">WoodCraft</h1>

        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <button onClick={() => scrollToSection("about")} className="hover:text-black transition">About</button>
          <button onClick={() => scrollToSection("products")} className="hover:text-black transition">Products</button>
          <button onClick={() => scrollToSection("contact")} className="hover:text-black transition">Contact</button>
        </nav>

        <Link to="/cart" className="relative cursor-pointer">
          <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-black transition" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default Navbar;