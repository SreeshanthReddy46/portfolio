"use client";

import Image from "next/image";
import { useState } from "react";
import PeepingPerson from "../PeepingPerson";

export default function AboutSheet() {
  const [bookHover, setBookHover] = useState(false);

  return (
    <>
      <div
        className="relative w-full max-w-3xl"
        onMouseEnter={() => setBookHover(true)}
        onMouseLeave={() => setBookHover(false)}
      >
        <PeepingPerson show={bookHover} />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 rotate-2 rounded-xl bg-[#e35342] shadow-2xl"
        />

        <div className="graph-paper relative z-10 rounded-xl border border-[#171717]/15 p-7 sm:p-12 text-[#171717] shadow-2xl">
          <p className="font-[family-name:var(--font-mono)] text-[26px] sm:text-[29px] leading-[1.2] text-[#171717]">
            Design &amp; Engineering
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-serif-tall)] text-3xl sm:text-4xl leading-snug text-[#171717]">
            Turning complex ideas into smooth, tactile, and interactive web experiences.
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 relative -rotate-1 rounded-sm bg-[#fae9d7] p-6 shadow-lg border border-[#171717]/15">
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-16 bg-[#e35342]/70 rotate-1"
              />
              <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-3">
                A few things about me...
              </h2>
              <ul className="space-y-1.5 font-[family-name:var(--font-hand)] text-xl text-[#171717]">
                <li>• Obsessed with motion &amp; micro-interactions</li>
                <li>• Exploring generative AI &amp; interactive tools</li>
                <li>•Focused on clarity, speed, and visual craft</li>
              </ul>
            </div>

            <div className="md:col-span-5 rotate-2 rounded-sm bg-white p-3 pb-7 shadow-xl">
              <div className="flex h-44 items-center justify-center bg-[#171717]">
                <span className="font-[family-name:var(--font-hand)] text-4xl text-[#f5e1cd]">
                  :)
                </span>
              </div>
              <p className="mt-3 text-center font-[family-name:var(--font-hand)] text-xl text-[#171717]">
                SKETCHBOOK
              </p>
            </div>
          </div>


          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 select-none">
            <div className="flex flex-wrap items-center gap-3">
              <span className="-rotate-2 inline-flex items-center gap-1.5 rounded-full border-2 border-[#e35342] bg-[#f9ebe0] px-4 py-1 font-[family-name:var(--font-hand)] text-base text-[#171717] shadow-sm">
                <span className="text-[#e35342]">★</span> BUILD WITH CARE
              </span>
              <span className="rotate-2 inline-flex items-center gap-1.5 rounded-md border-2 border-[#171717]/20 bg-[#e35342] px-4 py-1 font-[family-name:var(--font-hand)] text-base text-[#f9ebe0] shadow-sm">
                KEEP LEARNING
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Image
                src="/stickers/fox.png"
                alt="Fox sticker"
                width={44}
                height={44}
                className="h-11 w-11 -rotate-6 object-contain drop-shadow-sm"
              />
              <Image
                src="/stickers/giraffe.png"
                alt="Giraffe sticker"
                width={44}
                height={44}
                className="h-11 w-11 rotate-6 object-contain drop-shadow-sm"
              />
              <Image
                src="/stickers/flamingo.png"
                alt="Flamingo sticker"
                width={44}
                height={44}
                className="h-11 w-11 -rotate-3 object-contain drop-shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid w-full max-w-3xl grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="-rotate-1 rounded-xl bg-[#f9ebe0] p-7 text-[#171717] shadow-2xl">
          <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-3">
            What gives me energy
          </h2>
          <p className="text-sm leading-relaxed text-[#171717]/80">
            Crafting interfaces that respond physically, refining interaction details, and building software people genuinely enjoy using.
          </p>
        </div>

        <div className="rotate-1 rounded-xl bg-[#e35342] p-7 text-[#f9ebe0] shadow-2xl">
          <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#171717] mb-3">
            What I nerd out on
          </h2>
          <p className="text-sm leading-relaxed text-[#f9ebe0]/95">
            Animation choreography, shaders, expressive typography pairings, and clean component architecture.
          </p>
        </div>
      </div>
    </>
  );
}
