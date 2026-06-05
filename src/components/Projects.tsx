"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { motion, AnimatePresence } from "framer-motion";
import ProjectModal from "./ProjectModal";
import Image from "next/image";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

import ProjectCardSkeleton from "./ProjectCardSkeleton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "GSAP MACBOOK",
    category: "Showcase Website",
    client: "Frontend Scope",
    desc: "A high-fidelity interactive MacBook showcase clone inspired by Apple's premier web craft. Built with extensive custom animation loops, scroll triggers, responsive viewports, and three-dimensional keyboard controls for a highly immersive showcase.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    link: "https://gsap-macbook-page-lac.vercel.app/",
    github: "https://github.com/SreeshanthReddy46/gsap-macbook",
    tags: ["React.js", "GSAP", "Tailwind CSS", "Three.js", "Cinematic Motion"],
    color: "#00f0ff",
    challenge: "Resolving viewport scaling and heavy rendering lags on lower-end devices during active 3D model scroll-linking.",
    solution: "Optimized requests with GSAP ScrollTrigger lagSmoothing, and offloaded 3D transforms directly to hardware-accelerated CSS layers.",
    outcome: "Secured steady 60fps frame rates across test devices and reduced page initialization latency by 45%.",
    snippet: `// Hardware-Accelerated 3D Transform Linked Matrix
gsap.to(modelRef.current.position, {
  z: scrollProgress * -5,
  y: Math.sin(scrollProgress * Math.PI) * 2,
  overwrite: 'auto'
});`
  },
  {
    title: "INTERVPREP AI",
    category: "AI Platform",
    client: "Fullstack Scope",
    desc: "An advanced, next-generation AI-driven technical mock interviewer platform. Equipped with natural language processing APIs, automated resume keyword parser engines, voice transcription support, and immediate actionable metric breakdowns to refine real-world interview responses.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
    link: "https://intervprep-ai.lovable.app",
    github: "https://github.com/SreeshanthReddy46/intervprep-ai",
    tags: ["Next.js", "React.js", "Gemini API", "PostgreSQL", "Tailwind CSS"],
    color: "#ff007f",
    challenge: "Preventing high latencies and overlapping transcription data when concurrent users request immediate generative mock interviews.",
    solution: "Designed an asynchronous server-sent events stream channel coupled with real-time audio batch-chunking compression queues.",
    outcome: "Slashed response wait latency by 58% and successfully handled over 100 parallel transcription threads without dropouts.",
    snippet: `// Reactive Chunked Audio SSE Stream Transmission Handler
const streamSpeechEngine = async (chunks) => {
  const compressed = compressAudio(chunks);
  const response = await fetch('/api/transcribe', {
    method: 'POST',
    body: compressed
  });
  return response.body.getReader();
};`
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  /* ─────────────────── Desktop (Horizontal GSAP Scroll) ─────────────────── */
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = scrollWrapperRef.current;
      if (!wrapper) return;

      const getScrollAmount = () => {
        const amount = wrapper.scrollWidth - window.innerWidth;
        return amount > 0 ? amount : window.innerWidth;
      };

      gsap.to(wrapper, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: desktopContainerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${wrapper.scrollWidth}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            const skewAmount = Math.max(-8, Math.min(8, velocity / -350));
            
            // Premium liquid card skew
            gsap.to(".project-card-desktop", {
              skewX: skewAmount,
              scale: 1 - Math.abs(skewAmount / 150),
              duration: 0.6,
              ease: "power3.out",
              overwrite: "auto",
            });
            
            gsap.to(".project-card-desktop", {
              skewX: 0,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              delay: 0.05,
            });
          },
        },
      });
    }, desktopContainerRef);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* ─────────────────── Desktop Component ─────────────────── */}
      <div
        id="work"
        ref={desktopContainerRef}
        className="hidden md:block h-screen w-full bg-background overflow-hidden relative border-t border-foreground/5 z-20 select-none"
      >
        {/* Section Heading */}
        <div className="absolute top-20 left-12 z-10">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-foreground/45 mb-2">Selected Works</p>
          <h2 className="text-6xl lg:text-7xl font-extrabold tracking-tighter uppercase leading-none">
            ENGINEERED <br />
            <span className="text-foreground/50 italic font-normal">CREATIONS</span>
          </h2>
        </div>

        {/* Scrollable Tracks */}
        <div
          ref={scrollWrapperRef}
          className="flex flex-nowrap w-max h-full items-center pl-[25vw] pr-[20vw]"
        >
          {loading ? (
            <>
              <ProjectCardSkeleton desktop />
              <ProjectCardSkeleton desktop />
            </>
          ) : (
            projects.map((project, i) => (
              <div
                key={i}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedProject(project)}
                className="
                  project-card project-card-desktop
                  w-[45vw] h-[55vh] flex-shrink-0 mx-8 relative
                  rounded-3xl border border-foreground/15 dark:border-white/10
                  overflow-hidden bg-foreground/[0.02] dark:bg-white/[0.02]
                  cursor-pointer group shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                  hover:shadow-[0_20px_50px_rgba(0,240,255,0.06)]
                  hover:-translate-y-2
                  transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                "
                style={{
                  borderColor: hoveredIndex === i ? project.color : undefined,
                  boxShadow: hoveredIndex === i ? `0 20px 50px ${project.color}15` : undefined,
                }}
              >
                {/* Dynamic Spotlight Glow */}
                <div 
                  className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${project.color}1c, transparent 70%)`
                  }}
                />

                {/* Image Frame */}
                <div className="w-full h-full relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="
                      object-cover select-none
                      filter grayscale opacity-60 scale-100
                      group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105
                      transition-all duration-[1s] ease-[cubic-bezier(0.16,1,0.3,1)]
                    "
                    priority={i === 0}
                  />
                  
                  {/* Card Glow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                {/* Glassmorphic Project Info Drawer - ALWAYS visible but highlights on hover */}
                <div 
                  className="
                    absolute bottom-0 left-0 right-0 p-6 md:p-8
                    bg-black/40 dark:bg-black/60 border-t border-white/10
                    backdrop-blur-md flex justify-between items-end
                    transition-all duration-500
                  "
                  style={{
                    backgroundColor: hoveredIndex === i ? `${project.color}0c` : undefined,
                    borderTopColor: hoveredIndex === i ? `${project.color}25` : undefined,
                  }}
                >
                  <div className="max-w-md text-white">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-white/50 mb-2 font-semibold">
                      <span>{project.year}</span>
                      <span>•</span>
                      <span>{project.category}</span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.tags.slice(0, 3).map((tag, j) => (
                        <span key={j} className="text-[10px] uppercase tracking-widest bg-white/10 border border-white/10 px-2 py-0.5 rounded-full text-white/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Circle */}
                  <div 
                    className="
                      w-12 h-12 rounded-full border border-white/20 flex items-center justify-center
                      bg-white/10 text-white shadow-md backdrop-blur-sm
                      group-hover:bg-white group-hover:text-black group-hover:scale-110 group-hover:border-white
                      transition-all duration-300 pointer-events-none
                    "
                  >
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ─────────────────── Mobile Component ─────────────────── */}
      <section
        id="work"
        className="md:hidden w-full bg-background border-t border-foreground/5 py-24 px-5 select-none"
      >
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-foreground/45 mb-2">Selected Works</p>
          <h2 className="text-4xl font-extrabold tracking-tighter uppercase leading-none">
            ENGINEERED <br />
            <span className="text-foreground/50 italic font-normal">CREATIONS</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {loading ? (
            <>
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </>
          ) : (
            projects.map((project, i) => (
              <motion.div
                key={i}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedProject(project)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                className="
                  project-card
                  flex flex-col rounded-3xl overflow-hidden
                  border border-foreground/15 dark:border-white/10
                  bg-foreground/[0.02] dark:bg-white/[0.02] shadow-[0_8px_24px_rgba(0,0,0,0.1)]
                  active:scale-[0.98] transition-transform duration-200 cursor-pointer
                "
                style={{
                  borderColor: hoveredIndex === i ? project.color : undefined,
                  boxShadow: hoveredIndex === i ? `0 8px 24px ${project.color}15` : undefined,
                }}
              >
                {/* Dynamic Spotlight Glow */}
                <div 
                  className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${project.color}14, transparent 75%)`
                  }}
                />

                {/* Image Frame */}
                <div className="w-full aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover filter grayscale opacity-75 scale-100 transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Gradient Frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  
                  {/* Text Details overlayed at bottom */}
                  <div 
                    className="
                      absolute bottom-0 left-0 right-0 p-5 text-white bg-black/40 backdrop-blur-sm border-t border-white/5 
                      flex justify-between items-end transition-all duration-300
                    "
                    style={{
                      backgroundColor: hoveredIndex === i ? `${project.color}0c` : undefined,
                      borderTopColor: hoveredIndex === i ? `${project.color}25` : undefined,
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/60 mb-1.5 font-semibold">
                        <span>{project.year}</span>
                        <span>•</span>
                        <span>{project.category}</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>
                    
                    {/* Action Icon */}
                    <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* ─────────────────── Unified Details Overlay Modal ─────────────────── */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
