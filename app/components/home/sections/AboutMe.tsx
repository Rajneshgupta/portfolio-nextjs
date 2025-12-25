"use client";
import React from "react";
import { Download, Send } from "lucide-react";

export function AboutMe() {
  return (
    <section className="bg-white text-gray-800 pt-28 pb-20 px-6 overflow-hidden" id="about">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Left Image */}
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#f16543] rounded-full z-0" />
          <div className="absolute bottom-10 -right-4 w-12 h-12 bg-[#ffcc80] rounded-full z-0" />

          <div className="relative z-10 w-[250px] h-[250px] md:w-[350px] md:h-[350px] rounded-full border-4 border-[#f16543] p-2">
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-200 relative">
              {/* Experience Badge */}
              <div className="absolute top-10 right-0 bg-[#f16543] p-2 rounded-md shadow-xl z-20 text-center min-w-[100px]">
                <p className="text-2xl font-bold text-white">2.5</p>
                <p className="text-[10px] uppercase font-bold tracking-tight text-white">
                  Experience Years
                </p>
              </div>

              <img
                src="/site/profile/user2.png"
                alt="Rajnish Gupta"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 space-y-4">
          <span className="px-4 py-1 border border-gray-300 rounded-full text-xs font-medium text-gray-600">
            About Me
          </span>

          <h2 className="text-3xl md:text-5xl font-bold leading-[55px] pt-2 text-gray-900">
            Frontend Developer <br />
            <span className="text-[#f16543]">based in Seoni, India.</span>
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed max-w-lg">
            I am a motivated frontend developer with one year of experience,
            passionate about building dynamic and responsive web interfaces. I
            focus on clean UI, performance, and modern design.
          </p>

          {/* Info Grid */}
          <div className="bg-gray-100 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4 border border-gray-200">
            {[
              ["Name", "Rajnish Kumar Gupta"],
              ["Phone", "+91 8839029696"],
              ["Email", "rajneesh1997gupta@gmail.com"],
              ["Location", "Seoni, India"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[#f16543] text-sm font-semibold mb-1">
                  {label}:
                </p>
                <p className="text-gray-800 font-medium">{value}</p>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-[#f16543] hover:bg-[#d85436] px-8 py-3 rounded-full flex items-center gap-2 font-bold text-sm text-white transition shadow-md">
              Get Connected <Send size={16} />
            </button>

            <a
              href="/site/document/Rajnish_Resume.pdf"
              download
              className="border border-gray-300 hover:border-[#f16543] px-8 py-3 rounded-full flex items-center gap-2 font-bold text-sm text-gray-800 transition"
            >
              Download CV
              <Download size={16} className="text-[#f16543]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
