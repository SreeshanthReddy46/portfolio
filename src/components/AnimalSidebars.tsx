"use client";

import React from "react";

interface AnimalSketchItem {
  name: string;
  bgGlow: string;
  svg: React.ReactNode;
}

const LEFT_ANIMALS: AnimalSketchItem[] = [
  {
    name: "Cow",
    bgGlow: "radial-gradient(circle, rgba(245,225,205,0.2) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M10 24c0-7 6-11 15-11 6 0 11 3 13 8l2 9H12l-2-6z" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M31 13l-2-5M36 14l2-5M30 16c-3 1-5 3-5 5" stroke="#e35342" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="38" cy="24" rx="4.5" ry="3.5" stroke="#e35342" strokeWidth="1.4" />
        <path d="M15 30v7M20 30v7M30 30v7M35 30v7M10 24c-3 2-3 7-2 10" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 19c3 0 5 2 4 5-2 2-5 1-6-1s0-4 2-4z" stroke="#e35342" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    name: "Crocodile",
    bgGlow: "radial-gradient(circle, rgba(227,83,66,0.2) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M6 31c4 4 12 4 20 1l14-5-5-5-9 3-4-4-16 10z" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 27l2-3 3 2 3-3 3 2 3-3 3 2" stroke="#e35342" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 23l1 2 2-1 1 2 2-1" stroke="#f5e1cd" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M17 33l-1 4M28 31l1 4" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Yak",
    bgGlow: "radial-gradient(circle, rgba(227,83,66,0.22) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M10 22c0-7 7-11 15-10 6 1 11 5 12 12v8H12l-2-10z" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M29 15c-2-5-1-8 2-9M36 16c3-4 4-7 2-9" stroke="#e35342" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M15 32v6M20 32v6M29 32v6M34 32v6M10 24c-3 0-4-3-3-5" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="32" cy="21" r="1.1" fill="#e35342" />
      </svg>
    ),
  },
  {
    name: "Flamingo",
    bgGlow: "radial-gradient(circle, rgba(227,83,66,0.22) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M16 25c0-4 4-7 9-7s9 3 9 7c0 4-4 6-9 6s-9-2-9-6z" stroke="#e35342" strokeWidth="1.5" />
        <path d="M26 19c-2-6 0-12 5-12 3 0 5 2 5 5l3 4-3 2" stroke="#e35342" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 31v11M24 35l-6 2 5 3" stroke="#f5e1cd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 42c4-1 12-1 16 0" stroke="#f5e1cd" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const RIGHT_ANIMALS: AnimalSketchItem[] = [
  {
    name: "Fox",
    bgGlow: "radial-gradient(circle, rgba(227,83,66,0.22) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M14 28c2-5 7-7 13-6l4-7 3 6 5-3-2 7c2 2 2 5-2 7l-13 2-8-6z" stroke="#e35342" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 28c-5-2-8-7-6-12 3 2 6 5 7 9" stroke="#f5e1cd" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M18 33l-4 5M29 33l4 5" stroke="#f5e1cd" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Elephant",
    bgGlow: "radial-gradient(circle, rgba(245,225,205,0.2) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M11 26c0-8 6-13 15-13 6 0 11 4 12 10 1 4 3 6 5 5" stroke="#f5e1cd" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11 26v12h5v-7h10v7h5v-8" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M24 18c-3 0-4 3-4 6s1 5 4 5c2 0 3-2 3-5s-1-6-3-6z" stroke="#e35342" strokeWidth="1.4" />
        <path d="M35 25c2 1 4 1 5-1" stroke="#e35342" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Giraffe",
    bgGlow: "radial-gradient(circle, rgba(227,83,66,0.22) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M13 31c0-4 4-6 11-6h4V11l6 2-2 4v14H13z" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M28 11l-1-4M31 11l1-4M15 31v9M25 31v9" stroke="#f5e1cd" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="19" cy="28" r="1.4" stroke="#e35342" strokeWidth="1.2" />
        <circle cx="29" cy="21" r="1.4" stroke="#e35342" strokeWidth="1.2" />
        <circle cx="30" cy="15" r="1.2" stroke="#e35342" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    name: "Zebra",
    bgGlow: "radial-gradient(circle, rgba(245,225,205,0.2) 0%, transparent 70%)",
    svg: (
      <svg width="56" height="56" viewBox="0 0 48 48" fill="none">
        <path d="M12 28c0-6 5-9 13-9l4-8 6 4-2 6v10H12v-3z" stroke="#f5e1cd" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M15 31v8M20 31v8M29 31v8M33 31v8" stroke="#f5e1cd" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M17 20l2 6M22 19l2 7M27 15l4 2M28 19l4 2" stroke="#e35342" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

function SidebarColumn({
  items,
  side,
}: {
  items: AnimalSketchItem[];
  side: "left" | "right";
}) {
  const tiled = Array.from({ length: 14 }, () => items).flat();

  return (
    <aside
      aria-label={side === "left" ? "Left animal sketches" : "Right animal sketches"}
      className={`absolute top-0 bottom-0 ${
        side === "left" ? "left-0" : "right-0"
      } z-30 hidden lg:flex w-20 flex-col overflow-y-clip select-none`}
    >
      {tiled.map((animal, idx) => (
        <div
          key={idx}
          className="group relative flex h-[68px] w-20 shrink-0 items-center justify-center cursor-pointer"
        >

          <div
            style={{ background: animal.bgGlow }}
            className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-300 ease-out group-hover:opacity-100"
          />


          <div
            style={{ transform: `rotate(${idx % 2 === 0 ? "-4deg" : "4deg"})` }}
            className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0"
          >
            {animal.svg}
          </div>


          <span
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-serif-tall)] italic text-2xl tracking-wide text-[#f5e1cd] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] ${
              side === "left"
                ? "left-full ml-1 -translate-x-2 group-hover:translate-x-0"
                : "right-full mr-1 translate-x-2 group-hover:translate-x-0"
            }`}
          >
            {animal.name}
          </span>
        </div>
      ))}
    </aside>
  );
}

export default function AnimalSidebars() {
  return (
    <>
      <SidebarColumn items={LEFT_ANIMALS} side="left" />
      <SidebarColumn items={RIGHT_ANIMALS} side="right" />
    </>
  );
}
