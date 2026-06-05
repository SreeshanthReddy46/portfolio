"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink, GitBranch } from "lucide-react";
import MagneticButton from "./MagneticButton";
import Image from "next/image";

interface Project {
  title: string;
  category: string;
  client: string;
  desc: string;
  year: string;
  image: string;
  link: string;
  github?: string;
  tags?: string[];
  color?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  snippet?: string;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Lock body scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  // Stagger variants for content reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
    >
      {/* High-fidelity Backdrop blur */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-2xl cursor-pointer"
        onClick={onClose}
      />

      {/* Main Glassmorphic Modal Box */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="
          relative w-full max-w-5xl h-[85vh] md:h-[80vh]
          bg-foreground/[0.03] dark:bg-white/[0.03]
          border border-foreground/15 dark:border-white/10 rounded-3xl
          shadow-[0_24px_80px_rgba(0,0,0,0.4)]
          overflow-y-auto z-10 flex flex-col lg:flex-row
          backdrop-blur-md select-text
        "
      >
        {/* Close Button */}
        <div className="absolute top-6 right-6 z-30">
          <MagneticButton>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="
                w-10 h-10 rounded-full bg-foreground text-background dark:bg-white dark:text-black
                flex items-center justify-center border border-foreground/10
                hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer
              "
            >
              <X className="w-5 h-5" />
            </button>
          </MagneticButton>
        </div>

        {/* Left Side: Preview Hero Image */}
        <div className="w-full lg:w-1/2 h-[40vh] lg:h-full relative overflow-hidden flex-shrink-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover select-none"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black/80 lg:from-transparent via-transparent to-transparent pointer-events-none" />
          
          {/* Accent border framing the image inside the card */}
          <div className="absolute inset-6 border border-white/20 rounded-2xl pointer-events-none" />
        </div>

        {/* Right Side: Scrollable Information Details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-1/2 p-8 md:p-12 lg:p-14 flex flex-col justify-between"
        >
          <div className="flex flex-col gap-6">
            {/* Project Year & Tags */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
              <span>{project.year}</span>
              <span>•</span>
              <span>{project.category}</span>
            </motion.div>

            {/* Title */}
            <motion.h3 
              variants={itemVariants} 
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter uppercase leading-[1.05]"
            >
              {project.title}
            </motion.h3>

            {/* Client/Type Info */}
            <motion.p 
              variants={itemVariants} 
              className="text-sm font-semibold uppercase tracking-widest"
              style={{ color: project.color || "#00f0ff" }}
            >
              Scope // {project.client}
            </motion.p>

            {/* Rich Description */}
            <motion.div variants={itemVariants} className="text-base text-foreground/70 leading-relaxed max-w-xl">
              <p>{project.desc}</p>
            </motion.div>

            {/* Dynamic Tags */}
            {project.tags && (
              <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="
                      text-[10px] md:text-xs uppercase tracking-widest px-3 py-1.5 rounded-full
                      bg-foreground/[0.03] dark:bg-white/[0.03]
                      border border-foreground/10 dark:border-white/10 text-foreground/75
                    "
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            )}

            {/* Case Study Deep Dive */}
            {(project.challenge || project.solution || project.outcome || project.snippet) && (
              <motion.div variants={itemVariants} className="border-t border-foreground/10 dark:border-white/10 pt-8 mt-6 flex flex-col gap-6">
                <h4 className="text-xs uppercase tracking-[0.25em] font-extrabold" style={{ color: project.color || "#00f0ff" }}>
                  Case Study Deep Dive
                </h4>
                
                {project.challenge && (
                  <div className="flex flex-col gap-1">
                    <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/45">1. The Challenge</h5>
                    <p className="text-sm text-foreground/80 leading-relaxed">{project.challenge}</p>
                  </div>
                )}

                {project.solution && (
                  <div className="flex flex-col gap-1">
                    <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/45">2. The Technical Solution</h5>
                    <p className="text-sm text-foreground/80 leading-relaxed">{project.solution}</p>
                  </div>
                )}

                {project.outcome && (
                  <div className="flex flex-col gap-1">
                    <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/45">3. Business/Performance Outcome</h5>
                    <p className="text-sm text-foreground/80 leading-relaxed">{project.outcome}</p>
                  </div>
                )}

                {project.snippet && (
                  <div className="flex flex-col gap-2">
                    <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/45">4. Core Implementation</h5>
                    <div className="relative rounded-2xl border border-foreground/10 dark:border-white/10 overflow-hidden bg-black/60 dark:bg-black/80 p-4">
                      {/* Fake code header */}
                      <div className="absolute top-3 right-4 flex gap-1.5 opacity-40">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto select-all pt-2" style={{ color: project.color || "#00f0ff" }}>
                        <code>{project.snippet}</code>
                      </pre>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Interactive Live Demo & GitHub Links */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row gap-4 pt-10 mt-auto"
          >
            {/* Live Link Button */}
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="
                flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl
                bg-foreground text-background dark:bg-white dark:text-black
                font-bold text-sm uppercase tracking-widest border border-transparent
                hover:bg-gradient-to-r hover:from-[#00f0ff] hover:to-[#8a2be2] hover:text-white
                active:scale-98 transition-all duration-300 text-center
              "
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demonstration</span>
            </a>

            {/* GitHub Button (Rendered if available, otherwise fallback) */}
            <a
              href={project.github || "https://github.com/SreeshanthReddy46"}
              target="_blank"
              rel="noreferrer"
              className="
                flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl
                bg-foreground/[0.03] dark:bg-white/[0.03]
                border border-foreground/15 dark:border-white/15
                font-bold text-sm uppercase tracking-widest text-foreground
                hover:bg-foreground hover:text-background dark:hover:bg-white dark:hover:text-black
                active:scale-98 transition-all duration-300 text-center
              "
            >
              <GitBranch className="w-4 h-4" />
              <span>Source Repository</span>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
