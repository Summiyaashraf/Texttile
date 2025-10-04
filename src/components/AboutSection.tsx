"use client"
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="bg-gradient-to-r from-blue-100 via-white to-blue-50 py-24 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* Image with motion */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/prod1.jpeg" 
            alt="About Us"
            className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-full shadow-xl border-4 border-blue-200"
          />
        </motion.div>

        {/* Text with motion */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">
            About <span className="text-blue-600">Us</span>
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-4">
            <span className="font-semibold text-blue-700">USA Recycling Textile LLC</span> is a leading exporter of used clothing, shoes, and recycling materials.
          </p>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            We focus on <span className="text-blue-500 font-medium">quality sorting</span> and <span className="text-blue-500 font-medium">sustainable recycling</span> to serve global markets with <span className="font-semibold">trust</span> and <span className="font-semibold">efficiency</span>.
          </p>

          {/* Animated button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-lg transition"
          >
            Learn More
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
