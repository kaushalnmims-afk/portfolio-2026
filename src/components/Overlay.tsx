"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  scrollProgress: MotionValue<number>;
}

export default function Overlay({ scrollProgress }: OverlayProps) {
  // Section 1 (0% scroll): "My Name. Creative Developer." (Center)
  const opacity1 = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollProgress, [0, 0.2], [0, -100]);

  // Section 2 (30% scroll): "I build digital experiences." (Left aligned)
  const opacity2 = useTransform(scrollProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
  const y2 = useTransform(scrollProgress, [0.15, 0.3, 0.45], [100, 0, -100]);

  // Section 3 (60% scroll): "Bridging design and engineering." (Right aligned)
  const opacity3 = useTransform(scrollProgress, [0.4, 0.6, 0.8], [0, 1, 0]);
  const y3 = useTransform(scrollProgress, [0.4, 0.6, 0.8], [100, 0, -100]);

  return (
    <div className="absolute inset-0 z-10 w-full h-full pointer-events-none select-none text-white">
      {/* Section 1 (Center) */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-xl">
          Kaushal Gadhavi.
        </h1>
        <p className="text-xl md:text-3xl font-light text-white/80 drop-shadow-md">
          Civil engineering | Growth | Management
        </p>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 md:bottom-20 flex flex-col items-center text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <p className="text-xs md:text-sm font-medium tracking-[0.3em] uppercase mb-4 drop-shadow-md">Scroll</p>
          <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-white/80 to-transparent rounded-full" />
        </motion.div>
      </motion.div>

      {/* Section 2 (Left aligned) */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-32 text-left"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight drop-shadow-xl">
          Welcome to my<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-white">
            portfolio
          </span>
        </h2>
      </motion.div>

      {/* Section 3 (Right aligned) */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-32 text-right"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight drop-shadow-xl">
          Delivering complex<br />
          infrastructure projects.
        </h2>
      </motion.div>
    </div>
  );
}
