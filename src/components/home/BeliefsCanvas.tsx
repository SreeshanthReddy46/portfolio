"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BeliefItem {
  id: string;
  text: string;
  cardClass: string;
  textClass: string;
  enlargedTextClass: string;
  paperBg: string;
  hasClip?: boolean;
}

const BELIEFS: BeliefItem[] = [
  {
    id: "clarity",
    text: "tirelessly pursue clarity.",
    cardClass: "lined-paper -rotate-1",
    textClass: "font-[family-name:var(--font-hand)] text-[32px] leading-[0.95]",
    enlargedTextClass:
      "font-[family-name:var(--font-hand)] text-5xl sm:text-7xl leading-[1.02]",
    paperBg: "lined-paper",
  },
  {
    id: "empower",
    text: "Software should empower.",
    cardClass: "graph-paper rotate-1",
    textClass: "font-[family-name:var(--font-mono)] text-[22px] leading-[1.15]",
    enlargedTextClass:
      "font-[family-name:var(--font-mono)] text-4xl sm:text-6xl font-medium leading-[1.1] tracking-tight",
    paperBg: "graph-paper",
  },
  {
    id: "moments",
    text: "Design for moments.",
    cardClass: "bg-[#f0d8be] -rotate-1",
    textClass:
      "font-[family-name:var(--font-serif-tall)] italic text-[30px] leading-[1.1]",
    enlargedTextClass:
      "font-[family-name:var(--font-serif-tall)] italic text-5xl sm:text-7xl leading-[1.05]",
    paperBg: "bg-[#f0d8be]",
    hasClip: true,
  },
];

export default function BeliefsCanvas() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showCursor, setShowCursor] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const activeBelief = BELIEFS.find((b) => b.id === hoveredId) ?? null;

  const moveCursor = (e: React.MouseEvent<HTMLElement>) => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }
  };

  return (
    <section
      onMouseEnter={(e) => {
        moveCursor(e);
        setShowCursor(true);
      }}
      onMouseLeave={() => setShowCursor(false)}
      onMouseMove={moveCursor}
      className="relative mt-28 w-full max-w-5xl cursor-none"
    >

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[60] -ml-10 -mt-5 select-none transition-opacity duration-150 ${
          showCursor ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-1.5 -rotate-3 rounded-full border-2 border-[#171717] bg-[#f5e1cd] px-3.5 py-1 font-[family-name:var(--font-hand)] text-lg text-[#171717] shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
          <span className="text-[#e35342]">✦</span>
          <span>Hover me!</span>
        </div>
      </div>

      <h2 className="mb-12 text-center font-[family-name:var(--font-hand)] text-3xl sm:text-4xl text-[#f5e1cd]">
        3 things I strongly believe in
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {BELIEFS.map((belief) => (
          <div
            key={belief.id}
            onMouseEnter={() => setHoveredId(belief.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() =>
              setHoveredId((prev) => (prev === belief.id ? null : belief.id))
            }
            className={`relative cursor-none rounded-sm border border-[#171717]/15 p-6 shadow-xl flex items-center justify-center text-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] ${belief.cardClass}`}
          >
            {belief.hasClip && (
              <span
                aria-hidden="true"
                className="absolute -top-3 right-6 h-7 w-3 rounded-full border-2 border-[#e35342]"
              />
            )}
            <p className={`${belief.textClass} text-[#171717]`}>
              {belief.text}
            </p>
          </div>
        ))}
      </div>


      <AnimatePresence>
        {activeBelief && (
          <motion.div
            key={activeBelief.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/55 p-6 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-3xl rounded-sm bg-white p-3.5 sm:p-5 shadow-[0_36px_100px_rgba(0,0,0,0.85)]"
            >
              <div
                className={`relative flex aspect-[11/8] w-full flex-col items-center justify-center border-4 border-dashed border-[#171717]/15 px-8 sm:px-16 py-12 text-center text-[#171717] ${activeBelief.paperBg}`}
              >
                <p className={activeBelief.enlargedTextClass}>
                  {activeBelief.text}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
