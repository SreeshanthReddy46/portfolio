"use client";

import { useRef, useState } from "react";

interface ProjectCardData {
  id: string;
  name: string;
  subtitle: string;
  points: string[];
  stack: string;
  surface: string;
  text: string;
  accent: string;
  rotateClass: string;
  offsetClass: string;
}

const LEFT_PROJECTS: ProjectCardData[] = [
  {
    id: "transformer",
    name: "Custom Transformer LLM",
    subtitle: "Decoder-only language model built from scratch in PyTorch",
    points: [
      "Multi-head self-attention with scaled dot-product scoring and causal masking.",
      "Rotary/sinusoidal positional encodings and RMSNorm pre-normalization.",
      "Trained with AdamW, cosine LR warmup, and FP16/BF16 mixed precision; evaluated via perplexity, greedy, and top-p decoding.",
    ],
    stack: "Python • PyTorch • Hugging Face Tokenizers • CUDA • Docker",
    surface: "bg-[#f9ebe0] border-2 border-[#e35342]",
    text: "text-[#171717]",
    accent: "text-[#e35342]",
    rotateClass: "-rotate-3",
    offsetClass: "md:-translate-x-3",
  },
  {
    id: "wren",
    name: "Wren",
    subtitle: "AI-powered security scanner for vibe coding (published on npm)",
    points: [
      "Open-source CLI that scans AI-generated code for exposed API keys and missing auth before deployment.",
      "Combines static analysis with an Anthropic Claude LLM reasoning layer to catch issues pattern matching misses.",
      "Built with Supabase (PostgreSQL + Row Level Security) and Inngest background job processing.",
    ],
    stack: "TypeScript • Next.js • Claude API • Supabase • Inngest • npm",
    surface: "bg-[#171717] border-2 border-[#f5e1cd]",
    text: "text-[#f5e1cd]",
    accent: "text-[#e35342]",
    rotateClass: "rotate-2",
    offsetClass: "md:translate-x-4 md:mt-6",
  },
];

const RIGHT_PROJECTS: ProjectCardData[] = [
  {
    id: "swastha-setu",
    name: "Swastha Setu",
    subtitle: "Voice-first multilingual rural healthcare triage & facility locator",
    points: [
      "Helps low-literacy rural users assess symptom urgency via a Gemini LLM triage pipeline.",
      "Integrates Sarvam AI speech-to-text and text-to-speech in native Indian languages for 100% voice interaction.",
      "Real-time hospital & clinic lookup via OpenStreetMap Overpass API with a rate-limited FastAPI backend.",
    ],
    stack: "React Native • Next.js • FastAPI • Gemini API • Sarvam AI • Supabase",
    surface: "bg-[#e35342] border-2 border-[#f5e1cd]/80",
    text: "text-[#171717]",
    accent: "text-[#f9ebe0]",
    rotateClass: "rotate-3",
    offsetClass: "md:translate-x-3",
  },
  {
    id: "intervprep",
    name: "IntervPrep AI",
    subtitle: "AI technical mock interviewer with voice & resume intelligence",
    points: [
      "Interactive mock interview engine with automated resume keyword parsing and real-time voice transcription.",
      "Asynchronous SSE audio-chunking pipeline for low-latency conversational feedback.",
      "Actionable metric breakdowns to refine technical interview responses.",
    ],
    stack: "Next.js • React • TypeScript • Gemini API • PostgreSQL • Tailwind",
    surface: "bg-[#d9b08c] border-2 border-[#171717]/25",
    text: "text-[#171717]",
    accent: "text-[#e35342]",
    rotateClass: "-rotate-2",
    offsetClass: "md:-translate-x-2 md:mt-6",
  },
];

function ProjectCard({
  project,
  isOpen,
  onToggle,
  onCardEnter,
  onCardLeave,
  onCardMove,
}: {
  project: ProjectCardData;
  isOpen: boolean;
  onToggle: () => void;
  onCardEnter: (e: React.MouseEvent<HTMLDivElement>) => void;
  onCardLeave: () => void;
  onCardMove: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      onClick={onToggle}
      onMouseEnter={onCardEnter}
      onMouseLeave={onCardLeave}
      onMouseMove={onCardMove}
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative flex min-h-[210px] sm:min-h-[240px] cursor-none flex-col justify-center rounded-2xl p-9 sm:p-12 shadow-2xl will-change-transform transition-all duration-400 hover:z-30 hover:scale-[1.06] hover:rotate-0 hover:shadow-[0_28px_70px_rgba(0,0,0,0.8)] ${
        project.surface
      } ${project.text} ${project.offsetClass} ${
        isOpen
          ? "z-30 scale-[1.06] rotate-0 shadow-[0_28px_70px_rgba(0,0,0,0.8)]"
          : `z-10 ${project.rotateClass}`
      }`}
    >

      <h3 className="font-[family-name:var(--font-serif-tall)] text-4xl sm:text-5xl leading-[1.08] tracking-tight">
        {project.name}
      </h3>


      <div
        style={{
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`grid transition-[grid-template-rows,opacity,margin] duration-400 ${
          isOpen
            ? "mt-4 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`font-[family-name:var(--font-hand)] text-xl leading-snug ${project.accent}`}
          >
            {project.subtitle}
          </p>

          <ul className="mt-3 space-y-2 text-sm leading-relaxed opacity-90">
            {project.points.map((pt, i) => (
              <li key={i} className="flex gap-2">
                <span>•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 border-t border-current/15 pt-3 font-[family-name:var(--font-mono)] text-xs opacity-75">
            {project.stack}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WorksShowcase() {
  const [tappedId, setTappedId] = useState<string | null>(null);
  const [showTaDa, setShowTaDa] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  const moveCursor = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }
  };

  const handleCardEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    moveCursor(e);
    setShowTaDa(true);
  };

  const handleCardLeave = () => {
    setShowTaDa(false);
  };

  return (
    <section id="works" className="relative mt-28 w-full max-w-5xl">

      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-50 -ml-8 -mt-5 select-none transition-opacity duration-150 ${
          showTaDa ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-1 -rotate-6 rounded-full border-2 border-[#171717] bg-[#f5e1cd] px-3 py-1 font-[family-name:var(--font-hand)] text-lg text-[#171717] shadow-[0_8px_20px_rgba(0,0,0,0.5)]">
          <span className="text-[#e35342]">✦</span>
          <span>ta-da!</span>
        </div>
      </div>

      <div className="mb-16 text-center">
        <h2 className="font-[family-name:var(--font-hand)] text-4xl sm:text-5xl text-[#f5e1cd]">
          My Works
        </h2>
        <p className="mt-2 font-[family-name:var(--font-serif-tall)] italic text-xl text-[#e35342]">
          hover a card to open the project
        </p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
        <div className="flex flex-col gap-12">
          {LEFT_PROJECTS.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              isOpen={tappedId === proj.id}
              onCardEnter={handleCardEnter}
              onCardLeave={handleCardLeave}
              onCardMove={moveCursor}
              onToggle={() =>
                setTappedId((prev) => (prev === proj.id ? null : proj.id))
              }
            />
          ))}
        </div>

        <div className="flex flex-col gap-12 md:mt-20">
          {RIGHT_PROJECTS.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              isOpen={tappedId === proj.id}
              onCardEnter={handleCardEnter}
              onCardLeave={handleCardLeave}
              onCardMove={moveCursor}
              onToggle={() =>
                setTappedId((prev) => (prev === proj.id ? null : proj.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
