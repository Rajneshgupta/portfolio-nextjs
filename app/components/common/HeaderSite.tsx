"use client";
import React from "react";
import { ArrowUpRight } from "lucide-react";

export const HeaderSite = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();

    const element = document.getElementById(id);
    if (!element) return;

    const headerOffset = 120; // fixed header height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-full py-2.5 px-8 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <div className="bg-[#f16543] w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
            RK
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700">
          <a  href="#about"
            onClick={(e) => scrollToSection(e, "about")} className="hover:text-[#f16543]">
             About
          </a>
          <a href="#skill"
            onClick={(e) => scrollToSection(e, "skill")} className="hover:text-[#f16543]">
            Services
          </a>

          <a
            href="#projects"
            onClick={(e) => scrollToSection(e, "projects")}
            className="hover:text-[#f16543] cursor-pointer"
          >
            Project
          </a>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="hover:text-[#f16543]"
          >
            Contact
          </a>
        </div>

        <button className="bg-[#f16543] text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2">
          Let's Talk <ArrowUpRight size={16} />
        </button>
      </div>
    </nav>
  );
};
