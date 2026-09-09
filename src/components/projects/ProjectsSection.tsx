"use client";

import { useRef } from "react";
import { useScroll, useSpring, useTransform, motion } from "motion/react";
import Project01Jams from "./Project01Jams";
import Project02Retail from "./Project02Retail";
import Project03Gehu from "./Project03Gehu";

// Exact yellow color token established in the Hero section (BUILDS / CODES / SOLVES)
const HERO_YELLOW = "#FFBE18";

export default function ProjectsSection() {
  const transitionRef = useRef<HTMLDivElement>(null);

  // Monitor scroll progression across the dedicated transition zone (200vh)
  const { scrollYProgress } = useScroll({
    target: transitionRef,
    offset: ["start end", "end end"],
  });

  // Smooth responsive spring for physical, organic surface rising motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.0005,
  });

  // Translate the organic yellow surface from below the viewport (102%) up to full coverage (0%)
  const surfaceY = useTransform(smoothProgress, [0, 1], ["102%", "0%"]);

  return (
    <div
      ref={transitionRef}
      id="projects"
      className="relative z-20 w-full min-h-[200vh] select-none pointer-events-auto"
    >
      {/* ------------------------------------------------------------- */}
      {/* STICKY VIEWPORT REVEAL CONTAINER                              */}
      {/* Renders the organic yellow surface emerging smoothly from below */}
      {/* ------------------------------------------------------------- */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          style={{ y: surfaceY }}
          className="absolute inset-0 w-full h-[125vh] -top-[25vh] will-change-transform"
        >
          {/* ------------------------------------------------------------- */}
          {/* BROAD ASYMMETRIC ORGANIC TOP CREST                            */}
          {/* Creates the fluid rising boundary with NO strokes or borders  */}
          {/* ------------------------------------------------------------- */}
          <div className="w-full h-36 sm:h-52 md:h-64 overflow-hidden leading-none -mb-1 pointer-events-none">
            <svg
              viewBox="0 0 1440 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-full block"
            >
              <path
                d="M 0 120 C 260 30 520 180 820 70 C 1100 -20 1320 130 1440 60 L 1440 240 L 0 240 Z"
                fill={HERO_YELLOW}
              />
            </svg>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* SOLID HERO-YELLOW PROJECTS ENVIRONMENT BODY                   */}
          {/* Clean, bold, minimal surface in exact Hero yellow             */}
          {/* ------------------------------------------------------------- */}
          <div
            className="relative w-full h-screen overflow-hidden"
            style={{ backgroundColor: HERO_YELLOW }}
          />
        </motion.div>
      </div>

      {/* Continuation of pure Hero-yellow Projects environment */}
      <div
        className="relative w-full min-h-screen"
        style={{ backgroundColor: HERO_YELLOW }}
      >
        <Project01Jams />
        <Project02Retail />
        <Project03Gehu />
      </div>
    </div>
  );
}
