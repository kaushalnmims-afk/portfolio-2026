"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, AnimatePresence, motion } from "framer-motion";
import Overlay from "./Overlay";

interface ScrollyCanvasProps {
  onLoadComplete?: () => void;
}

export default function ScrollyCanvas({ onLoadComplete }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);

  const totalFrames = 23;

  // Preload sequence
  useEffect(() => {
    let count = 0;
    const tempImages: HTMLImageElement[] = [];

    const handleImageLoad = () => {
      count++;
      const progress = Math.min(100, Math.round((count / totalFrames) * 100));
      setLoadingProgress(progress);

      if (count === totalFrames) {
        // Wait a slight fraction for visual smoothness
        setTimeout(() => {
          setIsLoaded(true);
          if (onLoadComplete) onLoadComplete();
          // Initial draw
          drawFrame(0);
        }, 800);
      }
    };

    const handleImageError = () => {
      // Fallback: count as loaded to not freeze the page
      handleImageLoad();
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, "0");
      img.src = `/sequence/frame_${paddedIndex}_delay-0.066s.webp`;
      img.onload = handleImageLoad;
      img.onerror = handleImageError;
      tempImages.push(img);
    }

    imagesRef.current = tempImages;

    // Handle resize
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [onLoadComplete]);

  // Sizing and drawing algorithm with High-DPI support & cover fit logic
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    currentFrameRef.current = index;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;

    // Set buffer dimensions matching the display density
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    // Match visual display dimension
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Scale mapping to draw coordinates at CSS pixel levels
    ctx.scale(dpr, dpr);

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    
    if (imgWidth === 0 || imgHeight === 0) return;

    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Screen is wider than image (crop top/bottom)
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      // Screen is taller than image (crop left/right)
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Scroll linkage
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isLoaded) return;
    
    // Map scroll progress 0 -> 1 to frame index 0 -> 119
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.floor(latest * totalFrames)
    );

    // Smoothen scrubbing frames with requestAnimationFrame
    requestAnimationFrame(() => {
      drawFrame(frameIndex);
    });
  });

  return (
    <>
      {/* Immersive Preloading Portal */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212] select-none"
          >
            <div className="relative flex flex-col items-center max-w-xs text-center">
              {/* Gold Ambient Backglow */}
              <div className="absolute w-48 h-48 rounded-full bg-[#d4af37]/5 blur-3xl -top-12"></div>
              
              {/* Circular Loader SVG */}
              <svg className="w-24 h-24 mb-8 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  stroke="rgba(255,255,255,0.03)"
                  strokeWidth="3"
                  fill="transparent"
                />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="38"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  fill="transparent"
                  strokeDasharray="238.76" // 2 * PI * r
                  initial={{ strokeDashoffset: 238.76 }}
                  animate={{ strokeDashoffset: 238.76 - (238.76 * loadingProgress) / 100 }}
                  transition={{ ease: "easeOut" }}
                />
              </svg>

              {/* Loader Text & Count */}
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.5, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-display tracking-[0.25em] text-[10px] text-white uppercase font-bold"
              >
                Preloading Experience
              </motion.span>
              <motion.h2 className="font-display font-medium text-4xl text-white mt-2 mb-1 tabular-nums">
                {loadingProgress}%
              </motion.h2>
              <div className="w-12 h-[1px] bg-white/20 my-4"></div>
              <p className="text-[11px] text-white/40 font-mono tracking-wider uppercase">
                Aetherius / Cinematic Portfolio
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Canvas Scroll Container */}
      <div
        ref={containerRef}
        className="relative w-full h-[250vh] bg-[#121212]"
        id="scrollytelling-section"
      >
        {/* Sticky viewport frame */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#121212]">
          <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none block"
            style={{ willChange: "transform" }}
          />

          {/* Vignette styling wrapper to smooth edges and overlay contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/70 pointer-events-none z-[5]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/50 via-transparent to-[#121212]/50 pointer-events-none z-[5]" />

          {/* Interactive typography triggers */}
          <Overlay scrollProgress={scrollYProgress} />
        </div>
      </div>
    </>
  );
}
