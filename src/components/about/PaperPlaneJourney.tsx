"use client";

import { useEffect, useRef, useState, useId } from "react";
import { useScroll, useSpring, useMotionValue } from "motion/react";

export default function PaperPlaneJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [mounted, setMounted] = useState(false);
  const [planePos, setPlanePos] = useState({ x: -80, y: 180, angle: 10, opacity: 0 });
  const [trailLength, setTrailLength] = useState(0);
  const [totalPathLength, setTotalPathLength] = useState(1000);
  const maskId = useId();

  // The EXACT continuous flight path terminating at the red-marked position (705, 972):
  // 1. Enters upper-left (-80, 180)
  // 2. Sweeps across above About header (500, 270)
  // 3. Sweeps down along right side (780, 480)
  // 4. Glides down-left diagonally through middle (300, 700)
  // 5. Sweeps into a wide organic loop around bottom-left (230, 900)
  // 6. Sweeps horizontally below the text to x ≈ 70% and finishes pointing DOWNWARD (705, 972)
  const pathD =
    "M -80 180 C 180 190, 360 250, 500 270 C 660 290, 800 360, 780 480 C 760 580, 540 640, 300 700 C 170 740, 140 830, 230 900 C 340 955, 540 955, 680 955 C 698 955, 705 962, 705 972";

  useEffect(() => {
    setMounted(true);
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      setTotalPathLength(len);
    }
  }, []);

  // Track raw scrollY to bind flight progression specifically to the Hero -> About transition zone
  const { scrollY } = useScroll();
  const rawProgress = useMotionValue(0);

  useEffect(() => {
    const unsub = scrollY.on("change", (latestY) => {
      const threshold = typeof window !== "undefined" ? window.innerHeight * 0.9 : 800;
      const p = Math.min(1, Math.max(0, latestY / threshold));
      rawProgress.set(p);
    });
    return () => unsub();
  }, [scrollY, rawProgress]);

  // Responsive spring physics: tightly tracks scroll with smooth organic gliding
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      if (!pathRef.current) return;

      const path = pathRef.current;
      const totalLen = path.getTotalLength();
      setTotalPathLength(totalLen);

      // Map progress:
      // 0.00 - 0.03: Hero only (plane hidden off-screen left)
      // 0.03 - 0.95: Complete flight path across the sky
      // 0.95 - 1.00+: Plane stays resting at the final downward position (never disappears)
      const clampedProgress = Math.max(0, Math.min(1, (latest - 0.03) / 0.92));
      const currentDist = clampedProgress * totalLen;
      setTrailLength(currentDist);

      // Exact coordinate along the SVG flight path
      const pt = path.getPointAtLength(currentDist);

      // Tangent angle calculation for natural, smooth nose orientation along the curve
      const delta = 2.5;
      const ptAhead = path.getPointAtLength(Math.min(currentDist + delta, totalLen));
      const ptBehind = path.getPointAtLength(Math.max(currentDist - delta, 0));
      const dx = ptAhead.x - ptBehind.x;
      const dy = ptAhead.y - ptBehind.y;
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

      // Opacity:
      // - 0 at top of Hero (latest < 0.03)
      // - 1.0 throughout the entire flight path
      // - Dips subtly to ~0.72 when passing across the middle text region (never disappears)
      // - Stays at 1.0 fully visible at the final stopping point!
      let opacity = 1.0;
      if (latest < 0.03) {
        opacity = 0;
      } else if (clampedProgress >= 0.45 && clampedProgress <= 0.65) {
        const textMid = 0.55;
        const distFromMid = Math.abs(clampedProgress - textMid) / 0.1;
        opacity = 0.72 + distFromMid * 0.28;
      } else {
        opacity = 1.0;
      }

      setPlanePos({
        x: pt.x,
        y: pt.y,
        angle: angleDeg,
        opacity,
      });
    });

    return () => unsubscribe();
  }, [smoothProgress]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 h-full w-full overflow-hidden z-[8] select-none"
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          {/* Mask to reveal trail length driven strictly by scroll progress */}
          <mask id={maskId}>
            <path
              d={pathD}
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeDasharray={`${totalPathLength} ${totalPathLength}`}
              strokeDashoffset={totalPathLength - trailLength}
              fill="none"
            />
          </mask>
        </defs>

        {/* Hidden reference path for exact mathematical point & tangent calculations */}
        <path ref={pathRef} d={pathD} stroke="none" fill="none" />

        {/* Warm Golden-Yellow Segmented Flight Trail terminating exactly with the plane */}
        <path
          d={pathD}
          stroke="#FFBE18"
          strokeWidth="2.8"
          strokeDasharray="18 24 34 22 14 28 44 26 16 32"
          strokeLinecap="round"
          mask={`url(#${maskId})`}
          opacity={planePos.opacity * 0.9}
        />

        {/* Solid, Geometric Warm-Yellow Paper Plane SVG */}
        {planePos.opacity > 0 && (
          <g
            transform={`translate(${planePos.x}, ${planePos.y}) rotate(${planePos.angle})`}
            opacity={planePos.opacity}
            className="will-change-transform"
          >
            {/* Centered around (0, 0) for precise path tracking with solid visual presence */}
            <g transform="translate(-24, -15) scale(1.05)">
              {/* Main Top Wing Facet (Bright Golden Yellow) */}
              <path
                d="M 46 14 L 4 2 L 14 14 Z"
                fill="#FFBE18"
                className="filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.22)]"
              />

              {/* Lower Shaded Wing Facet (Rich Warm Amber) */}
              <path
                d="M 46 14 L 4 26 L 14 14 Z"
                fill="#E5A50A"
              />

              {/* Underfold Center Keel (Deep Amber Tone) */}
              <path
                d="M 14 14 L 4 26 L 8 19 Z"
                fill="#C88402"
              />

              {/* Center Spine Crease Line */}
              <path
                d="M 46 14 L 4 14"
                stroke="#B45309"
                strokeWidth="0.85"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
