import React from "react";

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-[#1c1208] via-[#2b1a0f] to-[#1c1208] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 items-center gap-16">
        
        {/* LEFT SIDE */}
        <div>
          

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Handcrafted <br /> Wooden Art
          </h1>

          <p className="text-gray-300 text-lg mb-10 max-w-xl">
            Crafted with tradition and refined with passion. Each piece tells a story of timeless design and master craftsmanship.
          </p>

          {/* Smooth scroll button */}
          <button
            onClick={() => {
              const element = document.getElementById("products");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-amber-600 hover:bg-amber-500 px-8 py-3 rounded-full font-semibold transition duration-300 shadow-xl"
          >
            Explore Collection
          </button>

          <p className="mt-4 text-sm text-gray-400">
            Trusted by 500+ local customers • Cash on delivery available
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative">
          <img
            src="src/assets/Handcrafts.jpg"
            alt="Luxury Wooden Craft"
            className="rounded-3xl shadow-2xl"
          />
          <div className="absolute -z-10 top-10 left-10 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;