"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Aurora() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse coordinates for interactive micro-parallax drift
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth spring physics for a high-end, lag-behind feel
  const springX = useSpring(mouseX, { damping: 50, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      // Center relative coordinates (-0.5 to 0.5)
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouseX.set(x * 30); // Drift up to 30px horizontally
      mouseY.set(y * 30); // Drift up to 30px vertically
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={containerRef}
      style={{ x: springX, y: springY }}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none -z-1"
    >
      {/* 
        Aurora Blobs Container:
        Uses normal blending for perfect, robust cross-browser rendering on transparent backgrounds.
        Soft opacity in light mode (0.07) and beautiful glowing opacity in dark mode (0.18).
      */}
      <div className="absolute inset-0 opacity-[0.07] dark:opacity-[0.18] transition-opacity duration-1000">
        {/* Blob 1: Bright Cyan (top-left focus) */}
        <div className="absolute top-[10%] left-[10%] w-[45vw] h-[45vw] min-w-[300px] min-h-[300px] rounded-full bg-gradient-to-br from-[#00f0ff] to-[#0072ff] blur-[80px] md:blur-[120px] animate-aurora-blob-1" />
        
        {/* Blob 2: Royal Indigo (bottom-right focus) */}
        <div className="absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] min-w-[350px] min-h-[350px] rounded-full bg-gradient-to-tr from-[#8a2be2] to-[#4a00e0] blur-[90px] md:blur-[140px] animate-aurora-blob-2" />
        
        {/* Blob 3: Vibrant Gemini Magenta/Pink (middle-right focus) */}
        <div className="absolute top-[25%] right-[20%] w-[40vw] h-[40vw] min-w-[280px] min-h-[280px] rounded-full bg-gradient-to-bl from-[#ff007f] to-[#b91c1c] blur-[80px] md:blur-[130px] animate-aurora-blob-3" />
        
        {/* Blob 4: Soft Deep Violet/Blue (middle-left focus) */}
        <div className="absolute bottom-[20%] left-[15%] w-[40vw] h-[40vw] min-w-[280px] min-h-[280px] rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb] blur-[80px] md:blur-[120px] animate-aurora-blob-4" />
      </div>

      {/* Very faint radial overlay to blend with adjacent sections, keeping colors extremely vivid in the center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,var(--background)_95%)] opacity-40" />
    </motion.div>
  );
}
