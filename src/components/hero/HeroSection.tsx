"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Mail, Sparkles } from "lucide-react";
import FlockAtmosphere from "./FlockAtmosphere";

const DYNAMIC_WORDS = ["BUILDS.", "CODES.", "SOLVES."];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % DYNAMIC_WORDS.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  const currentWord = DYNAMIC_WORDS[index];

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none">
      {/* Distant Natural Flying Bird Atmosphere Layer */}
      <FlockAtmosphere />
      {/* ------------------------------------------------------------- */}
      {/* TOP HEADER NAVIGATION                                         */}
      {/* ------------------------------------------------------------- */}
      <header className="w-full flex justify-between items-center z-20">
        {/* Left: Location Pin & Name */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-2 font-mono-meta text-xs sm:text-sm font-bold tracking-widest text-white uppercase"
        >
          <MapPin className="w-4 h-4 text-white shrink-0" />
          <span>SHUBHAM SATI</span>
        </motion.div>

        {/* Right: Floating Capsule Navbar */}
        <motion.nav
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 sm:gap-6 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-lg text-xs font-medium text-white"
        >
          {/* Avatar / Profile Badge */}
          <div className="w-7 h-7 rounded-full bg-amber-400/90 border border-white/40 flex items-center justify-center text-slate-900 font-bold text-xs shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
          </div>

          {/* Navigation Links */}
          <div className="hidden sm:flex items-center gap-5 font-display-sans font-medium text-white/90">
            <a href="#work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
          </div>

          {/* Contact Button */}
          <a
            href="mailto:shubhamsati333@gmail.com"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-slate-900 font-semibold text-xs shadow hover:bg-white/90 active:scale-95 transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-slate-900" />
            <span>Work with me</span>
          </a>
        </motion.nav>
      </header>

      {/* ------------------------------------------------------------- */}
      {/* LEFT VERTICAL SIDEBAR LABEL                                   */}
      {/* ------------------------------------------------------------- */}
      <div className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20 pointer-events-none">
        <div className="w-px h-14 bg-white/30" />
        <span className="writing-vertical font-mono-meta text-[10px] tracking-[0.3em] text-white/75 uppercase whitespace-nowrap">
          CODE / DATA / PROBLEM SOLVING
        </span>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MAIN HEADLINE COMPOSITION (MATCHING REFERENCE EXACTLY)       */}
      {/* ------------------------------------------------------------- */}
      <main className="w-full max-w-6xl my-auto py-12 lg:pl-16 flex flex-col items-start z-20">
        {/* Intro Tag Line */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 sm:mb-6 flex items-center gap-2.5 font-mono-meta text-xs sm:text-sm font-semibold tracking-[0.2em] text-white/90 uppercase"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm" />
          <span>HELLO, I'M SHUBHAM SATI. A —</span>
        </motion.div>

        {/* Static Line: "Developer who" */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-hero-serif font-normal text-6xl sm:text-8xl md:text-9xl lg:text-[124px] xl:text-[142px] leading-[0.92] tracking-tight text-white editorial-text-shadow"
        >
          Developer who
        </motion.h1>

        {/* Dynamic Rotating Word: BUILDS. / CODES. / SOLVES. (Golden Yellow) */}
        <div className="relative overflow-hidden font-hero-serif text-6xl sm:text-8xl md:text-9xl lg:text-[124px] xl:text-[142px] leading-[1.1] pt-1 pb-3 sm:pb-4 mt-1 sm:mt-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentWord}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-hero-serif font-normal text-[#FFBE18] drop-shadow-sm whitespace-nowrap"
            >
              {currentWord}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* BOTTOM FOOTER METADATA                                        */}
      {/* ------------------------------------------------------------- */}
      <footer className="w-full flex justify-between items-end text-xs font-mono-meta tracking-widest text-white/70 z-20">
        <div className="lg:pl-16">
          <span>PORTFOLIO // 2026</span>
        </div>
        <div className="hidden sm:block text-right">
          <span>CREATIVE ENGINEER & ARCHITECT</span>
        </div>
      </footer>
    </div>
  );
}
