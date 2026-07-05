"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Cpu, Layers, Activity, ShieldCheck } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: React.ReactNode;
  accent: string;
  year: string;
}

export default function Projects() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const projectsList: Project[] = [
    {
      id: 1,
      title: "Aetheria OS",
      category: "Spatial UI Prototype",
      description: "A gorgeous spatial operating system prototype exploring complex glassmorphic layering, 3D fluid layouts, and responsive desktop-class canvas gestures.",
      tech: ["Next.js", "WebGL", "Tailwind CSS", "Three.js"],
      icon: <Layers className="w-5 h-5" />,
      accent: "from-blue-500/20 to-teal-500/20",
      year: "2026",
    },
    {
      id: 2,
      title: "Chronos Timeline",
      category: "Interactive Milestones",
      description: "A hardware-accelerated 2D canvas timeline tracing humanity's scientific breakthroughs. Supports smooth scrub zooms, search, and dynamic timeline shifts.",
      tech: ["TypeScript", "HTML5 Canvas", "Framer Motion", "GSAP"],
      icon: <Activity className="w-5 h-5" />,
      accent: "from-amber-500/20 to-orange-500/20",
      year: "2025",
    },
    {
      id: 3,
      title: "Fluida Library",
      category: "Creative Simulation",
      description: "Ultra-high-performance 2D fluid simulation library specifically optimized for overlaying interactive canvas effects without lowering UI main thread speeds.",
      tech: ["WebGL Shaders", "Raw JS", "GLSL", "C++ WASM"],
      icon: <Cpu className="w-5 h-5" />,
      accent: "from-purple-500/20 to-pink-500/20",
      year: "2025",
    },
    {
      id: 4,
      title: "Vespera Studio",
      category: "Luxury eCommerce",
      description: "An immersive digital storefront featuring tailor-made WebGL product shaders, custom mesh loaders, and seamless transition states.",
      tech: ["React Three Fiber", "Next.js", "Tailwind", "GLSL Shaders"],
      icon: <ShieldCheck className="w-5 h-5" />,
      accent: "from-emerald-500/20 to-emerald-800/20",
      year: "2026",
    },
  ];

  return (
    <section id="work-grid" className="relative w-full min-h-screen py-32 px-6 md:px-24 bg-[#121212] overflow-hidden z-20">
      {/* Background Floating Orbs */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-purple-500/5 to-transparent blur-3xl -top-40 -left-40 animate-float-1 pointer-events-none" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-500/5 to-transparent blur-3xl -bottom-40 -right-40 animate-float-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.5, y: 0 }}
              viewport={{ once: true }}
              className="font-mono text-xs tracking-[0.4em] uppercase text-white/50 block mb-4"
            >
              Curated Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display font-bold text-4xl md:text-7xl tracking-tight text-white uppercase"
            >
              Selected Projects
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-light max-w-sm text-sm leading-relaxed"
          >
            A compilation of premium, pixel-perfect platforms showcasing clean engineering and creative graphics pipelines.
          </motion.p>
        </div>

        {/* Asymmetrical Assembled Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projectsList.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col justify-between ${
                  isEven ? "md:translate-y-0" : "md:translate-y-16"
                }`}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Glow Backdrop */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    project.accent
                  } opacity-0 transition-opacity duration-700 blur-2xl rounded-2xl pointer-events-none ${
                    hoveredCard === project.id ? "opacity-100" : ""
                  }`}
                />

                {/* Glassmorphic Project Card */}
                <div className="glass-card rounded-2xl p-8 md:p-10 flex flex-col justify-between h-full min-h-[420px] relative z-10 overflow-hidden cursor-pointer group">
                  {/* Subtle Shifting Line Accent */}
                  <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  {/* Upper Row: Icon, Year */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[var(--accent)] group-hover:scale-110 transition-transform duration-300">
                      {project.icon}
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-white/30 border border-white/5 rounded-full px-3 py-1 bg-white/2">
                      {project.year}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--accent)] font-semibold mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-2xl md:text-3xl text-white group-hover:text-[var(--accent)] transition-colors duration-300 uppercase mb-4 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-white/50 text-sm font-light leading-relaxed mb-8">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer Row: Tech tags & Action arrow */}
                  <div className="border-t border-white/5 pt-6 flex flex-wrap items-center justify-between gap-4 mt-auto">
                    <div className="flex flex-wrap gap-2 max-w-[80%]">
                      {project.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="font-mono text-[9px] text-white/30 bg-white/2 border border-white/5 rounded px-2 py-0.5"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                    <div className="text-white/40 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Link below projects */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-40 text-center flex flex-col items-center"
        >
          <p className="font-sans text-white/40 font-light text-sm mb-6 max-w-xs">
            Want to see more experimentation?
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-8 py-3.5 overflow-hidden rounded-full font-mono text-[11px] font-bold tracking-[0.2em] uppercase border border-white/15 text-white transition-all duration-300 hover:border-white/40"
          >
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300" />
            View Github Repository
          </a>
        </motion.div>
      </div>
    </section>
  );
}
