"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import PeepingPerson from "../PeepingPerson";
import SketchHoverTrio from "../SketchHoverTrio";

const SKILL_GROUPS = [
  {
    group: "Languages",
    items: "Python, JavaScript, TypeScript, C++",
  },
  {
    group: "Frontend",
    items: "Next.js, React.js, Tailwind CSS, HTML",
  },
  {
    group: "GenAI & ML",
    items: "PyTorch, RAG, LangChain, LangGraph, Multi-Agent Systems, Fine-Tuning",
  },
  {
    group: "Backend & Data",
    items: "FastAPI, PostgreSQL, Supabase, ChromaDB, Docker",
  },
];

const PROJECTS = [
  {
    name: "Custom Transformer LLM from Scratch",
    stack: "Python • PyTorch • CUDA • Docker",
    detail:
      "Decoder-only Transformer with multi-head self-attention, rotary/sinusoidal encodings, RMSNorm, AdamW, and FP16/BF16 mixed-precision training.",
  },
  {
    name: "Wren — AI Security Scanner",
    stack: "TypeScript • Next.js • Claude API • Supabase • Inngest • npm",
    detail:
      "Published open-source CLI scanning AI-generated code for exposed keys and missing auth via static analysis + LLM reasoning.",
  },
  {
    name: "Swastha Setu — Voice-First Health Triage",
    stack: "React Native • Next.js • FastAPI • Gemini API • Sarvam AI",
    detail:
      "Multilingual voice-first healthcare triage and real-time facility locator for low-literacy rural users.",
  },
];

const CERTIFICATIONS = [
  "Anthropic — Advanced Model Context Protocol (MCP)",
  "Anthropic — AI Fluency for Students",
  "OpenAI — Agents and Workflow",
  "Cisco Networking Academy — Introduction to Modern AI",
];

export default function ResumeSheet() {
  const [sheetHover, setSheetHover] = useState(false);
  const [connectHover, setConnectHover] = useState(false);

  return (
    <div
      className="relative w-full max-w-3xl"
      onMouseEnter={() => setSheetHover(true)}
      onMouseLeave={() => setSheetHover(false)}
    >
      <PeepingPerson show={sheetHover} />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 rotate-1 rounded-xl bg-[#e35342] shadow-2xl"
      />

      <div className="graph-paper relative z-10 rounded-xl border border-[#171717]/15 p-7 sm:p-12 text-[#171717] shadow-2xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-[#171717]/25 pb-5">
          <div>
            <p className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342]">
              curriculum vitae
            </p>
            <h1 className="font-[family-name:var(--font-serif-tall)] text-4xl sm:text-5xl text-[#171717]">
              Resume
            </h1>
          </div>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#171717]/65">
            GenAI • AI/ML • Frontend
          </p>
        </div>

        <p className="mt-6 font-[family-name:var(--font-averia)] text-base sm:text-lg leading-relaxed text-[#171717]/90">
          B.Tech CSE student building production-style GenAI tools and interactive web products at the intersection of UI/UX and AI engineering.
        </p>

        <div className="mt-8">
          <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-3">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILL_GROUPS.map((g) => (
              <div
                key={g.group}
                className="rounded-md border border-[#171717]/15 bg-[#fae9d7] p-3.5"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#e35342]">
                  {g.group}
                </p>
                <p className="mt-1 text-sm text-[#171717]/85">{g.items}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-3">
            Selected Projects
          </h2>
          <div className="flex flex-col gap-3.5">
            {PROJECTS.map((p) => (
              <div
                key={p.name}
                className="rounded-md border border-[#171717]/15 bg-[#fae9d7] p-4"
              >
                <h3 className="font-[family-name:var(--font-serif-tall)] text-2xl text-[#171717]">
                  {p.name}
                </h3>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-[#e35342]">
                  {p.stack}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#171717]/80">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-[family-name:var(--font-hand)] text-2xl text-[#e35342] mb-3">
            Certifications
          </h2>
          <ul className="space-y-1.5 font-[family-name:var(--font-averia)] text-sm sm:text-base text-[#171717]/85">
            {CERTIFICATIONS.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="text-[#e35342]">•</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#171717]/20 pt-6">
          <span className="font-[family-name:var(--font-hand)] text-xl text-[#171717]/75">
            Seeking GenAI, AI/ML &amp; FDE roles
          </span>
          <div
            className="relative inline-block"
            onMouseEnter={() => setConnectHover(true)}
            onMouseLeave={() => setConnectHover(false)}
          >
            <AnimatePresence>
              {connectHover && (
                <SketchHoverTrio variant="connect" tone="coral" offsetClass="-top-11" />
              )}
            </AnimatePresence>
            <a
              href="/resume/Sreeshanth_Reddy_Resume.pdf"
              download="Sreeshanth_Reddy_Resume.pdf"
              className="inline-block rounded-lg border-2 border-[#e35342] bg-[#e35342] px-5 py-2 font-[family-name:var(--font-hand)] text-xl text-[#f9ebe0] hover:bg-transparent hover:text-[#e35342] transition-colors"
            >
              request full copy ↓
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
