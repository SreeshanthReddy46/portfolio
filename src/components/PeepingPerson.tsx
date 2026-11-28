"use client";

import { motion, AnimatePresence } from "framer-motion";

type PeeperHair = "quiff" | "curls" | "spiky" | "swept";

function PeeperFace({
  width = 124,
  height = 88,
  hairStyle = "quiff",
  eyeSequence = [-2.4, -2.4, 2.4, 2.4, 0, -2.4],
  eyeDuration = 3.1,
}: {
  width?: number;
  height?: number;
  hairStyle?: PeeperHair;
  eyeSequence?: number[];
  eyeDuration?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 96 68"
      fill="none"
      className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
    >
      <path d="M25 35c-2.5 0-3.5 3-3 6.5.5 2.5 1.8 4 3.5 3.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.8" />
      <path d="M71 35c2.5 0 3.5 3 3 6.5-.5 2.5-1.8 4-3.5 3.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.8" />
      <path
        d="M26 35c0-13.5 9.5-21.5 22-21.5s22 8 22 21.5v26H26V35Z"
        fill="#f5e1cd"
        stroke="#171717"
        strokeWidth="2.2"
      />
      {hairStyle === "curls" ? (
        <path
          d="M22 31c-2-8 3-17 11-18 3-5 11-7 17-4 6-3 14-1 17 5 6 2 9 10 6 17-3-5-8-8-14-7-4-4-10-4-14 0-5-2-10 0-13 4-4-1-8 1-10 3Z"
          fill="#191919"
          stroke="#e35342"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      ) : hairStyle === "spiky" ? (
        <path
          d="M24 33l2-13 8 5 4-14 8 8 6-12 5 11 9-6 2 13 4 8c-4-5-8-8-13-7l-5-4-6 4-6-4-6 4-8 7Z"
          fill="#191919"
          stroke="#e35342"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      ) : hairStyle === "swept" ? (
        <path
          d="M24 33c0-14 10-24 25-24 13 0 22 9 23 24-5-6-13-10-23-9-9 1-17 4-25 9Z"
          fill="#191919"
          stroke="#f5e1cd"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M24 32c1-13 9-22 21-24 9-2 17 2 22 9 4 4 5 10 4 15-5-6-12-9-20-8-8 1-18 3-27 8Z"
          fill="#191919"
          stroke="#e35342"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}
      <ellipse cx="39" cy="36" rx="5.6" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
      <ellipse cx="57" cy="36" rx="5.6" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
      <motion.g
        animate={{ x: eyeSequence }}
        transition={{ duration: eyeDuration, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="39" cy="36" r="2.3" fill="#171717" />
        <circle cx="57" cy="36" r="2.3" fill="#171717" />
        <circle cx="39.8" cy="35" r="0.8" fill="#ffffff" />
        <circle cx="57.8" cy="35" r="0.8" fill="#ffffff" />
      </motion.g>
      <path d="M48 38v7.5c0 1.2-1.8 1.5-2.8.8" stroke="#171717" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M33.5 27.5c3.5-2 7.5-2 10.5 0" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 27.5c3.5-2 7.5-2 10.5 0" stroke="#171717" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="33" cy="45" r="3" fill="#e35342" opacity="0.35" />
      <circle cx="63" cy="45" r="3" fill="#e35342" opacity="0.35" />
    </svg>
  );
}

function PeeperHands({ width = 124, height = 28 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 96 22" fill="none">
      <rect x="14" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
      <line x1="20" y1="3" x2="20" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="26" y1="3" x2="26" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="64" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
      <line x1="70" y1="3" x2="70" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="76" y1="3" x2="76" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function PeepingPerson({
  show,
  mode = "edges",
}: {
  show: boolean;
  mode?: "edges" | "corners";
}) {
  if (mode === "corners") {
    const corners: {
      id: string;
      posClass: string;
      handClass: string;
      initial: { x: number; y: number; opacity: number; scale: number };
      delay: number;
      eye: number[];
      hair: PeeperHair;
    }[] = [
      {
        id: "tl",
        posClass: "-top-14 -left-10 -rotate-45",
        handClass: "-top-1.5 -left-2 -rotate-45",
        initial: { x: 28, y: 28, opacity: 0, scale: 0.9 },
        delay: 0,
        eye: [-2.4, 2.4, 2.4, -2.4, 0, -2.4],
        hair: "quiff",
      },
      {
        id: "tr",
        posClass: "-top-14 -right-10 rotate-45",
        handClass: "-top-1.5 -right-2 rotate-45",
        initial: { x: -28, y: 28, opacity: 0, scale: 0.9 },
        delay: 0.05,
        eye: [2.4, -2.4, -2.4, 2.4, 0, 2.4],
        hair: "curls",
      },
      {
        id: "bl",
        posClass: "-bottom-14 -left-10 -rotate-[135deg]",
        handClass: "-bottom-1.5 -left-2 -rotate-[135deg]",
        initial: { x: 28, y: -28, opacity: 0, scale: 0.9 },
        delay: 0.1,
        eye: [-2.2, 2.2, 0, -2.2, 2.2, -2.2],
        hair: "spiky",
      },
      {
        id: "br",
        posClass: "-bottom-14 -right-10 rotate-[135deg]",
        handClass: "-bottom-1.5 -right-2 rotate-[135deg]",
        initial: { x: -28, y: -28, opacity: 0, scale: 0.9 },
        delay: 0.14,
        eye: [2.2, 2.2, -2.2, -2.2, 0, 2.2],
        hair: "swept",
      },
    ];

    return (
      <AnimatePresence>
        {show &&
          corners.map((c) => (
            <div key={c.id} aria-hidden="true">
              <motion.div
                initial={c.initial}
                animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                exit={c.initial}
                transition={{
                  duration: 0.42,
                  delay: c.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`pointer-events-none absolute ${c.posClass} z-0 will-change-transform`}
              >
                <PeeperFace hairStyle={c.hair} eyeSequence={c.eye} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{
                  duration: 0.35,
                  delay: c.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`pointer-events-none absolute ${c.handClass} z-20 will-change-transform`}
              >
                <PeeperHands width={108} height={24} />
              </motion.div>
            </div>
          ))}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {show && (
        <>

          <motion.div
            initial={{ y: 56, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 56, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 sm:right-20 z-0 will-change-transform"
          >
            <svg
              width="132"
              height="94"
              viewBox="0 0 96 68"
              fill="none"
              className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
            >
              <path
                d="M26 30c2-14 14-22 22-22 10 0 20 8 22 22"
                fill="#191919"
                stroke="#f5e1cd"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M34 12l4-6 6 5 5-6 4 6 6-4-1 7"
                stroke="#e35342"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26 34c0-13 9.5-21 22-21s22 8 22 21v26H26V34z"
                fill="#f5e1cd"
                stroke="#171717"
                strokeWidth="2.2"
              />
              <ellipse cx="39" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <ellipse cx="57" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <motion.g
                animate={{ x: [-2.4, -2.4, 2.4, 2.4, 0, -2.4] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="39" cy="34" r="2.3" fill="#171717" />
                <circle cx="57" cy="34" r="2.3" fill="#171717" />
                <circle cx="39.8" cy="33" r="0.8" fill="#ffffff" />
                <circle cx="57.8" cy="33" r="0.8" fill="#ffffff" />
              </motion.g>
              <path d="M34 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M52 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3.5 right-10 sm:right-20 z-20 will-change-transform"
          >
            <svg width="132" height="30" viewBox="0 0 96 22" fill="none">
              <rect x="14" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <line x1="20" y1="3" x2="20" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="26" y1="3" x2="26" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <rect x="64" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <line x1="70" y1="3" x2="70" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="76" y1="3" x2="76" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ x: 56, opacity: 0, scale: 0.92 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 56, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.44, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -left-20 top-24 z-0 -rotate-90 will-change-transform"
          >
            <svg
              width="124"
              height="88"
              viewBox="0 0 96 68"
              fill="none"
              className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
            >
              <path
                d="M26 30c2-14 14-22 22-22 10 0 20 8 22 22"
                fill="#191919"
                stroke="#e35342"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M26 34c0-13 9.5-21 22-21s22 8 22 21v26H26V34z"
                fill="#f5e1cd"
                stroke="#171717"
                strokeWidth="2.2"
              />
              <ellipse cx="39" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <ellipse cx="57" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <motion.g
                animate={{ x: [2.2, -2.2, -2.2, 2.2, 0, 2.2] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="39" cy="34" r="2.3" fill="#171717" />
                <circle cx="57" cy="34" r="2.3" fill="#171717" />
                <circle cx="39.8" cy="33" r="0.8" fill="#ffffff" />
                <circle cx="57.8" cy="33" r="0.8" fill="#ffffff" />
              </motion.g>
              <path d="M34 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M52 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -left-8 top-[126px] z-20 -rotate-90 will-change-transform"
          >
            <svg width="124" height="28" viewBox="0 0 96 22" fill="none">
              <rect x="14" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <rect x="64" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ x: -56, opacity: 0, scale: 0.92 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -56, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.44, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -right-20 bottom-28 z-0 rotate-90 will-change-transform"
          >
            <svg
              width="124"
              height="88"
              viewBox="0 0 96 68"
              fill="none"
              className="drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]"
            >
              <path
                d="M26 30c2-14 14-22 22-22 10 0 20 8 22 22"
                fill="#191919"
                stroke="#f5e1cd"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M32 14c3-5 10-7 16-7s13 2 16 7"
                stroke="#e35342"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M26 34c0-13 9.5-21 22-21s22 8 22 21v26H26V34z"
                fill="#f5e1cd"
                stroke="#171717"
                strokeWidth="2.2"
              />
              <ellipse cx="39" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <ellipse cx="57" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <motion.g
                animate={{ x: [-2.2, 2.2, 2.2, -2.2, 0, -2.2] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="39" cy="34" r="2.3" fill="#171717" />
                <circle cx="57" cy="34" r="2.3" fill="#171717" />
                <circle cx="39.8" cy="33" r="0.8" fill="#ffffff" />
                <circle cx="57.8" cy="33" r="0.8" fill="#ffffff" />
              </motion.g>
              <path d="M34 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M52 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -24, opacity: 0 }}
            transition={{ duration: 0.36, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -right-8 bottom-[142px] z-20 rotate-90 will-change-transform"
          >
            <svg width="124" height="28" viewBox="0 0 96 22" fill="none">
              <rect x="14" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <rect x="64" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ y: -56, opacity: 0, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -56, opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.44, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-10 sm:left-24 z-0 rotate-180 will-change-transform"
          >
            <svg
              width="132"
              height="94"
              viewBox="0 0 96 68"
              fill="none"
              className="drop-shadow-[0_-8px_18px_rgba(0,0,0,0.5)]"
            >
              <path
                d="M26 30c2-14 14-22 22-22 10 0 20 8 22 22"
                fill="#191919"
                stroke="#f5e1cd"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M34 12l4-6 6 5 5-6 4 6 6-4-1 7"
                stroke="#e35342"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26 34c0-13 9.5-21 22-21s22 8 22 21v26H26V34z"
                fill="#f5e1cd"
                stroke="#171717"
                strokeWidth="2.2"
              />
              <ellipse cx="39" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <ellipse cx="57" cy="34" rx="5.5" ry="6" fill="#ffffff" stroke="#171717" strokeWidth="1.6" />
              <motion.g
                animate={{ x: [2.4, 2.4, -2.4, -2.4, 0, 2.4] }}
                transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="39" cy="34" r="2.3" fill="#171717" />
                <circle cx="57" cy="34" r="2.3" fill="#171717" />
                <circle cx="39.8" cy="33" r="0.8" fill="#ffffff" />
                <circle cx="57.8" cy="33" r="0.8" fill="#ffffff" />
              </motion.g>
              <path d="M34 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M52 26c3-1.8 7-1.8 10 0" stroke="#171717" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </motion.div>


          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.36, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3.5 left-10 sm:left-24 z-20 rotate-180 will-change-transform"
          >
            <svg width="132" height="30" viewBox="0 0 96 22" fill="none">
              <rect x="14" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <line x1="20" y1="3" x2="20" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="26" y1="3" x2="26" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <rect x="64" y="2" width="18" height="12" rx="6" fill="#f5e1cd" stroke="#171717" strokeWidth="2" />
              <line x1="70" y1="3" x2="70" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="76" y1="3" x2="76" y2="10" stroke="#171717" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
