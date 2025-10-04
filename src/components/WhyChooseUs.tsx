"use client";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Truck } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Award size={32} />,
      title: "Experience",
      description: "Over a decade of expertise in textile recycling and global exports.",
      color: "bg-yellow-400",
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Quality Control",
      description: "Each bale and product undergoes strict quality checks before dispatch.",
      color: "bg-red-400",
    },
    {
      icon: <Truck size={32} />,
      title: "Fast Delivery",
      description: "Reliable logistics and export channels ensure timely delivery worldwide.",
      color: "bg-green-400",
    },
  ];

  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-200 rounded-full opacity-20 mix-blend-multiply filter blur-3xl"></div>
      <div className="absolute -bottom-20 -right-10 w-96 h-96 bg-blue-300 rounded-full opacity-20 mix-blend-multiply filter blur-3xl"></div>

      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-center text-gray-800 mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Why Choose <span className="text-purple-700">Us?</span>
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="flex-1 bg-white/20 backdrop-blur-md border border-white/30 p-8 rounded-3xl shadow-2xl relative cursor-pointer overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
          >
            {/* Icon */}
            <div className={`w-16 h-16 flex items-center justify-center ${feature.color} rounded-full mb-6`}>
              {feature.icon}
            </div>

            <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
            <p className="text-gray-800 text-base md:text-lg">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
