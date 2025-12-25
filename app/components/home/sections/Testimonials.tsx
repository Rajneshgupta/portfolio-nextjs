"use client";
import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Amit Verma",
    role: "Product Manager, FinTech Startup",
    text:
      "Working with Rajneesh was an excellent experience. He delivered a clean, responsive UI with great attention to detail. Communication was smooth, and deadlines were always met."
  },
  {
    name: "Sarah Collins",
    role: "Founder, E-commerce Brand",
    text:
      "Rajneesh transformed our design concepts into a fast, user-friendly frontend. His understanding of UX and modern CSS made a noticeable difference in conversion rates."
  },
  {
    name: "Rahul Mehta",
    role: "CTO, SaaS Company",
    text:
      "Highly skilled frontend developer. The React components were well-structured, reusable, and performance-optimized. I would definitely recommend him for scalable web projects."
  }
];

export function Testimonials() {
  return (
    <section className="bg-[#f16543]/5 py-16 px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          What My <span className="text-[#f16543]">Clients Say</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Real feedback from clients highlighting quality, performance, and
          reliability in every project delivered.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((client, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition flex flex-col"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-[#f16543] text-[#f16543]"
                />
              ))}
            </div>

            {/* Profile */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                <img
                  src="/site/profile/item_image.png"
                />
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-lg text-gray-900 leading-tight">
                  {client.name}
                </h4>
                <p className="text-[#f16543] text-xs font-medium">
                  {client.role}
                </p>
              </div>

              <Quote size={32} className="text-[#f16543] opacity-70" />
            </div>

            {/* Text */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {client.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
