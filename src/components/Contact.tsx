"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Check, AlertCircle } from "lucide-react";

const formFieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.1 + i * 0.1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

const socialLinks = [
  { label: "Email", href: "mailto:sreeshanthreddy2529@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sreeshanth-reddy-444302341" },
  { label: "GitHub", href: "https://github.com/SreeshanthReddy46" },
];

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Form states
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Real-time validation helper
  const validateField = (name: string, value: string) => {
    let errMsg = "";
    if (name === "name") {
      if (!value.trim()) errMsg = "Name is required";
      else if (value.length < 2) errMsg = "Name must be at least 2 characters";
    }
    if (name === "email") {
      if (!value.trim()) errMsg = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errMsg = "Invalid email coordinates";
    }
    if (name === "message") {
      if (!value.trim()) errMsg = "Message coordinates are required";
      else if (value.trim().length < 10) errMsg = "Transmission must be at least 10 characters";
    }
    return errMsg;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name as keyof typeof touched]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger validation for all fields
    const nameErr = validateField("name", form.name);
    const emailErr = validateField("email", form.email);
    const msgErr = validateField("message", form.message);

    setTouched({ name: true, email: true, message: true });
    setErrors({ name: nameErr, email: emailErr, message: msgErr });

    if (nameErr || emailErr || msgErr) return;

    setIsSending(true);

    // Simulate futuristic transmission uplink delay
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
    }, 1800);
  };

  return (
    <section 
      ref={containerRef} 
      id="contact"
      className="py-24 md:py-36 relative overflow-hidden bg-background border-t border-foreground/5 z-10"
    >
      {/* Animated pulsing background light */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[300px] md:w-[700px] h-[300px] md:h-[700px] bg-gradient-to-tr from-[#00f0ff]/5 to-[#8a2be2]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-5 relative z-10">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-foreground/45 mb-3">Get In Touch</p>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-5 tracking-tighter uppercase leading-none">
            ESTABLISH <span className="text-foreground/50 italic font-normal">COMMUNICATION</span>
          </h2>
          <p className="text-sm md:text-base text-foreground/60 max-w-md mx-auto">
            Available for technical opportunities, creative partnerships, or digital inquiries.
          </p>

          {/* Staggered Social Links */}
          <div className="mt-8 flex justify-center gap-6 md:gap-8">
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="
                  relative text-xs uppercase tracking-widest font-semibold
                  text-foreground/60 hover:text-[#00f0ff] transition-colors duration-300 group
                "
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-1 h-px bg-gradient-to-r from-[#00f0ff] to-[#8a2be2] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Transitioning Form & Success Display */}
        <div className="max-w-2xl mx-auto min-h-[380px] relative">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <motion.div custom={0} variants={formFieldVariants} className="flex flex-col gap-1.5">
                    <div className="relative group">
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your Identity (Name)"
                        className={`
                          w-full bg-foreground/[0.02] dark:bg-white/[0.02] 
                          border ${errors.name ? "border-red-500/50" : "border-foreground/15 dark:border-white/10"} 
                          rounded-2xl px-5 py-4 text-sm text-foreground placeholder-foreground/35
                          focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/30
                          hover:border-foreground/30 dark:hover:border-white/20 transition-all duration-300 peer
                        `}
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00f0ff] to-[#8a2be2] opacity-0 peer-focus:opacity-10 blur-sm pointer-events-none transition-opacity duration-300" />
                    </div>
                    {touched.name && errors.name && (
                      <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-red-500/80 pl-2 font-semibold animate-pulse">
                        <AlertCircle className="w-3 h-3" />
                        {errors.name}
                      </span>
                    )}
                  </motion.div>

                  {/* Email Input */}
                  <motion.div custom={1} variants={formFieldVariants} className="flex flex-col gap-1.5">
                    <div className="relative group">
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Uplink Address (Email)"
                        className={`
                          w-full bg-foreground/[0.02] dark:bg-white/[0.02] 
                          border ${errors.email ? "border-red-500/50" : "border-foreground/15 dark:border-white/10"} 
                          rounded-2xl px-5 py-4 text-sm text-foreground placeholder-foreground/35
                          focus:outline-none focus:border-[#8a2be2] focus:ring-1 focus:ring-[#8a2be2]/30
                          hover:border-foreground/30 dark:hover:border-white/20 transition-all duration-300 peer
                        `}
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#8a2be2] to-[#00f0ff] opacity-0 peer-focus:opacity-10 blur-sm pointer-events-none transition-opacity duration-300" />
                    </div>
                    {touched.email && errors.email && (
                      <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-red-500/80 pl-2 font-semibold animate-pulse">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </span>
                    )}
                  </motion.div>
                </div>

                {/* Message Textarea */}
                <motion.div custom={2} variants={formFieldVariants} className="flex flex-col gap-1.5">
                  <div className="relative group">
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Coordinates & Message details..."
                      rows={6}
                      className={`
                        w-full bg-foreground/[0.02] dark:bg-white/[0.02] 
                        border ${errors.message ? "border-red-500/50" : "border-foreground/15 dark:border-white/10"} 
                        rounded-2xl px-5 py-4 text-sm text-foreground placeholder-foreground/35 resize-none
                        focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/30
                        hover:border-foreground/30 dark:hover:border-white/20 transition-all duration-300 peer
                      `}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00f0ff] to-[#8a2be2] opacity-0 peer-focus:opacity-10 blur-sm pointer-events-none transition-opacity duration-300" />
                  </div>
                  {touched.message && errors.message && (
                    <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-red-500/80 pl-2 font-semibold animate-pulse">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </span>
                  )}
                </motion.div>

                {/* Submit button */}
                <motion.div custom={3} variants={formFieldVariants} className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="
                      relative w-full py-4.5 rounded-2xl
                      bg-foreground text-background dark:bg-white dark:text-black
                      font-bold text-sm uppercase tracking-widest border border-transparent
                      flex items-center justify-center gap-3 overflow-hidden select-none
                      active:scale-[0.99] transition-transform duration-100 cursor-pointer disabled:pointer-events-none
                    "
                  >
                    {isSending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-background dark:border-black border-t-transparent rounded-full animate-spin" />
                        <span>BROADCASTING UPLINK...</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        <span>BEAM TRANSMISSION</span>
                      </>
                    )}
                  </button>
                </motion.div>
              </motion.form>
            ) : (
              // Stunning Success Screen State
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="
                  flex flex-col items-center justify-center text-center p-8 md:p-12
                  bg-foreground/[0.02] dark:bg-white/[0.02]
                  border border-green-500/20 dark:border-green-400/20 rounded-3xl
                  backdrop-blur-md shadow-[0_12px_40px_rgba(0,255,100,0.05)]
                "
              >
                {/* Glowing Success Ring */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-500 mb-6"
                >
                  <Check className="w-8 h-8" />
                </motion.div>

                <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-green-500 mb-4 leading-none">
                  TRANSMISSION SECURED
                </h3>
                
                <p className="text-sm md:text-base text-foreground/75 max-w-md mb-8 leading-relaxed">
                  Your coordinates have been beamed into my workspace. I will scan this packet and response-code to your frequency shortly!
                </p>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="
                    px-6 py-2.5 rounded-full border border-foreground/15 dark:border-white/15
                    text-xs font-bold uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background
                    dark:hover:bg-white dark:hover:text-black transition-colors duration-300 cursor-pointer
                  "
                >
                  SEND NEW TRANS-CHANNEL
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
