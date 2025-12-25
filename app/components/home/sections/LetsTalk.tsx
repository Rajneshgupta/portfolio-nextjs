"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, X } from "lucide-react";

export default function LetsTalk() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mzzrdbqy", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
      }
    } catch (error) {
      console.error("Submission error", error);
    }
  };

  // 30 seconds timer to hide thank you message
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
      }, 1200000); // 30000ms = 30 seconds
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <section className="bg-white text-white py-24 px-6 min-h-screen flex items-center justify-center relative" id="contact">
      {/* --- Thank You Overlay --- */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-[#f7f7f7] border border-[#f16543]/30 p-8 rounded-[1.7rem] max-w-md w-full text-center relative shadow-2xl">
              <button
                onClick={() => setIsSubmitted(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-black"
              >
                <X size={20} />
              </button>

              <div className="bg-[#f16543]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-[#f16543]" />
              </div>

              <h3 className="text-3xl font-bold mb-4 text-gray-700">Thank You, Rajnish!</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Aapka message humein mil gaya hai. Main aapse jald hi contact
                karunga. Yeh message 30 seconds mein apne aap hat jayega.
              </p>

              {/* Progress bar for 30 seconds */}
              <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 30, ease: "linear" }}
                  className="bg-[#f16543] h-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Contact Details */}
        <motion.div className="space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
              Let's <span className="text-[#f16543]">Talk</span>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed max-w-md">
              Have a project in mind? reach out via form or my contact details
              below.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-red-50 p-6 rounded-2xl border border-gray-800/50">
              <div className="bg-[#f16543]/10 p-3 rounded-md text-[#f16543]">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-bold">Email</p>
                <p className="text-black">rajneesh1997gupta@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-red-50 p-6 rounded-2xl border border-gray-800/50">
              <div className="bg-[#f16543]/10 p-3 rounded-md text-[#f16543]">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-bold">Phone</p>
                <p className="text-black">+91 8839029696</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div className="border rounded-xl p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-12 md:col-span-6">
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter Name"
                  className="w-full border border-gray-800 text-gray-500 rounded-md px-4 py-3 text-sm focus:border-[#f16543] outline-none placeholder:text-gray-600"
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter Email"
                  className="w-full border border-gray-800 text-gray-500 rounded-md px-4 py-3 text-sm focus:border-[#f16543] outline-none placeholder:text-gray-600"
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  placeholder="Enter Phone Number"
                  className="w-full border border-gray-800 rounded-md px-4 py-3 text-sm focus:border-[#f16543] outline-none text-gray-500 placeholder:text-gray-600"
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <label className="block text-sm font-medium mb-2 text-gray-600">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter Subject"
                  className="w-full border border-gray-800 text-gray-500 rounded-md px-4 py-3 text-sm focus:border-[#f16543] outline-none placeholder:text-gray-600"
                />
              </div>
            <div className="col-span-12">
              <label className="block text-sm font-medium mb-2 text-gray-600">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Write message here"
                className="w-full border border-gray-800 text-gray-500 rounded-md px-4 py-3 text-sm focus:border-[#f16543] outline-none placeholder:text-gray-600 resize-none"
              ></textarea>
            </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#f16543] hover:bg-[#d85436] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all group"
            >
              Submit Now{" "}
              <Send
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
