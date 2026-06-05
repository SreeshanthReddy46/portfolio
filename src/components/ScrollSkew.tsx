"use client";

import React, { ReactNode, useRef, useEffect } from "react";
import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";

export default function ScrollSkew({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Transform velocity into a skew angle (capped for comfort)
  const skewVelocity = useTransform(
    scrollVelocity,
    [-3000, 3000],
    [-2, 2] // Subtle skew of 2 degrees max
  );
  
  // Smooth out the skew with a spring
  const skewSpring = useSpring(skewVelocity, {
    stiffness: 150,
    damping: 30,
    mass: 0.5
  });

  return (
    <motion.div
      style={{
        skewY: skewSpring,
        transformOrigin: "center center"
      }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
