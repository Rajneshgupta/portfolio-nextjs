"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  LucideIcon,
} from "lucide-react";

/* ------------------ TYPES ------------------ */
type ResumeCardProps = {
  title: string;
  subtitle: string;
  date: string;
  desc: string;
  type: "exp" | "edu";
  icon: LucideIcon;
};

/* ------------------ CARD ------------------ */
const ResumeCard: React.FC<ResumeCardProps> = ({
  title,
  subtitle,
  date,
  desc,
  icon: Icon,
  type,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group relative bg-white p-8 rounded-[2rem]
                 border border-gray-200 hover:border-[#f16543]/50
                 shadow-lg hover:shadow-xl transition-all overflow-hidden"
    >
      {/* Glow */}
      <div
        className="absolute -top-24 -right-24 w-48 h-48
                   bg-[#f16543]/10 rounded-full blur-3xl
                   group-hover:bg-[#f16543]/20 transition-all"
      />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div
            className={`p-4 rounded-2xl border border-gray-200
              ${
                type === "exp"
                  ? "bg-[#f16543]/10 text-[#f16543]"
                  : "bg-blue-500/10 text-blue-500"
              }`}
          >
            <Icon size={24} />
          </div>

          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em]
                       text-gray-500 bg-gray-100 px-3 py-1.5
                       rounded-full border border-gray-200
                       flex items-center gap-2"
          >
            <Calendar size={12} className="text-[#f16543]" />
            {date}
          </span>
        </div>

        <h4
          className="text-2xl font-bold text-gray-900 mb-2
                     group-hover:text-[#f16543] transition"
        >
          {title}
        </h4>

        <p className="text-[#f16543] font-semibold text-sm mb-4 uppercase">
          {subtitle}
        </p>

        <div
          className="w-12 h-1 bg-gradient-to-r from-[#f16543] to-transparent
                     rounded-full mb-6 group-hover:w-20 transition-all"
        />

        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

/* ------------------ PAGE ------------------ */
export default function ModernResume() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto relative text-gray-800">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f16543]/10 rounded-full blur-[120px] -z-10" />

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-[#f16543] font-bold text-sm uppercase tracking-[0.3em] block mb-4">
              Expertise Path
            </span>
            <h2 className="text-4xl font-black text-gray-900">
              Journey of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f16543] to-[#ffcc80]">
                Skills & Growth
              </span>
            </h2>
          </div>

          <p className="text-gray-600 max-w-xs text-sm leading-relaxed border-l border-gray-300 pl-6 italic">
            Transforming complex problems into elegant frontend solutions
            through continuous learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ResumeCard
            type="exp"
            icon={Briefcase}
            title="Frontend Developer"
            subtitle="Defenzlite Private Ltd."
            date="2023 - Present"
            desc="Developing high-performance React applications with a focus on clean UI and user experience."
          />

          <ResumeCard
            type="exp"
            icon={Briefcase}
            title="Web Designer"
            subtitle="Auxes IT Solution"
            date="2023"
            desc="Designed responsive layouts and branding assets using modern design tools."
          />

          <ResumeCard
            type="edu"
            icon={GraduationCap}
            title="B.S. Computer Science"
            subtitle="Radharaman College"
            date="2019 - 2022"
            desc="Focused on data structures, algorithms, and core software engineering concepts."
          />
        </div>
      </div>
    </section>
  );
}
