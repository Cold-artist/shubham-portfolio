"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Exact yellow color token established in the Hero & Projects section
const HERO_YELLOW = "#FFBE18";
const DYNAMIC_WORDS = ["BUILD", "CREATE", "CODE", "SOLVE"];

export default function FinalSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % DYNAMIC_WORDS.length);
    }, 2400);

    return () => clearInterval(interval);
  }, []);

  const currentWord = DYNAMIC_WORDS[index];

  return (
    <section
      id="contact"
      className="relative z-30 w-full min-h-screen h-screen overflow-hidden select-none pointer-events-auto flex flex-col justify-between"
    >
      {/* ------------------------------------------------------------- */}
      {/* SINGLE FULLSCREEN RECTANGULAR OCEAN VIDEO BACKGROUND          */}
      {/* Clean, stable, horizontal top edge directly after Projects    */}
      {/* ------------------------------------------------------------- */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ objectPosition: "70% center" }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle Scoped Readability Overlay */}
      <div className="absolute inset-0 w-full h-full bg-black/25 pointer-events-none" />

      {/* ------------------------------------------------------------- */}
      {/* TOP SPACER / BREATHING ROOM                                   */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 w-full pt-8 sm:pt-12" />

      {/* ------------------------------------------------------------- */}
      {/* LEFT-ALIGNED EDITORIAL COMPOSITION                            */}
      {/* ------------------------------------------------------------- */}
      <main className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 flex flex-col items-start text-left my-auto">
        <div className="w-full max-w-[580px] lg:max-w-[620px] flex flex-col items-start text-left">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono-meta text-xs sm:text-sm font-semibold tracking-[0.25em] text-white/70 uppercase mb-5 sm:mb-7"
          >
            LET&apos;S CONNECT
          </motion.div>

          {/* Main Heading with Vertical Dynamic Word Replacement */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-hero-serif font-normal text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.04] tracking-tight text-white uppercase text-left"
          >
            <span className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
              <span>LET&apos;S</span>
              <span className="relative inline-flex overflow-hidden h-[1.15em] items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWord}
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-105%", opacity: 0 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block text-[#FFBE18]"
                  >
                    {currentWord}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span>SOMETHING</span>
            <br />
            <span>USEFUL.</span>
          </motion.h2>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shubhamsati333@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono-meta text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-white hover:text-[#FFBE18] transition-colors duration-300 py-2 px-4 rounded-full border border-white/20 hover:border-[#FFBE18]/40 bg-white/5 hover:bg-white/10 backdrop-blur-sm"
            >
              <span>GET IN TOUCH</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[#FFBE18]">
                →
              </span>
            </a>
          </motion.div>

          {/* Vertical-Only Social / Contact Icons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-4 sm:gap-4.5 mt-8 sm:mt-10"
          >
            {/* LinkedIn Icon */}
            <a
              href="https://www.linkedin.com/in/shubham-sati-55b6402a7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.46 1.46 0 1 0 0-2.92 1.46 1.46 0 0 0 0 2.92m1.37 9.74v-8.37H5.09v8.37h2.74z" />
              </svg>
            </a>

            {/* GitHub Icon */}
            <a
              href="https://github.com/Cold-artist"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* Mail / Envelope Icon */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shubhamsati333@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send Email via Gmail"
              className="text-white/70 hover:text-white transition-all duration-300 hover:translate-x-1"
            >
              <svg
                className="w-6 h-6 fill-none stroke-current stroke-[1.8]"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </motion.div>
        </div>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* SUBTLE FOOTER METADATA                                        */}
      {/* ------------------------------------------------------------- */}
      <footer className="relative z-10 w-full pb-6 sm:pb-8 text-left px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24">
        <span className="font-mono-meta text-[10px] sm:text-[11px] font-medium tracking-[0.25em] text-white/40 uppercase">
          &copy; 2026 SHUBHAM SATI
        </span>
      </footer>
    </section>
  );
}


