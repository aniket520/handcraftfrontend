// src/components/ProductDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import products from "./ProductData.jsx";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === parseInt(id));
  if (!product) return <p>Product not found.</p>;

  const handleOrderNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  const handleAddToCart = () => addToCart(product);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name} ${idx + 1}`}
              className="w-full rounded-2xl shadow-lg"
            />
          ))}
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-yellow-500 mb-2">⭐ {product.rating}</p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold">₹{product.price}</span>
            {product.oldPrice && (
              <span className="text-gray-400 line-through">₹{product.oldPrice}</span>
            )}
          </div>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 py-3 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition"
            >
              Add to Cart
            </button>
            <button
              onClick={handleOrderNow}
              className="flex-1 py-3 rounded-lg bg-amber-600 text-white hover:bg-amber-500 transition"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;