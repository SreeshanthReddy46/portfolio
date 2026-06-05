"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 400px
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // High-fidelity magnetic pull logic on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Pull button by 35% of the cursor offset
    setMagneticPos({ x: distanceX * 0.35, y: distanceY * 0.35 });
  };

  const handleMouseLeave = () => {
    // Reset magnetic pull
    setMagneticPos({ x: 0, y: 0 });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          ref={buttonRef}
          onClick={scrollToTop}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            x: magneticPos.x,
            y: magneticPos.y
          }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            // Use extremely fast spring transition for the active magnetic movement
            x: { type: "spring", stiffness: 150, damping: 15 },
            y: { type: "spring", stiffness: 150, damping: 15 }
          }}
          aria-label="Back to Top"
          className="
            fixed bottom-8 right-8 z-[80]
            w-12 h-12 md:w-14 md:h-14 rounded-full
            bg-foreground text-background dark:bg-white dark:text-black
            flex items-center justify-center shadow-[0_8px_32px_rgba(0,240,255,0.15)]
            border border-foreground/10 dark:border-white/10
            cursor-pointer group select-none active:scale-95 transition-transform duration-100
          "
        >
          {/* Pulsing ring outline */}
          <div className="absolute inset-0 rounded-full border border-foreground/30 dark:border-white/30 scale-100 group-hover:scale-125 opacity-100 group-hover:opacity-0 transition-all duration-700 pointer-events-none" />

          {/* Hover highlight glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#8a2be2] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

          <ArrowUp className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
