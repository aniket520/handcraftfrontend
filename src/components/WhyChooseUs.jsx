import React from "react";

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold mb-6 text-gray-800">
      Why Choose WoodCraft?
    </h2>
    <p className="text-gray-600 max-w-2xl mx-auto mb-16">
      We create handcrafted wooden pieces that combine tradition,
      craftsmanship, and modern elegance.
    </p>

    <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
      <div className="group p-8 rounded-2xl shadow-md bg-gradient-to-tr from-amber-50 to-white hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300">
        <div className="text-4xl mb-4 text-amber-500 group-hover:scale-110 transition-transform duration-300">
          🌳
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
          Premium Materials
        </h3>
        <p className="text-gray-600">
          We use only the highest quality sustainably sourced wood.
        </p>
      </div>

      <div className="group p-8 rounded-2xl shadow-md bg-gradient-to-tr from-amber-50 to-white hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300">
        <div className="text-4xl mb-4 text-amber-500 group-hover:scale-110 transition-transform duration-300">
          🛠️
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
          Handcrafted Excellence
        </h3>
        <p className="text-gray-600">
          Every product is carefully handmade by skilled artisans.
        </p>
      </div>

      <div className="group p-8 rounded-2xl shadow-md bg-gradient-to-tr from-amber-50 to-white hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300">
        <div className="text-4xl mb-4 text-amber-500 group-hover:scale-110 transition-transform duration-300">
          🚚
        </div>
        <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
          Fast Delivery
        </h3>
        <p className="text-gray-600">
          Safe packaging and fast delivery across the country.
        </p>
      </div>
    </div>
  </div>
</section>
  );
}

export default WhyChooseUs;