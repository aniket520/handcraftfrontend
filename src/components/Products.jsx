// src/components/Products.jsx
import React from "react";
import { Link } from "react-router-dom";
import products from "./ProductData.jsx";

function Products() {
  return (
    <section id="products" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-gray-500">
            Discover our most loved handcrafted wooden pieces
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300 group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="overflow-hidden rounded-t-2xl">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-72 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              </Link>

              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">
                  <Link to={`/product/${product.id}`} className="hover:text-amber-600">
                    {product.name}
                  </Link>
                </h3>

                <p className="text-sm text-yellow-500 mb-1">⭐ {product.rating}</p>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl font-bold">₹{product.price}</span>
                  {product.oldPrice && (
                    <span className="text-gray-400 line-through">₹{product.oldPrice}</span>
                  )}
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  Cash on Delivery • Local Delivery Available
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="w-full block text-center py-3 rounded-lg bg-black text-white hover:bg-gray-800 transition duration-300"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;