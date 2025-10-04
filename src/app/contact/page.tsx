"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Printer } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[90px] bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen px-6 md:px-12 py-16">
        {/* Heading */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-2">
            Contact Us
          </h1>
          <div className="w-24 h-1 bg-red-500 rounded-full mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            Get in touch with us for business inquiries, partnerships, or general questions.  
            Our team will get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left side - Info cards */}
          <div className="space-y-6">
            {[
              { icon: <Phone size={28} />, title: "Phone", text: "(+1) 888-urtextile", color: "bg-blue-600" },
              { icon: <Printer size={28} />, title: "Fax", text: "(+1) 877-1118", color: "bg-red-600" },
              { icon: <Mail size={28} />, title: "Email", text: "usarecyclingtextile@gmail.com", color: "bg-blue-700" },
              { icon: <MapPin size={28} />, title: "Address", text: "Suite# 40-225, 4031 FM 1463 Road, Katy, TX 77494, USA", color: "bg-blue-800" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-white shadow-lg rounded-2xl p-6 flex items-start space-x-4 hover:shadow-xl transition cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
              >
                <div className={`${item.color} text-white p-3 rounded-lg`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-black">{item.title}</h3>
                  <p className="text-gray-700">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right side - Contact Form */}
          <motion.form
            className="bg-white shadow-xl rounded-2xl p-8 w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <h2 className="text-2xl font-semibold text-blue-800 mb-6">
              Send Us a Message
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Phone Input */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Message */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 w-full bg-blue-700 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </main>
      <Footer />
    </>
  );
}
