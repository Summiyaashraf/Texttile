"use client"; 
import { motion } from "framer-motion";

export default function ProductsSection() {
  const products = [
    { title: "Mix Rags", img: "/prod1.jpeg" },
    { title: "Used Shoes", img: "/prod2.jpeg" },
    { title: "Secondhand Clothes", img: "/prod3.jpeg" },
  ];

  return (
    <section id="products" className="py-16 bg-gray-50 px-6">
      {/* Heading */}
      <motion.h2
        className="text-3xl font-bold text-center text-blue-800 mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our Products
      </motion.h2>

      {/* Product Cards */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((p, i) => (
          <motion.div
            key={p.title}
            className="bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-black mb-2">{p.title}</h3>
              <p className="text-gray-600 text-sm">
                High-quality and carefully sorted materials ready for export.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
