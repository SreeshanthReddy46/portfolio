"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
} from "framer-motion";

type PageLabel = "Home" | "About" | "Works" | "Resume" | "Connect" | "Footer";

function getRouteLabel(pathname: string): PageLabel {
  if (pathname === "/about") return "About";
  if (pathname === "/work") return "Works";
  if (pathname === "/resume") return "Resume";
  if (pathname === "/connect") return "Connect";
  return "Home";
}

function CharacterOutfit({ label }: { label: PageLabel }) {
  return (
    <motion.svg
      key={label}
      width="82"
      height="88"
      viewBox="0 0 76 84"
      fill="none"
      initial={{ opacity: 0, y: 6, scale: 0.94 }}
      animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.94 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      <path
        d="M21 52c-5-14-6-28-3-44"
        stroke="#f5e1cd"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M55 52c5-14 6-28 3-44"
        stroke="#f5e1cd"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="18" cy="7" rx="3.5" ry="2.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.3" />
      <ellipse cx="58" cy="7" rx="3.5" ry="2.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.3" />

      <path d="M24 29c-1.5 0-2.2 1.8-1.8 4 .3 1.8 1.2 2.8 2.2 2.6" stroke="#f5e1cd" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M52 29c1.5 0 2.2 1.8 1.8 4-.3 1.8-1.2 2.8-2.2 2.6" stroke="#f5e1cd" strokeWidth="1.6" strokeLinecap="round" />

      <path
        d="M25 27c0-7.5 5.5-12.5 13-12.5s13 5 13 12.5v6c0 7.2-5.5 12.5-13 12.5S25 40.2 25 33v-6Z"
        fill="#191919"
        stroke="#f5e1cd"
        strokeWidth="2.1"
      />

      {label === "Works" ? (
        <>
          <path d="M24 26c3-3 8-4 14-3 6-1 11 0 14 3" stroke="#f5e1cd" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M23 24c2-10 28-10 30 0" fill="#e35342" stroke="#f5e1cd" strokeWidth="1.7" />
          <path d="M21 24h36" stroke="#f5e1cd" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="20" y="27" width="4.5" height="10" rx="2" fill="#e35342" stroke="#f5e1cd" strokeWidth="1.2" />
          <rect x="51.5" y="27" width="4.5" height="10" rx="2" fill="#e35342" stroke="#f5e1cd" strokeWidth="1.2" />
        </>
      ) : label === "Footer" ? (
        <>
          <path d="M25 26c3-3 7-3 13-2 6-1 10-1 13 2" stroke="#f5e1cd" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 23c2-11 26-11 28 0Z" fill="#e35342" stroke="#f5e1cd" strokeWidth="1.6" />
          <path d="M23 23h30" stroke="#f5e1cd" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="10" r="3" fill="#f5e1cd" />
        </>
      ) : label === "Connect" ? (
        <path
          d="M23 26l3-10 6 4 6-8 6 8 6-4 3 10c-4-4-10-6-15-4-5-2-11 0-15 4Z"
          fill="#e35342"
          stroke="#f5e1cd"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ) : label === "About" ? (
        <path
          d="M24 26c1-10 7-14 15-14s13 4 13 14c-4-4-10-6-16-4-5 1.5-9 3-12 4Z"
          fill="#e35342"
          stroke="#f5e1cd"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ) : label === "Resume" ? (
        <path
          d="M24 26c0-10 6-14 14-14s14 4 14 14c-4-4-9-6-14-4-5-2-10 0-14 4Z"
          fill="#e35342"
          stroke="#f5e1cd"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M23 26c0-9 5-14 15-14s15 5 15 14c-4-4-9-5-15-2.5-6-2.5-11-1.5-15 2.5Z"
          fill="#e35342"
          stroke="#f5e1cd"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}

      {label === "About" || label === "Resume" ? (
        <>
          <circle cx="32.5" cy="31" r="4" stroke="#e35342" strokeWidth="1.6" />
          <circle cx="43.5" cy="31" r="4" stroke="#e35342" strokeWidth="1.6" />
          <line x1="36.5" y1="31" x2="39.5" y2="31" stroke="#e35342" strokeWidth="1.5" />
          <circle cx="32.5" cy="31" r="1.2" fill="#f5e1cd" />
          <circle cx="43.5" cy="31" r="1.2" fill="#f5e1cd" />
          <path d="M38 30.5v4l-1.5.7" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 39c2.5 2 5.5 2 8 0" stroke="#f5e1cd" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : label === "Connect" ? (
        <>
          <path d="M30 30c1.6-2.4 4-2.4 5.5 0" stroke="#f5e1cd" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M40.5 30c1.6-2.4 4-2.4 5.5 0" stroke="#f5e1cd" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M38 30.5v4l-1.5.7" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32.5 38c3 5 8 5 11 0Z" fill="#e35342" stroke="#f5e1cd" strokeWidth="1.4" />
        </>
      ) : label === "Footer" ? (
        <>
          <path d="M30 30.5c1.5 1.8 4 1.8 5.5 0" stroke="#f5e1cd" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M40.5 30.5c1.5 1.8 4 1.8 5.5 0" stroke="#f5e1cd" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M38 30.5v4l-1.5.7" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M34 39c2.5 2 5.5 2 8 0" stroke="#e35342" strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : label === "Works" ? (
        <>
          <path d="M30 27.5c1.8-.9 3.6-.9 5.2 0" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M40.8 27.5c1.8-.9 3.6-.9 5.2 0" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="32.5" cy="30.5" r="1.4" fill="#f5e1cd" />
          <circle cx="43.5" cy="30.5" r="1.4" fill="#f5e1cd" />
          <path d="M38 30.5v4l-1.5.7" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33.5 39c3.5 1.8 7 .6 9-1.2" stroke="#e35342" strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M30 27.5c1.8-.9 3.6-.9 5.2 0" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M40.8 27.5c1.8-.9 3.6-.9 5.2 0" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="32.5" cy="30.5" r="1.4" fill="#f5e1cd" />
          <circle cx="43.5" cy="30.5" r="1.4" fill="#f5e1cd" />
          <path d="M38 30.5v4l-1.5.7" stroke="#f5e1cd" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33.5 38.5c2.8 2.8 6.2 2.8 9 0" stroke="#e35342" strokeWidth="1.9" strokeLinecap="round" />
        </>
      )}

      <path d="M34 45.5v5.5M42 45.5v5.5" stroke="#f5e1cd" strokeWidth="2" strokeLinecap="round" />

      {label === "Connect" ? (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#191919" stroke="#f5e1cd" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M30 52l8 10 8-10" stroke="#f5e1cd" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M33 53l5 3 5-3v5l-5-3-5 3v-5Z" fill="#e35342" />
        </>
      ) : label === "About" ? (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#f5e1cd" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
          <rect x="31" y="48" width="14" height="6" rx="2.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.6" />
        </>
      ) : label === "Works" ? (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#191919" stroke="#f5e1cd" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 52l6 15 6-15" stroke="#e35342" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34.5" y="67" width="7" height="5" rx="1" fill="#e35342" />
        </>
      ) : label === "Footer" ? (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#191919" stroke="#f5e1cd" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="26" y="49" width="24" height="7" rx="3.5" fill="#e35342" />
          <path d="M41 56v13" stroke="#e35342" strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : label === "Resume" ? (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#191919" stroke="#f5e1cd" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M31 52l7 11 7-11" stroke="#e35342" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="33" y="64" width="10" height="10" rx="1.5" fill="#f5e1cd" stroke="#171717" strokeWidth="1.3" />
        </>
      ) : (
        <>
          <path d="M16 78c2-18 8-26 22-26s20 8 22 26" fill="#e35342" stroke="#f5e1cd" strokeWidth="2" strokeLinecap="round" />
          <path d="M29 53c3 3 15 3 18 0" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="33" y1="56" x2="33" y2="66" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="43" y1="56" x2="43" y2="66" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </motion.svg>
  );
}

export default function PageGuideBoard() {
  const pathname = usePathname();
  const [homeLabel, setHomeLabel] = useState<PageLabel>("Home");
  const label: PageLabel =
    pathname === "/" ? homeLabel : getRouteLabel(pathname);

  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 180, damping: 24 });

  const scrollTilt = useTransform(smoothVelocity, [-1800, 0, 1800], [-10, 0, 10]);
  const scrollBob = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, -10, 0, -10, 0]
  );
  const scrollScale = useTransform(
    smoothVelocity,
    [-1800, 0, 1800],
    [1.06, 1, 1.06]
  );

  useEffect(() => {
    if (pathname !== "/") return;

    const updateFromScroll = () => {
      const sections: { id: string; text: PageLabel }[] = [
        { id: "about", text: "About" },
        { id: "works", text: "Works" },
        { id: "contact", text: "Connect" },
      ];

      const footer = document.querySelector("footer");
      if (footer) {
        const rect = footer.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.65) {
          setHomeLabel("Footer");
          return;
        }
      }

      let current: PageLabel = "Home";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = s.text;
          }
        }
      }
      setHomeLabel(current);
    };

    const raf = window.requestAnimationFrame(updateFromScroll);
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateFromScroll);
    };
  }, [pathname]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: scrollBob, rotate: scrollTilt, scale: scrollScale }}
      className="pointer-events-none fixed bottom-7 left-24 z-40 hidden xl:flex flex-col items-center select-none will-change-transform"
    >
      <motion.div
        key={`board-${label}`}
        initial={{ rotate: -6, scale: 0.94 }}
        animate={{ rotate: -2, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        className="relative mb-0.5 min-w-[104px] rounded-lg border-2 border-[#e35342] bg-[#f5e1cd] px-4 py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(3px)" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="block font-[family-name:var(--font-hand)] text-xl leading-none text-[#171717]"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <AnimatePresence mode="wait">
        <CharacterOutfit key={label} label={label} />
      </AnimatePresence>
    </motion.div>
  );
}
