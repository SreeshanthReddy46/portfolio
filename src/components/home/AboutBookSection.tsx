"use client";

import Image from "next/image";

const BROWN_LINED_PAPERS = [
  {
    bg: "#d9b08c",
    rotate: "-1.2deg",
    clipOffset: "left-7",
    fontClass: "font-[family-name:var(--font-serif-tall)] text-[22px] sm:text-[24px] leading-[28px]",
    text: "Hi, I'm Sreeshanth, a third-year B.Tech CSE student in Hyderabad who builds at the line between design and AI. I started with UI/UX and frontend, teaching myself Figma and the web, and that background shapes how I build GenAI products: I care about the model and about whether a real person can actually use what it produces.",
  },
  {
    bg: "#cfa178",
    rotate: "1deg",
    clipOffset: "right-8",
    fontClass: "font-[family-name:var(--font-hand)] text-[22px] sm:text-[24px] leading-[28px]",
    text: "I've led teams across multiple hackathons, serve as a technical lead at my college, and run workshops for juniors.",
  },
  {
    bg: "#dfc0a0",
    rotate: "-0.7deg",
    clipOffset: "left-10",
    fontClass: "font-[family-name:var(--font-mono)] text-[14px] sm:text-[15px] leading-[28px]",
    text: "I speak English, Telugu, Hindi, Tamil, Malayalam, and German, which helps when the people I build for don't speak the language their software does, and I'm looking for GenAI engineering, AI/ML, and forward-deployed roles where I can take a messy real-world problem and ship something people use.",
  },
];

function PaperClip({ className }: { className: string }) {
  return (
    <svg
      width="22"
      height="46"
      viewBox="0 0 22 46"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-5 z-20 ${className}`}
    >
      <path
        d="M6 15V34a5 5 0 0010 0V10a7 7 0 00-14 0v22a9 9 0 0018 0V14"
        stroke="#4a403a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AboutBookSection() {
  return (
    <div id="about" className="pt-10 pb-4">

      <div className="mb-10 flex items-center justify-between border-t-2 border-dashed border-[#e35342]/40 pt-8">
        <h2 className="font-[family-name:var(--font-hand)] text-3xl sm:text-4xl text-[#e35342]">
          About me :)
        </h2>
        <span className="font-[family-name:var(--font-serif-tall)] italic text-xl text-[#e35342]/80">
          notes &amp; story
        </span>
      </div>


      <div className="flex flex-col gap-10">
        {BROWN_LINED_PAPERS.map((paper, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: paper.bg,
              transform: `rotate(${paper.rotate})`,
              backgroundImage:
                "linear-gradient(to right, transparent 38px, rgba(227, 83, 66, 0.28) 39px, transparent 40px), repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(23, 23, 23, 0.16) 28px)",
            }}
            className="relative rounded-sm border border-[#7c5636]/30 pl-14 pr-6 sm:pr-9 py-7 text-[#171717] shadow-[0_10px_28px_rgba(23,23,23,0.22)] transition-transform duration-300 hover:rotate-0"
          >
            <PaperClip className={paper.clipOffset} />
            <p className={paper.fontClass}>{paper.text}</p>
          </div>
        ))}
      </div>


      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 select-none">
        <div className="flex items-center gap-3">
          <Image
            src="/stickers/crocodile.png"
            alt="Crocodile sticker"
            width={48}
            height={48}
            className="h-12 w-12 -rotate-6 object-contain drop-shadow-sm"
          />
          <Image
            src="/stickers/elephant.png"
            alt="Elephant sticker"
            width={48}
            height={48}
            className="h-12 w-12 rotate-3 object-contain drop-shadow-sm"
          />
          <Image
            src="/stickers/giraffe.png"
            alt="Giraffe sticker"
            width={48}
            height={48}
            className="h-12 w-12 -rotate-3 object-contain drop-shadow-sm"
          />
          <Image
            src="/stickers/yak.png"
            alt="Yak sticker"
            width={48}
            height={48}
            className="h-12 w-12 rotate-6 object-contain drop-shadow-sm"
          />
          <Image
            src="/stickers/zebra.png"
            alt="Zebra sticker"
            width={48}
            height={48}
            className="h-12 w-12 -rotate-3 object-contain drop-shadow-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="-rotate-2 inline-flex items-center gap-1.5 rounded-md border-2 border-[#171717]/20 bg-[#f5e1cd] px-4 py-1 font-[family-name:var(--font-hand)] text-base text-[#171717] shadow-md">
            <span className="text-[#e35342]">✦</span> STAY CURIOUS
          </span>
          <span className="rotate-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#e35342] bg-[#171717] px-4 py-1 font-[family-name:var(--font-hand)] text-base text-[#f5e1cd] shadow-md">
            MAKE IT USEFUL :)
          </span>
        </div>
      </div>
    </div>
  );
}
