"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SketchHoverTrio from "../SketchHoverTrio";

export default function LookForSection() {
  const [aboutHover, setAboutHover] = useState(false);
  const [chatHover, setChatHover] = useState(false);

  return (
    <section
      id="contact"
      className="mt-28 grid w-full grid-cols-1 md:grid-cols-12 gap-8 items-center"
    >

      <div
        className="md:col-span-5 relative"
        onMouseEnter={() => setAboutHover(true)}
        onMouseLeave={() => setAboutHover(false)}
      >
        <AnimatePresence>
          {aboutHover && <SketchHoverTrio variant="about" offsetClass="-top-11" />}
        </AnimatePresence>
        <Link
          href="/about"
          className="group block -rotate-2 rounded-sm bg-[#f5e1cd] p-4 pb-8 text-[#171717] shadow-2xl transition-transform hover:rotate-0"
        >
          <div className="flex h-52 items-center justify-center bg-[#171717] text-[#f5e1cd]">
            <span className="font-[family-name:var(--font-hand)] text-4xl text-[#e35342]">
              :)
            </span>
          </div>
          <p className="mt-4 font-[family-name:var(--font-hand)] text-2xl text-[#171717]">
            What&apos;s the story?{" "}
            <span className="text-[#e35342] underline decoration-wavy underline-offset-4">
              About →
            </span>
          </p>
        </Link>
      </div>


      <div className="md:col-span-7 relative rounded-xl border-r-[10px] border-[#e35342] bg-[#f9ebe0] p-7 sm:p-9 text-[#171717] shadow-2xl">
        <h3 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-5">
          What I look for
        </h3>

        <ul className="divide-y divide-dashed divide-[#171717]/20 font-[family-name:var(--font-averia)] text-lg">
          {[
            "Impactful work",
            "Thoughtful, human-centered products",
            "Craft-obsessed engineering teams",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3 py-3">
              <span className="flex h-5 w-5 items-center justify-center rounded border-2 border-[#e35342] text-xs font-bold text-[#e35342]">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between">
          <div
            className="relative inline-block"
            onMouseEnter={() => setChatHover(true)}
            onMouseLeave={() => setChatHover(false)}
          >
            <AnimatePresence>
              {chatHover && (
                <SketchHoverTrio variant="chat" tone="coral" offsetClass="-top-11" />
              )}
            </AnimatePresence>
            <Link
              href="/connect"
              className="inline-block rounded-lg border-2 border-[#e35342] bg-[#e35342] px-5 py-2 font-[family-name:var(--font-hand)] text-xl text-[#f9ebe0] hover:bg-transparent hover:text-[#e35342] transition-colors"
            >
              let&apos;s connect!
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
