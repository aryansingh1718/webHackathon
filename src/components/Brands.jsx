import { useState, useEffect } from "react";
import brands from "../data/brands";

export default function Brands() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrent(prev => (prev + 1) % brands.length), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-900 text-white text-center">
      <h2 className="text-3xl font-bold mb-6 text-blue-400">Our Trusted Brands</h2>
      <div className="flex justify-center gap-12 items-center flex-wrap">
        {brands.map((brand, index) => (
          <div
            key={brand.id}
            className={`relative cursor-pointer px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
              current === index
                ? "border-blue-500 bg-gray-800 scale-105"
                : "border-gray-600 bg-gray-900"
            }`}
          >
            {brand.name}
            <button className="absolute top-10 left-1/2 -translate-x-1/2 hidden group-hover:block bg-blue-600 text-white px-3 py-1 rounded-lg shadow-lg">
              Meet Our Customers
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
