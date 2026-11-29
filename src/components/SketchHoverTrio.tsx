"use client";

import { motion } from "framer-motion";

export type TrioVariant = "home" | "about" | "work" | "resume" | "connect" | "chat";

function RealisticMiniPerson({
  strokeColor,
  accentColor,
  hairType,
  prop,
  delay = 0,
  tilt = 0,
  height = 46,
}: {
  strokeColor: string;
  accentColor: string;
  hairType: "parted" | "curls" | "textured";
  prop?: "laptop" | "bubble" | "spark" | "doc";
  delay?: number;
  tilt?: number;
  height?: number;
}) {
  return (
    <motion.svg
      width={Math.round(height * 0.85)}
      height={height}
      viewBox="0 0 42 50"
      fill="none"
      initial={{ opacity: 0, y: 10, rotate: tilt * 2 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.34, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <path
        d="M12.5 19c-.8 0-1.3 1-1.1 2.2.2 1.1.8 1.8 1.5 1.7"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M29.5 19c.8 0 1.3 1 1.1 2.2-.2 1.1-.8 1.8-1.5 1.7"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      <path
        d="M13 18c0-5 3.5-8 8-8s8 3 8 8v3.5c0 4.5-3.5 7.8-8 7.8s-8-3.3-8-7.8V18Z"
        fill={strokeColor === "#f5e1cd" ? "#191919" : "#f9ebe0"}
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {hairType === "curls" ? (
        <path
          d="M11.5 17c-1.5-5 2-10 9.5-10s11 5 9.5 10c-2-2.5-5-3.5-9.5-3.5S13.5 14.5 11.5 17Z"
          fill={accentColor}
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      ) : hairType === "textured" ? (
        <path
          d="M12 17l2-7 4 3 3-6 3 6 4-3 2 7-3-2-3.5 1.5-3-2-3.5 2-3-1.5Z"
          fill={accentColor}
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M12 17.5c.5-6 4-9.5 9-9.5s8.5 3.5 9 9.5c-2.5-2.5-6-3-9-1.5-3-1.5-6.5-1-9 1.5Z"
          fill={accentColor}
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      )}

      <path d="M15.8 17.5c1-.7 2.2-.7 3.2 0" stroke={strokeColor} strokeWidth="1.1" strokeLinecap="round" />
      <path d="M23 17.5c1-.7 2.2-.7 3.2 0" stroke={strokeColor} strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="17.4" cy="19.6" r="0.9" fill={strokeColor} />
      <circle cx="24.6" cy="19.6" r="0.9" fill={strokeColor} />
      <path d="M21 19.2v2.4l-1 .4" stroke={strokeColor} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.2 24.4c1.6 1.5 4 1.5 5.6 0" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />

      <path d="M18.5 29v3.5M23.5 29v3.5" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="round" />

      <path
        d="M9.5 46c.5-8 4.5-12.5 11.5-12.5S32 38 32.5 46"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M17.5 33.5l3.5 4 3.5-4"
        stroke={accentColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {prop === "laptop" && (
        <rect x="14.5" y="39" width="13" height="7" rx="1.2" stroke={accentColor} strokeWidth="1.4" />
      )}
      {prop === "doc" && (
        <g>
          <rect x="16" y="37" width="10" height="11" rx="1" stroke={accentColor} strokeWidth="1.3" />
          <line x1="18" y1="40.5" x2="24" y2="40.5" stroke={accentColor} strokeWidth="1.1" />
          <line x1="18" y1="43.5" x2="23" y2="43.5" stroke={accentColor} strokeWidth="1.1" />
        </g>
      )}
      {prop === "bubble" && (
        <path d="M30 8h9v5.5h-5.5L30 16V8Z" stroke={accentColor} strokeWidth="1.3" strokeLinejoin="round" />
      )}
      {prop === "spark" && (
        <path d="M34 7v5M31.5 9.5h5" stroke={accentColor} strokeWidth="1.4" strokeLinecap="round" />
      )}

      <motion.g
        animate={{ rotate: [0, 12, -5, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay }}
        style={{ originX: "30px", originY: "36px" }}
      >
        <path
          d="M30 36c3-2.5 5.5-5.5 6.5-9.5"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M35.5 26.5c.8-1.2 2-1.2 2.2 0 .2 1-.6 2.2-1.8 2.2"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.g>
    </motion.svg>
  );
}

export default function SketchHoverTrio({
  variant = "home",
  tone = "cream",
  offsetClass = "-top-12",
}: {
  variant?: TrioVariant;
  tone?: "cream" | "coral";
  offsetClass?: string;
}) {
  const strokeColor = tone === "cream" ? "#f5e1cd" : "#171717";
  const accentColor = "#e35342";
  const centerProp =
    variant === "work"
      ? "laptop"
      : variant === "resume"
      ? "doc"
      : variant === "chat" || variant === "connect"
      ? "bubble"
      : variant === "about"
      ? "spark"
      : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.86 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.88 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className={`pointer-events-none absolute ${offsetClass} left-1/2 -translate-x-1/2 z-40 flex items-end justify-center gap-0.5 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]`}
    >
      <RealisticMiniPerson
        strokeColor={strokeColor}
        accentColor={accentColor}
        hairType="parted"
        delay={0.04}
        tilt={-4}
        height={42}
      />
      <RealisticMiniPerson
        strokeColor={strokeColor}
        accentColor={accentColor}
        hairType="curls"
        prop={centerProp}
        delay={0}
        tilt={0}
        height={48}
      />
      <RealisticMiniPerson
        strokeColor={strokeColor}
        accentColor={accentColor}
        hairType="textured"
        delay={0.08}
        tilt={4}
        height={42}
      />
    </motion.div>
  );
}
