"use client";

import { motion } from "framer-motion";

export interface SocialItem {
  name: string;
  href: string;
  external: boolean;
  hairVariant: "wavy" | "spiky" | "cap";
  logo: React.ReactNode;
}

export const SOCIAL_ITEMS: SocialItem[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sreeshanth-reddy-444302341",
    external: true,
    hairVariant: "wavy",
    logo: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/SreeshanthReddy46",
    external: true,
    hairVariant: "spiky",
    logo: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:sreeshanthreddy2529@gmail.com",
    external: false,
    hairVariant: "cap",
    logo: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export function SocialHolderCard({
  item,
  idx,
  tone = "dark",
  className = "",
}: {
  item: SocialItem;
  idx: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const stroke = tone === "dark" ? "#f5e1cd" : "#171717";
  const bodyFill = tone === "dark" ? "#191919" : "#fae9d7";
  const signBg =
    tone === "dark"
      ? "bg-[#f5e1cd] text-[#171717]"
      : "bg-[#171717] text-[#f5e1cd]";

  return (
    <motion.a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      aria-label={item.name}
      whileHover={{ y: -6, scale: 1.05 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col items-center cursor-pointer select-none ${className}`}
    >
      <div
        className={`mb-1 flex items-center gap-2 rounded-xl border-2 border-[#e35342] px-4 py-2 shadow-lg transition-colors duration-200 group-hover:bg-[#e35342] group-hover:text-[#f9ebe0] ${signBg}`}
      >
        {item.logo}
        <span className="font-[family-name:var(--font-hand)] text-lg leading-none">
          {item.name}
        </span>
      </div>

      <div className="relative">
        <div
          className={`pointer-events-none absolute -right-12 top-6 z-20 rotate-6 rounded-lg border-2 border-[#e35342] px-2 py-0.5 font-[family-name:var(--font-hand)] text-xs leading-tight shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${
            tone === "dark"
              ? "bg-[#f5e1cd] text-[#171717]"
              : "bg-[#171717] text-[#f5e1cd]"
          }`}
        >
          click me!
          <span
            className={`absolute -left-1.5 top-2 h-2 w-2 rotate-45 border-b-2 border-l-2 border-[#e35342] ${
              tone === "dark" ? "bg-[#f5e1cd]" : "bg-[#171717]"
            }`}
          />
        </div>

        <svg
          width="104"
          height="104"
          viewBox="0 0 100 100"
          fill="none"
          className="overflow-visible"
        >
          <path
            d="M27 64C20 46 20 22 25 4"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M73 64C80 46 80 22 75 4"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx="25" cy="4" rx="4" ry="2.8" fill={stroke} />
          <ellipse cx="75" cy="4" rx="4" ry="2.8" fill={stroke} />

          <path d="M31 34c-2 0-3 2.5-2.5 5.5.4 2.3 1.6 3.5 3 3.2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M69 34c2 0 3 2.5 2.5 5.5-.4 2.3-1.6 3.5-3 3.2" stroke={stroke} strokeWidth="2" strokeLinecap="round" />

          <path
            d="M32 32c0-10 7.5-16 18-16s18 6 18 16v8c0 9.5-7.5 16.5-18 16.5S32 49.5 32 40v-8Z"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.5"
          />

          {item.hairVariant === "spiky" ? (
            <path
              d="M30 31l3-13 8 5 5-12 6 9 6-10 4 10 6-5 2 16c-4-5-8-8-13-7l-4-4-6 4-5-4-6 4-6 7Z"
              fill="#e35342"
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ) : item.hairVariant === "cap" ? (
            <path
              d="M30 32c-1-9 5-17 15-18 9-1 19 3 23 11 2 3 2 6 1 9-5-6-13-9-22-8-7 1-13 3-17 6Z"
              fill="#e35342"
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M30 32c0-11 8-18 20-18s20 7 20 18c-5-5-11-7-16-4-3 2-5 2-8 0-5-3-11-1-16 4Z"
              fill="#e35342"
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}

          <path d="M39 36c2.2-3.2 5.5-3.2 7.5 0" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M53.5 36c2.2-3.2 5.5-3.2 7.5 0" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />

          <circle cx="37" cy="43" r="3" fill="#e35342" opacity="0.65" />
          <circle cx="63" cy="43" r="3" fill="#e35342" opacity="0.65" />

          <path d="M50 37v5l-2 1" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          <path
            d="M40 46c3.5 7 16.5 7 20 0Z"
            fill="#e35342"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          <path d="M44.5 56v7M55.5 56v7" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />

          <path
            d="M20 94c3-22 11-31 30-31s27 9 30 31"
            fill={bodyFill}
            stroke={stroke}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M39 63l11 9 11-9"
            stroke="#e35342"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {idx === 1 && (
            <path
              d="M50 11v-5M42 13l-3-4M58 13l3-4"
              stroke="#e35342"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )}
        </svg>
      </div>
    </motion.a>
  );
}

export default function SocialHolders({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8 sm:gap-12">
      {SOCIAL_ITEMS.map((item, idx) => (
        <SocialHolderCard key={item.name} item={item} idx={idx} tone={tone} />
      ))}
    </div>
  );
}
