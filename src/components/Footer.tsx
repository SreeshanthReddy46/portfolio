"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SOCIAL_ITEMS, SocialHolderCard } from "./SocialHolders";

const FUNNY_QUOTES = [
  "“It works on my machine.” — right before demo day",
  "“6 hours of debugging can save you 5 minutes of reading the docs.”",
  "“99 little bugs in the code, take one down, patch it around… 127 little bugs in the code.”",
];

function SketchRunner({
  color = "#f5e1cd",
  flip = false,
  duration = 7.5,
  delay = 0,
}: {
  color?: string;
  flip?: boolean;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ x: flip ? "105vw" : "-10vw" }}
      animate={{ x: flip ? "-10vw" : "105vw" }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      className="pointer-events-none absolute bottom-10 left-0 z-20"
    >
      <div
        style={{ transform: flip ? "scaleX(-1)" : undefined }}
        className="inline-block"
      >
        <motion.svg
          width="34"
          height="40"
          viewBox="0 0 36 42"
          fill="none"
          animate={{ y: [0, -5, 0, -3, 0] }}
          transition={{ duration: 0.48, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="19" cy="8" r="4" stroke={color} strokeWidth="1.7" />
          <path
            d="M18 12l-2 12"
            stroke={color}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <motion.path
            d="M17 15l6 3 3-2"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: [-18, 18, -18] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "17px", originY: "15px" }}
          />
          <motion.path
            d="M17 15l-5 3-2 4"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: [18, -18, 18] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "17px", originY: "15px" }}
          />
          <motion.path
            d="M16 24l6 6-2 8"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: [-24, 24, -24] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "16px", originY: "24px" }}
          />
          <motion.path
            d="M16 24l-5 7-5 3"
            stroke="#e35342"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: [24, -24, 24] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "16px", originY: "24px" }}
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}

const SCREEN_WORDS = ["An", "aspiring", "AI", "Engineer"];

