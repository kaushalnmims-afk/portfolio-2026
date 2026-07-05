"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight, Mail, Phone, X, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const sonalImages = [
  "IMG_20181012_123328.jpg",
  "IMG_20220217_134017.jpg",
  "IMG_20220218_164635.jpg",
  "IMG_20220221_110517.jpg",
  "IMG_20220221_114118.jpg",
  "IMG_20220302_125819.jpg"
];

const samkitImages = [
  "IMG_20191208_164027.jpg",
  "IMG_20191211_093320.jpg",
  "IMG_20191212_114354.jpg",
  "IMG_20200104_173614.jpg",
  "IMG_20210121_163920.jpg"
];

export default function PortfolioSections() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [sonalIndex, setSonalIndex] = useState(0);
  const [samkitIndex, setSamkitIndex] = useState(0);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const bgGlow = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(37,99,235,0.08), transparent 80%)`;

  return (
    <div className="relative w-full bg-[#121212]">
      <motion.div 
        className="pointer-events-none fixed inset-0 z-30 mix-blend-screen"
        style={{ background: bgGlow }}
      />
      {/* Portfolio Projects Section */}
      <section className="relative w-full pt-8 pb-16 px-6 md:px-12 z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6">
              Projects
            </h2>
            <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto uppercase tracking-[0.2em] font-light">
              Examples of my work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setSelectedProject("sonal")}
              className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-[#1a1a1a] mb-8"
            >
              <div className="w-full aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/projects/sonal.jpeg"
                  alt="Sonal Construction"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/40 to-transparent transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2 block">
                  Site Execution
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Sonal Construction - Commercial Building
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  Managed day-to-day operations, QA/QC, scheduling, and health/safety for a major commercial block.
                </p>
                <div className="flex items-center text-white/60 text-sm font-medium hover:text-white transition-colors">
                  View Details <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setSelectedProject("samkit")}
              className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/10 bg-[#1a1a1a] mb-8"
            >
              <div className="w-full aspect-[4/3] relative overflow-hidden">
                <Image
                  src="/projects/samkit.jpeg"
                  alt="Samkit Engineers"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/90 via-[#121212]/40 to-transparent transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-8 transform transition-transform duration-300 group-hover:-translate-y-2">
                <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-2 block">
                  Project Coordination
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Samkit Engineers - Industrial Plant
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  Coordinated MEP and structural teams for a 50,000 sq ft industrial facility.
                </p>
                <div className="flex items-center text-white/60 text-sm font-medium hover:text-white transition-colors">
                  View Details <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      {/* Experience Section */}
      <section className="relative w-full pt-16 pb-12 px-6 md:px-12 z-20 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h3 className="text-5xl md:text-7xl font-bold tracking-tighter mb-12 text-center text-white drop-shadow-lg">
              Experience
            </h3>
            <div className="relative flex flex-col items-center w-full pb-8">
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute border-r-2 border-blue-600/30 left-1/2 -translate-x-1/2 shadow-[0_0_15px_rgba(37,99,235,0.3)]" 
              />

              {/* Experience Timeline Map */}
              {[
                {
                  date: "Aug 2024 – Present",
                  role: "Casual Labour",
                  company: "Daracon Group",
                  location: "Australia",
                },
                {
                  date: "Mar 2022 – Feb 2024",
                  role: "Project Co-ordinator",
                  company: "Sonal Construction",
                  location: "Industrial & Residential Construction Projects",
                },
                {
                  date: "Nov 2019 – Dec 2021",
                  role: "Project Associate",
                  company: "Samkit Engineers",
                  location: "Government Infrastructure & Public Works Projects",
                },
                {
                  date: "Jun 2016 – Sep 2016",
                  role: "Project Management Intern",
                  company: "A&O Realty",
                },
                {
                  date: "Apr 2016 – Jun 2016",
                  role: "Sales & Marketing Intern",
                  company: "Massblurb Pvt. Ltd.",
                },
                {
                  date: "May 2015 – Jul 2015",
                  role: "Engineering Intern",
                  company: "Rajgreen Infrastructure",
                },
              ].map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative w-full md:w-8/12 lg:w-7/12 flex flex-col items-center mb-4 group"
                >
                  <div className="z-20 w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.6)] mb-3 group-hover:scale-125 transition-transform duration-300" />
                  <div className="w-full rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-4 md:p-6 text-center transition-all duration-300 hover:bg-white/[0.04] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] focus:outline-none">
                    <p className="text-xs md:text-sm text-blue-400 font-medium mb-2 tracking-wide uppercase">
                      {job.date}
                    </p>
                    <h4 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {job.role}
                    </h4>
                    <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-3 text-white/60 text-sm md:text-base">
                      <span className="font-medium text-white/90">{job.company}</span>
                    </div>
                    {job.location && (
                      <p className="text-white/40 text-xs mt-2">{job.location}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-0">
            <div className="space-y-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-6"
              >
                <h3 className="text-3xl font-bold tracking-tighter mb-4 text-white relative inline-block self-start">
                  Education
                  <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-blue-600 rounded-full" />
                </h3>
                {[
                  {
                    university: "University of Newcastle",
                    degree: "Master of Professional Engineering (Civil Engineering)",
                    years: "2024 – 2025",
                    bullets: [
                      "Reinforced concrete flat slab design for residential-commercial building",
                      "Four-pile pedestrian bridge foundation design",
                      "Structural analysis, detailing, and serviceability assessment"
                    ]
                  },
                  {
                    university: "Narsee Monjee Institute of Management Studies (NMIMS)",
                    degree: "MBA (Tech.) – Operations, Project & Infrastructure Management",
                    years: "2012 – 2017",
                    bullets: [
                      "Project management, procurement, contracts, and infrastructure planning",
                      "Operations, finance, supply chain, and quality management",
                      "Leadership, strategy, and business analytics"
                    ]
                  },
                  {
                    university: "Narsee Monjee Institute of Management Studies (NMIMS)",
                    degree: "Bachelor of Technology – Civil Engineering",
                    years: "2012 – 2017",
                    bullets: [
                      "Structural, geotechnical, transportation, and environmental engineering",
                      "RCC and steel design, surveying, hydraulics, and construction materials",
                      "Engineering drawing and building design exposure"
                    ]
                  }
                ].map((edu, idx) => (
                  <div key={idx} className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent p-6 hover:border-white/20 transition-all duration-300">
                    <h4 className="text-xl font-bold text-white mb-1">
                      {edu.university}
                    </h4>
                    <p className="text-blue-400 font-medium text-sm md:text-base mb-2">
                      {edu.degree}
                    </p>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-4">{edu.years}</p>
                    <ul className="space-y-2 text-white/60 text-sm">
                      {edu.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="text-blue-500 mt-0.5">•</span>
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                  Tools / Software
                  <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-blue-500 rounded-full" />
                </h3>
                <div className="space-y-6 bg-white/[0.02] border border-white/10 rounded-3xl p-8">
                  {[
                    { name: "AutoCAD", level: 90 },
                    { name: "Microsoft Excel", level: 90 },
                    { name: "Microsoft Project (MS Project)", level: 85 },
                    { name: "Microsoft Word", level: 85 },
                    { name: "Microsoft Outlook", level: 80 },
                    { name: "Strand7", level: 75 },
                    { name: "SpaceGass", level: 75 },
                    { name: "PLAXIS 2D", level: 70 },
                  ].map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-blue-400 to-blue-600 h-1.5 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="space-y-16">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                  Engineering Standards
                  <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-blue-600 rounded-full" />
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["AS1170", "AS3600", "AS4100"].map((std) => (
                    <span key={std} className="px-6 py-3 rounded-full border border-white/10 bg-white/[0.02] text-white/80 font-mono text-sm shadow-[0_0_15px_rgba(37,99,235,0.1)] hover:bg-white/[0.04] transition-colors">
                      {std}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                  Certifications
                  <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-blue-600 rounded-full" />
                </h3>
                <div className="space-y-4">
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors pr-4">
                        PMI-CP™
                      </h4>
                      <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-amber-500/30 whitespace-nowrap">Ongoing</span>
                    </div>
                    <p className="text-white/60 text-sm">
                      Project Management Institute Construction Professional
                    </p>
                  </div>
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300 flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors pr-4">
                        Procore Student Certification
                      </h4>
                      <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-500/30 whitespace-nowrap">Completed</span>
                    </div>
                    <p className="text-white/60 text-sm">
                      Procore Technologies
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-3xl font-bold tracking-tighter mb-8 text-white relative inline-block">
                  Activities
                  <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-blue-600 rounded-full" />
                </h3>
                <div className="space-y-4">
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      Model United Nations (University Club)
                    </h4>
                    <p className="text-blue-400 text-sm font-medium mb-3">Public Relations Team Member (First Year)</p>
                    <p className="text-white/60 leading-relaxed text-sm">
                      Contributed to event promotion, communications, and outreach activities to enhance student engagement.
                    </p>
                  </div>
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      Findrome (University Club)
                    </h4>
                    <p className="text-white/60 leading-relaxed text-sm">
                      Member (Second Year) <span className="text-blue-500 mx-2">|</span> Vice President (Fourth Year) <span className="text-blue-500 mx-2">|</span> Student Advisor
                    </p>
                  </div>
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      BNI Diamond Chapter, Surat
                    </h4>
                    <p className="text-blue-400 text-sm font-medium mb-3">Business Representative</p>
                    <p className="text-white/60 leading-relaxed text-sm">
                      Represented Sonal Construction at professional networking meetings, building business relationships, promoting services, and supporting referral-based growth.
                    </p>
                  </div>
                  <div className="group rounded-3xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300">
                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      Languages
                    </h4>
                    <p className="text-white/60 leading-relaxed text-sm">
                      Fluent in English, Gujarati, and Hindi.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Get in Touch Section */}
      <footer className="w-full pt-12 pb-16 border-t border-white/5 px-6 z-20 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 text-white text-center"
          >
            Get in Touch
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.a
              href="mailto:gadhavikaushal@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Email</h4>
              <p className="text-white/60 text-sm break-all">gadhavikaushal@gmail.com</p>
            </motion.a>

            <motion.a
              href="tel:0432879207"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <Phone className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Phone</h4>
              <p className="text-white/60 text-sm">0432 879 207</p>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/kaushal-gadhavi-34743a2b7"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-400">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </div>
              <h4 className="text-white font-bold mb-2">LinkedIn</h4>
              <p className="text-white/60 text-sm">Connect with me</p>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group flex flex-col items-center text-center p-8 rounded-3xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <MapPin className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Location</h4>
              <p className="text-white/60 text-sm">157B Estelville Cct,<br/>Cameron Park, NSW, 2285</p>
            </motion.div>
          </div>

          <p className="text-white/20 text-sm font-mono tracking-widest uppercase mt-8 text-center">
            © {new Date().getFullYear()} Kaushal Gadhavi
          </p>
        </div>
      </footer>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-[#1a1a1a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="w-full h-48 md:h-64 relative bg-[#121212] shrink-0">
                <Image
                  src={`/projects/${selectedProject}.jpeg`}
                  alt={selectedProject === "sonal" ? "Sonal Construction" : "Samkit Engineers"}
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full">
                  <span className="text-blue-400 text-xs md:text-sm uppercase tracking-widest font-bold mb-2 block">
                    {selectedProject === "sonal" ? "Site Execution" : "Project Coordination"}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-2">
                    {selectedProject === "sonal" ? "Sonal Construction" : "Samkit Engineers"}
                  </h3>
                  <p className="text-white/60 text-lg md:text-xl">
                    {selectedProject === "sonal" ? "Project Associate" : "Project Coordinator"}
                  </p>
                </div>
              </div>
              <div className="p-4 md:p-8 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-white mb-4">Key Responsibilities & Achievements</h4>
                    <ul className="space-y-3 md:space-y-4 text-white/70 text-sm leading-relaxed">
                      {selectedProject === "sonal" ? (
                        <>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Managed the construction of a G+2 textile factory for Himson Textiles, overseeing the project from design coordination through to execution, including electrical installation, plumbing works, transformer installation, drainage infrastructure, and lift installation.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Coordinated execution of an industrial parking shed project for Himson Ceramic.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Managed removal and reinstallation of cement sheet roofing for an operational ceramic industrial factory for Himson Ceramic.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Supported development of industrial plots including boundary wall construction, plotting, drainage infrastructure, roadworks, and installation of entry gates.</span>
                          </li>
                        </>
                      ) : (
                        <>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Coordinated construction of compound walls across multiple sites for Surat Municipal Corporation (SMC) Athwa Zone.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Supervised renovation and colouring works for mid-rise residential buildings under the Pradhan Mantri Awas Yojana (PMAY) scheme for SMC Athwa Zone.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Assisted in renovation works for the Dumas Walkway project at Dumas, Surat under SMC Athwa Zone.</span>
                          </li>
                          <li className="flex items-start gap-4">
                            <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                            <span>Coordinated maintenance and renovation works for multiple public gardens under SMC Athwa Zone.</span>
                          </li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-white mb-4">Site Execution Gallery</h4>
                    {selectedProject === "sonal" ? (
                      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                        <Image
                          src={`/projects/sonal-slideshow/${sonalImages[sonalIndex]}`}
                          alt={`Sonal execution image ${sonalIndex + 1}`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setSonalIndex(prev => prev === 0 ? sonalImages.length - 1 : prev - 1)} className="p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/80 transition-colors">
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button onClick={() => setSonalIndex(prev => prev === sonalImages.length - 1 ? 0 : prev + 1)} className="p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/80 transition-colors">
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {sonalImages.map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === sonalIndex ? "bg-white" : "bg-white/30"}`} />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                        <Image
                          src={`/projects/samkit-slideshow/${samkitImages[samkitIndex]}`}
                          alt={`Samkit execution image ${samkitIndex + 1}`}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setSamkitIndex(prev => prev === 0 ? samkitImages.length - 1 : prev - 1)} className="p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/80 transition-colors">
                            <ChevronLeft className="w-6 h-6" />
                          </button>
                          <button onClick={() => setSamkitIndex(prev => prev === samkitImages.length - 1 ? 0 : prev + 1)} className="p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/80 transition-colors">
                            <ChevronRight className="w-6 h-6" />
                          </button>
                        </div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {samkitImages.map((_, i) => (
                            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === samkitIndex ? "bg-white" : "bg-white/30"}`} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
