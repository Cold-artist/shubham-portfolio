"use client";

import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center px-6 sm:px-12 md:px-20 lg:px-28 py-28 sm:py-36 select-none"
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Refined Section Label with Yellow Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 sm:mb-12 flex items-center gap-2.5 font-mono-meta text-xs sm:text-sm font-bold tracking-[0.25em] text-[#0F172A] uppercase"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBE18] shadow-sm" />
          <span>ABOUT ME &nbsp;//&nbsp; PHILOSOPHY</span>
        </motion.div>

        {/* Main Statement — High Contrast Deep Navy Editorial Serif */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-hero-serif font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.2] text-[#0A192F] tracking-tight max-w-3xl mb-10 sm:mb-14"
        >
          "I like turning complex problems into clear, practical solutions."
        </motion.h2>

        {/* Supporting Paragraph — Readable Dark Slate Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 max-w-2xl text-base sm:text-lg md:text-[19px] leading-relaxed text-[#1E293B] font-display-sans font-normal"
        >
          <p>
            With a background in computer applications, I explore the space
            where data, technology, and ideas come together — building
            applications, analyzing information, and experimenting with new ways
            to solve problems.
          </p>

          <p>
            I'm naturally curious about how things work and always looking for
            better ways to build, understand, and improve. My approach is simple:
            stay curious, think critically, pay attention to the details, and
            keep building.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