export default function Footer() {
  const screenRef = useRef<HTMLDivElement>(null);
  const isScreenInView = useInView(screenRef, { amount: 0.35 });
  const [isMonitorOn, setIsMonitorOn] = useState(false);
  const [buttonPressed, setButtonPressed] = useState(false);


  useEffect(() => {
    if (!isScreenInView) {
      const resetTimer = window.setTimeout(() => {
        setIsMonitorOn(false);
        setButtonPressed(false);
      }, 0);
      return () => window.clearTimeout(resetTimer);
    }

    const pressTimer = window.setTimeout(() => {
      setButtonPressed(true);
    }, 950);

    const onTimer = window.setTimeout(() => {
      setButtonPressed(false);
      setIsMonitorOn(true);
    }, 1150);

    return () => {
      window.clearTimeout(pressTimer);
      window.clearTimeout(onTimer);
    };
  }, [isScreenInView]);

  return (
    <footer className="relative mt-24 w-full border-t border-[#f5e1cd]/10 pt-16 pb-12 overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">

        <div className="mb-12 flex w-full flex-col lg:flex-row items-center justify-center gap-10 lg:gap-8">

          <div className="flex flex-wrap items-center justify-center gap-8 lg:flex-col lg:items-end">
            <SocialHolderCard
              item={SOCIAL_ITEMS[0]}
              idx={0}
              tone="dark"
              className="-rotate-6 lg:-translate-y-4 lg:-translate-x-4"
            />
            <SocialHolderCard
              item={SOCIAL_ITEMS[2]}
              idx={2}
              tone="dark"
              className="rotate-3 lg:translate-y-3 lg:translate-x-2"
            />
          </div>


          <div ref={screenRef} className="relative w-full max-w-md shrink-0">
            <div className="rounded-2xl border-4 border-[#f5e1cd] bg-[#222] p-4 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div
                className={`relative flex h-44 sm:h-48 w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#171717] px-6 transition-colors duration-300 ${
                  isMonitorOn ? "bg-[#121214]" : "bg-[#09090a]"
                }`}
              >

                {isMonitorOn && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        "linear-gradient(to bottom, rgba(245,225,205,0.15) 1px, transparent 1px)",
                      backgroundSize: "100% 6px",
                    }}
                  />
                )}


                {isMonitorOn && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] text-[#e35342]/80"
                  >
                    <span>SKETCH-OS</span>
                    <span>ON</span>
                  </motion.div>
                )}


                {isMonitorOn ? (
                  <motion.div
                    initial={{ scaleY: 0.04, opacity: 0.4 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
                  >
                    {SCREEN_WORDS.map((word, idx) => (
                      <motion.span
                        key={word}
                        initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.42,
                          delay: 0.1 + idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`font-[family-name:var(--font-serif-tall)] text-3xl sm:text-4xl tracking-tight ${
                          word === "AI" || word === "Engineer"
                            ? "italic text-[#e35342]"
                            : "text-[#f5e1cd]"
                        }`}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.div>
                ) : (
                  <span className="font-[family-name:var(--font-mono)] text-[11px] tracking-widest text-[#f5e1cd]/20">
                    OFF
                  </span>
                )}
              </div>


              <div className="relative mt-4 flex items-center justify-between px-2">
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className="h-3 w-0.5 bg-[#f5e1cd]/35" />
                  ))}
                </div>
                <div className="h-1.5 w-16 rounded-full bg-[#171717] border border-[#f5e1cd]/20" />


                <div className="relative flex items-center">
                  <AnimatePresence>
                    {buttonPressed && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6, y: 0 }}
                        animate={{ opacity: 1, scale: 1, y: -18 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-none absolute -top-2 -left-4 whitespace-nowrap font-[family-name:var(--font-hand)] text-xs text-[#e35342]"
                      >
                        *click!*
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <button
                    type="button"
                    aria-label="Toggle monitor power"
                    onClick={() => setIsMonitorOn((v) => !v)}
                    className={`h-3.5 w-3.5 cursor-pointer rounded-full border border-[#171717] transition-all duration-200 ${
                      buttonPressed ? "scale-75" : "scale-100"
                    } ${
                      isMonitorOn
                        ? "bg-[#e35342] shadow-[0_0_10px_#e35342]"
                        : "bg-[#444] hover:bg-[#666]"
                    }`}
                  />
                </div>
              </div>
            </div>


            <AnimatePresence>
              {isScreenInView && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={
                    isMonitorOn
                      ? { x: 356, opacity: 0.9 }
                      : { x: 332, opacity: 1 }
                  }
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: isMonitorOn ? 0.3 : 0.95,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-0 z-30 hidden sm:block"
                >
                  <motion.svg
                    width="34"
                    height="40"
                    viewBox="0 0 36 42"
                    fill="none"
                    animate={
                      isMonitorOn
                        ? { y: 0 }
                        : { y: [0, -4, 0, -3, 0] }
                    }
                    transition={{
                      duration: 0.35,
                      repeat: isMonitorOn ? 0 : Infinity,
                    }}
                  >
                    <circle cx="19" cy="8" r="4" stroke="#f5e1cd" strokeWidth="1.8" />
                    <path d="M18 12l-2 12" stroke="#f5e1cd" strokeWidth="2" strokeLinecap="round" />

                    <path
                      d={buttonPressed ? "M17 15l12-4" : "M17 15l8-2"}
                      stroke="#e35342"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path d="M16 24l6 6-1 8M16 24l-5 7-3 6" stroke="#f5e1cd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mx-auto h-3 w-28 bg-[#f5e1cd]/80" />
            <div className="mx-auto h-3.5 w-52 rounded-b-lg border-2 border-[#f5e1cd] bg-[#222]" />
          </div>


          <div className="flex items-center justify-center">
            <SocialHolderCard
              item={SOCIAL_ITEMS[1]}
              idx={1}
              tone="dark"
              className="rotate-6 lg:-translate-y-6 lg:translate-x-3"
            />
          </div>
        </div>
      </div>


      <div className="relative w-full overflow-hidden border-y border-[#f5e1cd]/10 pt-14 pb-7">

        <SketchRunner color="#f5e1cd" duration={7.5} delay={0} />
        <SketchRunner color="#e35342" duration={9.2} delay={3.1} />
        <SketchRunner color="#f5e1cd" flip duration={8.4} delay={1.2} />
        <SketchRunner color="#e35342" flip duration={10.5} delay={4.8} />

        <div className="relative z-10 flex w-max animate-ocean-scroll items-center will-change-transform">
          {[...FUNNY_QUOTES, ...FUNNY_QUOTES].map((quote, qIdx) => {
            const words = quote.split(" ");
            return (
              <div
                key={qIdx}
                className="mx-10 flex items-center gap-2 whitespace-nowrap font-[family-name:var(--font-hand)] text-[22px] text-[#f5e1cd]/85"
              >
                {words.map((word, wIdx) => (
                  <span
                    key={wIdx}
                    style={{
                      animationDelay: `${(qIdx * 5 + wIdx) * -0.22}s`,
                    }}
                    className="inline-block animate-ocean-wave will-change-transform"
                  >
                    {word}
                  </span>
                ))}
                <span
                  style={{
                    animationDelay: `${(qIdx * 5 + words.length) * -0.22}s`,
                  }}
                  className="ml-4 inline-block animate-ocean-wave text-[#e35342] will-change-transform"
                >
                  〰
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-6">
        <span className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342]">
          STUDIO :)
        </span>
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#f5e1cd]/50">
          Crafted by Sreeshanth.
        </span>
      </div>
    </footer>
  );
}
