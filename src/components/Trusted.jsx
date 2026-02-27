import React from "react";

function Trusted() {
  const stats = [
    { id: 1, label: "Years of Craftsmanship", value: "25+" },
    { id: 2, label: "Happy Customers", value: "500+" },
    { id: 3, label: "Local Deliveries", value: "200+" },
    { id: 4, label: "Cash on Delivery", value: "Available" },
  ];

  return (
    <section className="py-16 bg-amber-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 text-amber-800">
          Why Our Customers Trust Us
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="bg-white rounded-2xl shadow-lg p-6">
              <p className="text-2xl font-bold text-amber-600 mb-2">{stat.value}</p>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trusted;