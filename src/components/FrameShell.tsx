"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import AnimalSidebars from "./AnimalSidebars";
import SketchHoverTrio, { TrioVariant } from "./SketchHoverTrio";
import PageGuideBoard from "./PageGuideBoard";

export default function FrameShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [hoveredNav, setHoveredNav] = useState<TrioVariant | null>(null);

  return (
    <div className="relative min-h-screen w-full">
      <AnimalSidebars />
      <PageGuideBoard />

      <header
        className={`relative z-40 mx-auto flex w-full max-w-4xl items-center justify-center px-6 pb-6 transition-all duration-300 ${
          isHome ? "pt-28 sm:pt-36" : "pt-16 sm:pt-20"
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center gap-8 sm:gap-14 font-[family-name:var(--font-hand)] text-[22px] text-[#f5e1cd]"
        >

          <div
            className="relative -translate-y-1.5 -rotate-3"
            onMouseEnter={() => setHoveredNav("home")}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <AnimatePresence>
              {hoveredNav === "home" && <SketchHoverTrio variant="home" />}
            </AnimatePresence>
            <Link
              href="/"
              className={`relative block px-2 py-1 transition-all duration-200 hover:-rotate-6 ${
                isHome ? "text-[#e35342]" : "text-[#f5e1cd]"
              }`}
            >
              :)
            </Link>
          </div>


          <div
            className="relative translate-y-2 rotate-2"
            onMouseEnter={() => setHoveredNav("about")}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <AnimatePresence>
              {hoveredNav === "about" && <SketchHoverTrio variant="about" />}
            </AnimatePresence>
            <Link
              href="/about"
              className="relative block px-2 py-1 transition-colors duration-200 hover:text-[#e35342]"
            >
              <span
                className={
                  pathname === "/about"
                    ? "underline decoration-[#e35342] decoration-wavy underline-offset-4"
                    : ""
                }
              >
                about
              </span>
            </Link>
          </div>


          <div
            className="relative -translate-y-1 -rotate-2"
            onMouseEnter={() => setHoveredNav("work")}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <AnimatePresence>
              {hoveredNav === "work" && <SketchHoverTrio variant="work" />}
            </AnimatePresence>
            <Link
              href="/work"
              className={`relative block px-2 py-1 transition-colors duration-200 hover:text-[#e35342] ${
                pathname === "/work"
                  ? "underline decoration-[#e35342] decoration-wavy underline-offset-4"
                  : ""
              }`}
            >
              Work
            </Link>
          </div>

          <div
            className="relative translate-y-1.5 rotate-1"
            onMouseEnter={() => setHoveredNav("resume")}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <AnimatePresence>
              {hoveredNav === "resume" && <SketchHoverTrio variant="resume" />}
            </AnimatePresence>
            <Link
              href="/resume"
              className={`relative block px-2 py-1 transition-colors duration-200 hover:text-[#e35342] ${
                pathname === "/resume"
                  ? "underline decoration-[#e35342] decoration-wavy underline-offset-4"
                  : ""
              }`}
            >
              Resume
            </Link>
          </div>

          <div
            className="relative -translate-y-1 -rotate-2"
            onMouseEnter={() => setHoveredNav("connect")}
            onMouseLeave={() => setHoveredNav(null)}
          >
            <AnimatePresence>
              {hoveredNav === "connect" && (
                <SketchHoverTrio variant="connect" />
              )}
            </AnimatePresence>
            <Link
              href="/connect"
              className={`relative block px-2 py-1 transition-colors duration-200 hover:text-[#e35342] ${
                pathname === "/connect"
                  ? "underline decoration-[#e35342] decoration-wavy underline-offset-4"
                  : ""
              }`}
            >
              Connect
            </Link>
          </div>
        </nav>
      </header>

      <div className="lg:px-24">{children}</div>
    </div>
  );
}
