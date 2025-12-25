"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "AutoDMB Logistics Platform",
    category: "Web Application",
    desc: "AutoDMB is an online logistics marketplace that connects shippers with verified carriers, streamlining cargo posting, load matching, real-time communication, and efficient freight booking for faster, transparent transportation across routes.",
    image:
      "/site/project/autodmb.jpg",
    link: "https://autodmb.com/",
  },
  {
    title: "ElectricPay",
    category: "Fintech Web Platform",
    desc: "ElectricPay is a secure global payments platform offering real-time transaction processing, digital wallets, and cross-border payment solutions with enterprise-grade security, transparency, and tracking for individuals and businesses worldwide.",
    image:
      "/site/project/electric-pay.jpg",
    link: "https://electricpay.in/",
  },
  {
    title: "Defenzelite IT Solutions",
    category: "IT & Software Services",
    desc: "Defenzelite delivers custom software development, AI solutions, automation, web and mobile applications, and digital transformation services with a focus on innovation, scalable technology, and business growth for global clients.",
    image:
      "/site/project/solution-it.jpg",
    link: "https://defenzelite.com/",
  },
  {
    title: "MS Physics Hub",
    category: "Educational Website",
    desc: "MS Physics Hub is an online education platform providing structured physics courses, detailed study material, practice questions, and exam-oriented preparation for school and competitive exam students.",
    image:
      "/site/project/blog-banner-Physics.jpg",
    link: "https://msphysicshub.com/",
  },
 {
  title: "Digital Shiksha",
  category: "Educational Dashboard",
  desc: "Digital Shiksha is an online learning platform that provides structured courses, student dashboards, progress tracking, and interactive educational resources, designed to make digital education simple, accessible, and user-friendly.",
  image: "/site/project/project4.jpg",
  link: "https://academy.defenzelite.com/",
},

  {
    title: "NewTap Platform",
    category: "Web Application",
    desc: "NewTap is a modern digital platform offering seamless user experiences through intuitive design, streamlined workflows, and scalable web solutions focused on performance, accessibility, and business growth across multiple use cases.",
    image:
      "/site/project/project3.jpg",
    link: "https://newtap.in/",
  },
  {
    title: "Le Foyer Realty",
    category: "Real Estate Website",
    desc: "Le Foyer Realty is a professional real estate platform showcasing premium residential and commercial properties with detailed listings, location insights, and a user-friendly interface designed to simplify property discovery and customer engagement.",
    image:
      "/site/project/property-dealing-services.png",
    link: "https://lefoyerrealty.com/",
  },
  {
    title: "Koyan The Vision",
    category: "Creative Agency Website",
    desc: "Koyan The Vision is a creative brand and digital studio showcasing visual storytelling, design innovation, and strategic branding solutions through a modern, visually rich website experience focused on identity, creativity, and impact.",
    image:
      "/site/project/donate-img.jpg",
    link: "https://koyanthevision.com/",
  },
  {
    title: "SoftTalk AI Voice Platform",
    category: "Web Application",
    desc: "SoftTalk offers AI-powered voice call automation that handles inbound and outbound calls with human-like interaction, 24/7 support, smart routing, and no-code setup to boost engagement, efficiency, and customer experience for businesses.",
    image:
      "/site/project/softtalk.jpg",
    link: "https://www.softtalk.in/",
  },
];

export default function MyProjects() {
  return (
    <section className="bg-[#f16543]/5 py-16 px-6"  id="projects">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-4 text-gray-900"
        >
          My <span className="text-[#f16543]">Projects</span>
        </motion.h2>
        <p className="text-gray-600 text-sm max-w-xl mx-auto">
          A selection of projects showcasing my skills in frontend development,
          UI design, and modern web technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -8 }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-xl transition block"
          >
            {/* Image Container with Layered Cutout Style */}
            <div className="relative mb-8">
              {/* Overlapping Shadow Layer */}
              <div className="absolute -top-3 left-4 right-4 h-full bg-red-800/30 rounded-3xl -z-10" />

              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Floating Arrow Button Cutout */}
                <div className="absolute bottom-0 right-0 bg-[#f1502a7a] p-4 rounded-tl-[2.5rem]">
                  <motion.div
                    whileHover={{ rotate: 45 }}
                    className="bg-[#f16543] p-3 rounded-full cursor-pointer shadow-lg flex items-center justify-center text-white"
                  >
                    <ArrowUpRight size={22} />
                  </motion.div>
                </div>
              </div>
            </div>
            {/* Title & Category Area */}
            <div className="">
              {/* Text */}
              <p className="text-[#f16543] text-xs font-semibold uppercase tracking-widest mb-1">
                {project.category}
              </p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {project.desc}
              </p>
            </div>
          </motion.a>
        ))}
      </div>

      {/* Bottom Button */}
      <div className="flex justify-center">
        <button className="bg-[#f16543] hover:bg-[#d85436] text-white px-10 py-3 rounded-full font-bold flex items-center gap-2 transition shadow-md">
          See All Projects <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
