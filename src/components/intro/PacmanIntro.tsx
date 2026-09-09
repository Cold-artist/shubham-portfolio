"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

// Exact yellow color token established in the Hero section
const HERO_YELLOW = "#FFBE18";
// Exact established sky blue from the portfolio's cloud shader environment
const PORTFOLIO_BLUE = "#3876ba";

const TOTAL_DOTS = 6;
const DOT_SPACING = 24; // px between dot centers
const DOT_RADIUS = 4.5; // px

export default function PacmanIntro({ onFinish }: { onFinish: () => void }) {
  // Current dot being consumed (0 to 5), or 6 when all consumed
  const [activeDotIndex, setActiveDotIndex] = useState(0);
  // Mouth angle (0° = closed, 36° = fully open)
  const [mouthAngle, setMouthAngle] = useState(0);
  // Track consumed state for each dot
  const [consumedDots, setConsumedDots] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  // Dot shift offset (moves remaining dots left as each dot is eaten)
  const [dotsOffset, setDotsOffset] = useState(0);

  useEffect(() => {
    // Sequence timing across ~3 seconds
    // 0.4s initial delay, then ~0.36s per dot cycle
    const dotTimings = [
      { start: 400, eat: 660, close: 720 },
      { start: 760, eat: 1020, close: 1080 },
      { start: 1120, eat: 1380, close: 1440 },
      { start: 1480, eat: 1740, close: 1800 },
      { start: 1840, eat: 2100, close: 2160 },
      { start: 2200, eat: 2480, close: 2540 },
    ];

    const timeouts: NodeJS.Timeout[] = [];

    dotTimings.forEach((timing, i) => {
      // 1. Mouth opens & dot begins moving in
      timeouts.push(
        setTimeout(() => {
          setActiveDotIndex(i);
          setMouthAngle(36);
          setDotsOffset(i * DOT_SPACING);
        }, timing.start)
      );

      // 2. Dot reaches center of mouth & vanishes
      timeouts.push(
        setTimeout(() => {
          setConsumedDots((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, timing.eat)
      );

      // 3. Mouth closes cleanly
      timeouts.push(
        setTimeout(() => {
          setMouthAngle(0);
        }, timing.close)
      );
    });

    // 4. Final clean pause & transition to Hero at 3.0s
    timeouts.push(
      setTimeout(() => {
        onFinish();
      }, 3000)
    );

    return () => {
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, [onFinish]);

  // Construct pure SVG circular Pac-Man form with dynamic mouth opening
  const R = 22; // radius
  const cx = 24;
  const cy = 24;
  const rad = (mouthAngle * Math.PI) / 180;
  const xTop = cx + R * Math.cos(-rad);
  const yTop = cy + R * Math.sin(-rad);
  const xBottom = cx + R * Math.cos(rad);
  const yBottom = cy + R * Math.sin(rad);

  // When mouth is closed (angle == 0), render clean circle; when open, render pie-slice cutout
  const pacmanPath =
    mouthAngle <= 1
      ? `M ${cx} ${cy - R} A ${R} ${R} 0 1 0 ${cx} ${cy + R} A ${R} ${R} 0 1 0 ${cx} ${cy - R} Z`
      : `M ${cx} ${cy} L ${xTop} ${yTop} A ${R} ${R} 0 1 0 ${xBottom} ${yBottom} Z`;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center select-none"
      style={{ backgroundColor: PORTFOLIO_BLUE }}
    >
      {/* Centered Minimal Geometric Pac-Man & Dots Composition */}
      <div className="relative flex items-center" style={{ width: 220, height: 60 }}>
        {/* 1. Yellow Geometric Pac-Man Form (Stationary on left, facing right) */}
        <div className="relative z-10 shrink-0" style={{ width: 48, height: 48 }}>
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            <path
              d={pacmanPath}
              fill={HERO_YELLOW}
              className="transition-all duration-100 ease-out"
            />
          </svg>
        </div>

        {/* 2. Individual Yellow Round Dots Stream (Moving sequentially into mouth) */}
        <div className="relative h-6 flex items-center ml-4 overflow-hidden w-40">
          <motion.div
            className="flex items-center"
            animate={{ x: -dotsOffset }}
            transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
          >
            {Array.from({ length: TOTAL_DOTS }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center shrink-0"
                style={{
                  width: DOT_SPACING,
                  height: DOT_SPACING,
                }}
              >
                <div
                  className={`rounded-full transition-opacity duration-75 ${
                    consumedDots[idx] ? "opacity-0" : "opacity-100"
                  }`}
                  style={{
                    width: DOT_RADIUS * 2,
                    height: DOT_RADIUS * 2,
                    backgroundColor: HERO_YELLOW,
                  }}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
