"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  Code2,
  Palette,
  Braces,
  Layers,
  Wind,
  GitBranch,
  Database,
  Cpu,
  LayoutGrid,
  LucideIcon,
} from "lucide-react";

/* ---------------- TYPES ---------------- */
type Skill = {
  name: string;
  desc: string;
  icon: LucideIcon;
};

/* ---------------- DATA ---------------- */
const skills: Skill[] = [
  {
    name: "HTML5",
    desc: "Semantic, accessible, and SEO-friendly markup for modern websites.",
    icon: Braces,
  },
  {
    name: "CSS3",
    desc: "Responsive layouts, animations, Flexbox, Grid, and modern UI styling.",
    icon: Palette,
  },
  {
    name: "Bootstrap",
    desc: "Rapid UI development using responsive grid and utility classes.",
    icon: LayoutGrid,
  },
  {
    name: "Tailwind CSS",
    desc: "Utility-first CSS for fast, scalable, and modern UI design.",
    icon: Wind,
  },
  {
    name: "JavaScript",
    desc: "Dynamic interactions, ES6+, DOM manipulation, and logic handling.",
    icon: Code2,
  },
  {
    name: "React.js",
    desc: "Component-based UI development with hooks and state management.",
    icon: Cpu,
  },
  {
    name: "Next.js",
    desc: "SSR, SSG, routing, API handling, and performance optimization.",
    icon: Layers,
  },
  {
    name: "Git & GitHub",
    desc: "Version control, collaboration, branching, and deployment workflows.",
    icon: GitBranch,
  },
  {
    name: "MySQL",
    desc: "Relational database design, queries, joins, and optimization.",
    icon: Database,
  },
];

/* ---------------- ANIMATION ---------------- */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ---------------- COMPONENT ---------------- */
export default function WorkSkill() {
  return (
    <section className="bg-[#f9f9f9] py-16 px-6 min-h-screen flex flex-col items-center" id="skill">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
          My Work <span className="text-[#f16543]">Skills</span>
        </h2>
        <p className="text-gray-600 text-base leading-relaxed">
          I specialize in building modern, responsive, and high-performance web
          applications using the latest frontend technologies and clean coding
          practices.
        </p>
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl w-full"
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-white border border-gray-300/50 rounded-xl p-6
                         flex flex-col items-center shadow-xl
                         hover:shadow-2xl transition"
            >
              <div className="mb-4 p-4 bg-gray-200/50 rounded-full">
                <Icon size={32} className="text-[#f16543]" />
              </div>

              <h3 className="text-lg font-semibold text-gray-700">
                {skill.name}
              </h3>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
