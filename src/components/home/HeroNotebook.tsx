"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AboutBookSection from "./AboutBookSection";
import SketchHoverTrio from "../SketchHoverTrio";
import PeepingPerson from "../PeepingPerson";

const CYCLING_WORDS = ["easy", "empowering", "intelligent", "fun", "honest"];

export default function HeroNotebook() {
  const [wordIndex, setWordIndex] = useState(0);
  const [workHover, setWorkHover] = useState(false);
  const [bookHover, setBookHover] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const updateIst = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateIst();
    const timer = window.setInterval(updateIst, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative flex w-full justify-center pt-14 sm:pt-24 pb-10">
      <div
        className="relative w-full max-w-4xl"
        onMouseEnter={() => setBookHover(true)}
        onMouseLeave={() => setBookHover(false)}
      >
        <PeepingPerson show={bookHover} />


        <div
          aria-hidden="true"
          className="absolute -left-3.5 top-[58%] h-8 w-9 -rotate-6 rounded-l-sm bg-[#e35342] shadow-md"
        />
        <div
          aria-hidden="true"
          className="absolute -right-3.5 top-[58%] h-8 w-9 rotate-6 rounded-r-sm bg-[#e35342] shadow-md"
        />


        <div className="relative z-10 rounded-t-[40px] rounded-b-xl border-[12px] border-[#e35342] bg-[#e35342] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
          <div className="grid-paper relative overflow-hidden rounded-t-[28px] rounded-b-md px-8 sm:px-16 pt-12 pb-14 text-[#e35342]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-hand)] text-3xl text-[#e35342]">
                  STUDIO :)
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-averia)] text-[24px] sm:text-[26px] leading-snug text-[#e35342]">
                  Creative Developer, Designer &amp; AI Developer
                </p>
              </div>

              <svg
                width="124"
                height="86"
                viewBox="0 0 108 74"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block shrink-0 text-[#e35342]"
              >
                <rect
                  x="2"
                  y="2"
                  width="104"
                  height="70"
                  rx="6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <line x1="2" y1="16" x2="106" y2="16" stroke="currentColor" strokeWidth="1.5" />
                <text x="10" y="12" fill="currentColor" fontSize="7" fontFamily="monospace">
                  SKETCHBOOK
                </text>
                <circle cx="38" cy="40" r="9" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="35" cy="39" r="1.2" fill="currentColor" />
                <circle cx="41" cy="39" r="1.2" fill="currentColor" />
                <path d="M35 43c2 2 4 2 6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M64 56c4-14 14-20 26-22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M72 44c-4-4-3-10 2-12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="my-10 border-t border-dashed border-[#e35342]/35" />


            <div className="mb-2 flex flex-wrap items-center gap-3 select-none">
              <span className="-rotate-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#e35342] bg-[#f5e1cd] px-3.5 py-0.5 font-[family-name:var(--font-hand)] text-sm text-[#171717] shadow-sm">
                <span className="text-[#e35342]">★</span> KEEP BUILDING
              </span>
              <span className="rotate-2 inline-flex items-center gap-1.5 rounded-md border-2 border-[#171717]/20 bg-[#e35342] px-3.5 py-0.5 font-[family-name:var(--font-hand)] text-sm text-[#f9ebe0] shadow-sm">
                SHIP REAL WORK →
              </span>
              <Image
                src="/stickers/fox.png"
                alt="Fox sticker"
                width={44}
                height={44}
                className="h-11 w-11 -rotate-6 object-contain drop-shadow-sm"
              />
              <Image
                src="/stickers/flamingo.png"
                alt="Flamingo sticker"
                width={44}
                height={44}
                className="h-11 w-11 rotate-6 object-contain drop-shadow-sm"
              />
              <Image
                src="/stickers/cow.png"
                alt="Cow sticker"
                width={44}
                height={44}
                className="h-11 w-11 -rotate-3 object-contain drop-shadow-sm"
              />
            </div>

            <div className="py-6">
              <h1 className="font-[family-name:var(--font-serif-tall)] text-[48px] sm:text-[62px] font-semibold leading-[1.12] tracking-tight text-[#e35342]">
                Software should feel{" "}
                <span className="inline-block min-w-[200px] align-baseline">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={CYCLING_WORDS[wordIndex]}
                      initial={{ opacity: 0, y: 10, rotate: -2 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      exit={{ opacity: 0, y: -10, rotate: 2 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block font-[family-name:var(--font-hand)] text-[50px] sm:text-[60px] font-normal leading-[1.15] text-[#e35342] underline decoration-[#e35342]/35 decoration-wavy underline-offset-8"
                    >
                      {CYCLING_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e35342]/25 pt-6">
              <div className="flex flex-col gap-1">
                <span className="font-[family-name:var(--font-averia)] text-[22px] font-light tracking-[-0.04em] text-[#e35342]">
                  Design • Code • Motion
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#e35342]/80 tabular-nums">
                  {istTime ? `${istTime} IST` : "IST +5:30"}
                </span>
              </div>

              <div
                className="relative flex items-center gap-4 font-[family-name:var(--font-hand)] text-xl"
                onMouseEnter={() => setWorkHover(true)}
                onMouseLeave={() => setWorkHover(false)}
              >
                <AnimatePresence>
                  {workHover && (
                    <SketchHoverTrio variant="work" tone="coral" offsetClass="-top-11" />
                  )}
                </AnimatePresence>
                <Link
                  href="/work"
                  className="rounded-md border border-[#e35342] px-5 py-1.5 text-[#e35342] hover:bg-[#e35342] hover:text-[#f9ebe0] transition-colors"
                >
                  see my work →
                </Link>
              </div>
            </div>


            <AboutBookSection />
          </div>
        </div>
      </div>
    </section>
  );
}
