"use client";
import { Globe, CheckCircle, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function CompanyIntro() {
  const features = [
    {
      icon: <Globe size={36} className="text-white" />,
      title: "Global Network",
      description: "Supplying high-quality used clothing worldwide.",
      bg: "bg-blue-600",
    },
    {
      icon: <CheckCircle size={36} className="text-white" />,
      title: "Quality Sorting",
      description: "Sorted by market needs and export-ready packaging.",
      bg: "bg-red-500",
    },
    {
      icon: <Leaf size={36} className="text-white" />,
      title: "Sustainable Recycling",
      description: "Promoting eco-friendly textile reuse & zero waste.",
      bg: "bg-green-500",
    },
  ];

  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Decorative floating shapes */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-200 rounded-full opacity-20 filter blur-3xl"></div>
      <div className="absolute -bottom-20 -right-10 w-96 h-96 bg-blue-300 rounded-full opacity-20 filter blur-3xl"></div>

      {/* Heading & Paragraph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">
          Who We Are
        </h2>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          We are a USA-based textile recycling company operating globally from Houston and Karachi.
          Our products include used clothing, paired shoes, toys, linen bales, and wiping rags — exported
          to multiple markets including the USA, Africa, and Pakistan EPZ.
        </p>
      </motion.div>

      {/* Feature Cards */}
      <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row gap-10">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className={`flex-1 ${feature.bg} p-10 rounded-3xl shadow-2xl text-white cursor-pointer relative overflow-hidden`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
          >
            {/* Icon Circle */}
            <div className="w-16 h-16 flex items-center justify-center bg-white/20 rounded-full mb-6">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
            <p className="text-white/90">{feature.description}</p>
            {/* Decorative floating shape */}
            <div className="absolute -top-5 -right-5 w-24 h-24 bg-white/10 rounded-full filter blur-2xl"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
