"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Code2, 
  Terminal, 
  Layers, 
  Cpu, 
  Smartphone, 
  Globe, 
  Database, 
  GitBranch, 
  Workflow, 
  Layout, 
  Zap, 
  Compass, 
  Sparkles
} from "lucide-react";

// Structured tech stack data
const techCategories = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Designing hyper-fluid user interfaces and visual experiences.",
    icon: Layout,
    skills: [
      { name: "React.js", glow: "#00d8ff", icon: Code2 },
      { name: "Next.js", glow: "#ffffff", icon: Globe },
      { name: "TypeScript", glow: "#3178c6", icon: Layers },
      { name: "JavaScript", glow: "#f7df1e", icon: Cpu },
      { name: "Tailwind CSS", glow: "#38bdf8", icon: Smartphone },
      { name: "Framer Motion", glow: "#ff007f", icon: Sparkles },
      { name: "GSAP", glow: "#88ce02", icon: Zap },
      { name: "Three.js", glow: "#ff5500", icon: Compass },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    description: "Building scalable architectures, intelligent engines, and robust APIs.",
    icon: Terminal,
    skills: [
      { name: "Python", glow: "#3776ab", icon: Code2 },
      { name: "Java", glow: "#f89820", icon: Terminal },
      { name: "Firebase", glow: "#ffca28", icon: Database },
    ],
  },
  {
    id: "tools",
    title: "DevOps & Workflow",
    description: "Version control, containerization, and modern deployment pipelines.",
    icon: Workflow,
    skills: [
      { name: "Git", glow: "#f05032", icon: GitBranch },
      { name: "GitHub", glow: "#6e5494", icon: GitBranch },
      { name: "VS Code", glow: "#007acc", icon: Code2 },
      { name: "Vercel", glow: "#ffffff", icon: Globe },
      { name: "Figma", glow: "#f24e1e", icon: Sparkles },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const containerRef = useRef<HTMLDivElement>(null);

  // Stagger animation variables for skill cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="skills"
      ref={containerRef}
      className="py-24 md:py-36 w-full bg-background relative border-t border-foreground/5 overflow-hidden select-none"
    >
      {/* Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-10 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-gradient-to-tr from-[#00f0ff]/5 to-[#8a2be2]/5 blur-[120px] opacity-60" />
        <div className="absolute bottom-1/4 right-10 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-gradient-to-bl from-[#8a2be2]/5 to-[#ff007f]/5 blur-[120px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.5, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.25em] font-semibold text-foreground/60 mb-3"
            >
              Core Arsenal
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none"
            >
              TECHNICAL <span className="text-foreground/50 italic font-normal">EXPERTISE</span>
            </motion.h2>
          </div>
          
          {/* Category Tabs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 bg-foreground/[0.03] border border-foreground/10 rounded-full p-1.5 backdrop-blur-md self-start md:self-auto overflow-x-auto max-w-full"
          >
            {techCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`
                    relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider
                    flex items-center gap-2 transition-all duration-500 cursor-pointer whitespace-nowrap
                    ${isActive ? "text-background" : "text-foreground/60 hover:text-foreground hover:bg-foreground/[0.02]"}
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-foreground rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5" />
                  <span>{category.title.split(" ")[0]}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Selected Category Details & Skills Grid */}
        {techCategories.map((category) => {
          if (category.id !== activeCategory) return null;
          
          return (
            <div key={category.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Category Description */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-4 flex flex-col gap-6"
              >
                <div className="w-12 h-12 rounded-2xl bg-foreground/[0.03] border border-foreground/10 flex items-center justify-center text-foreground">
                  <category.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-3">
                    {category.title}
                  </h3>
                  <p className="text-base text-foreground/60 leading-relaxed max-w-sm">
                    {category.description}
                  </p>
                </div>
              </motion.div>

              {/* Right Column: Grid of Skills */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                {category.skills.map((skill, index) => {
                  const SkillIcon = skill.icon;
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ 
                        y: -6,
                        scale: 1.02,
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      style={{ 
                        // Inject CSS variable for brand color glow
                        "--glow-color": skill.glow 
                      } as React.CSSProperties}
                      className="
                        group relative flex flex-col items-center justify-center p-6 md:p-8
                        bg-foreground/[0.02] dark:bg-white/[0.02] 
                        border border-foreground/10 dark:border-white/10 rounded-2xl
                        backdrop-blur-md overflow-hidden cursor-default transition-all duration-300
                        hover:bg-foreground/[0.04] dark:hover:bg-white/[0.05]
                        hover:border-foreground/20 dark:hover:border-white/20
                        hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.4)]
                        dark:hover:shadow-[0_12px_40px_-15px_var(--glow-color)]
                      "
                    >
                      {/* Interactive Ambient Skill Card Glow (Fades in on hover) */}
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] dark:group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at center, ${skill.glow} 0%, transparent 70%)`
                        }}
                      />

                      {/* Floating Brand Glow Dot */}
                      <div 
                        className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: skill.glow }}
                      />

                      {/* Icon */}
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center mb-4 transition-all duration-500 bg-foreground/[0.03] dark:bg-white/[0.03] group-hover:scale-110"
                        style={{ color: skill.glow }}
                      >
                        <SkillIcon className="w-5 h-5" />
                      </div>

                      {/* Title */}
                      <span className="text-sm md:text-base font-semibold tracking-tight text-center text-foreground transition-colors duration-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
