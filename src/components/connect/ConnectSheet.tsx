"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SketchHoverTrio from "../SketchHoverTrio";
import PeepingPerson from "../PeepingPerson";
import SocialHolders from "../SocialHolders";

export default function ConnectSheet() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sendHover, setSendHover] = useState(false);
  const [sheetHover, setSheetHover] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div
      className="relative w-full max-w-3xl"
      onMouseEnter={() => setSheetHover(true)}
      onMouseLeave={() => setSheetHover(false)}
    >
      <PeepingPerson show={sheetHover} mode="corners" />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 -rotate-1 rounded-xl bg-[#e35342] shadow-2xl"
      />

      <div className="graph-paper relative z-10 rounded-xl border border-[#171717]/15 p-7 sm:p-12 text-[#171717] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#171717]/20 pb-5">
          <div>
            <h1 className="font-[family-name:var(--font-serif-tall)] text-4xl sm:text-5xl text-[#171717]">
              Let&apos;s Connect
            </h1>
            <p className="mt-1 font-[family-name:var(--font-hand)] text-2xl text-[#e35342]">
              drop a note in the sketchbook :)
            </p>
          </div>
          <Image
            src="/stickers/fox.png"
            alt="Fox sticker"
            width={56}
            height={56}
            className="h-14 w-14 rotate-6 object-contain drop-shadow-sm"
          />
        </div>

        {sent ? (
          <div className="my-10 rounded-lg border-2 border-[#e35342] bg-[#fae9d7] p-8 text-center shadow-md">
            <p className="font-[family-name:var(--font-hand)] text-3xl text-[#e35342]">
              Note received!
            </p>
            <p className="mt-2 font-[family-name:var(--font-averia)] text-base text-[#171717]/80">
              Thanks for reaching out—will get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-5 cursor-pointer rounded-md border border-[#171717] px-4 py-1.5 font-[family-name:var(--font-hand)] text-lg text-[#171717] hover:bg-[#171717] hover:text-[#f5e1cd] transition-colors"
            >
              send another note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-hand)] text-xl text-[#171717]">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="rounded-md border border-[#171717]/25 bg-[#fae9d7] px-4 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#e35342] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-hand)] text-xl text-[#171717]">
                  Your Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="rounded-md border border-[#171717]/25 bg-[#fae9d7] px-4 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#e35342] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-[family-name:var(--font-hand)] text-xl text-[#171717]">
                Message
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building..."
                className="rounded-md border border-[#171717]/25 bg-[#fae9d7] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#e35342] focus:outline-none"
              />
            </label>

            <div className="mt-2 flex items-center justify-between">
              <div
                className="relative inline-block"
                onMouseEnter={() => setSendHover(true)}
                onMouseLeave={() => setSendHover(false)}
              >
                <AnimatePresence>
                  {sendHover && (
                    <SketchHoverTrio variant="chat" tone="coral" offsetClass="-top-11" />
                  )}
                </AnimatePresence>
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg border-2 border-[#e35342] bg-[#e35342] px-6 py-2 font-[family-name:var(--font-hand)] text-xl text-[#f9ebe0] hover:bg-transparent hover:text-[#e35342] transition-colors"
                >
                  send note →
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="mt-10 border-t border-dashed border-[#171717]/20 pt-8">
          <SocialHolders tone="light" />
        </div>
      </div>
    </div>
  );
}
