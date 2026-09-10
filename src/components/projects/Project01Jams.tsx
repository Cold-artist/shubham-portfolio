"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Project01Jams() {
  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col items-center select-none">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        
        {/* ------------------------------------------------------------- */}
        {/* TOP ROW: EDITORIAL PROJECT NUMBER INDICATOR                   */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex justify-between items-center mb-6 sm:mb-8 text-[#0F172A]"
        >
          <span className="font-mono-meta text-xs sm:text-sm font-bold tracking-[0.25em] opacity-70 uppercase">
            01 / 03
          </span>
          <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-widest opacity-60 uppercase hidden sm:inline-block">
            FEATURED PROJECT
          </span>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* PRIMARY PROJECT HERO VISUAL (65-75% VISUAL ATTENTION)         */}
        {/* Large, beautifully presented digital product exhibition       */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full group"
        >
          <div className="w-full rounded-2xl sm:rounded-3xl bg-slate-900/10 p-2 sm:p-3 md:p-3.5 backdrop-blur-md shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18),0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-500 hover:scale-[1.006] hover:shadow-[0_30px_70px_-15px_rgba(15,23,42,0.22)]">
            
            {/* Browser Top Window Chrome Bar */}
            <div className="w-full rounded-t-xl sm:rounded-t-2xl bg-[#0F172A] px-4 py-3 flex items-center justify-between border-b border-slate-800">
              {/* Left: Window Control Indicators */}
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80 inline-block" />
              </div>

              {/* Center: Minimal Address URL Bar */}
              <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/50 text-[11px] font-mono-meta text-slate-300 font-medium tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>jamshomecare.com</span>
              </div>

              {/* Right: Balance spacer */}
              <div className="w-12 hidden sm:block" />
            </div>

            {/* JAMS Homecare Digital Platform Image Presentation */}
            <div className="w-full rounded-b-xl sm:rounded-b-2xl bg-[#FAFAF9] overflow-hidden border-t-0 border border-slate-200/60 shadow-inner">
              <Image
                src="/projects/jamshomecare.png"
                alt="JAMS Homecare Platform"
                width={1845}
                height={980}
                className="w-full h-auto object-cover block"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* MINIMAL SUPPORTING EDITORIAL TYPOGRAPHY                       */}
        {/* Elegant, clean hierarchy supporting the main visual           */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-10 sm:mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-[#0F172A]"
        >
          {/* Left: Project Title & Subtitle */}
          <div className="flex flex-col items-start">
            <h2 className="font-hero-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[54px] tracking-tight leading-[1.05] text-[#0A192F]">
              JAMS HOMECARE
            </h2>
            <p className="font-display-sans text-sm sm:text-base md:text-lg font-medium text-[#1E293B]/80 mt-2">
              Full-Stack Healthcare &amp; E-Commerce Platform
            </p>
          </div>

          {/* Right: Minimal Discreet Meta / Tech Stack */}
          <div className="flex flex-col sm:items-end">
            <span className="font-mono-meta text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#0F172A]/60 uppercase">
              PYTHON · FLASK · POSTGRESQL · CLOUDINARY · RAZORPAY · RENDER
            </span>
          </div>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* MINIMAL EDITORIAL CTA BUTTON                                  */}
        {/* Tactile, physical press feel in high-contrast deep slate      */}
        {/* ------------------------------------------------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-8 sm:mt-10 flex items-center justify-start"
        >
          <a
            href="https://jams-homecare.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F172A] text-white font-mono-meta text-xs font-bold tracking-[0.18em] uppercase transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#1E293B] hover:shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)] active:translate-y-0 active:scale-[0.98] active:shadow-sm cursor-pointer"
          >
            <span>VISIT SITE</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FFBE18] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
