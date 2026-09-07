"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface BirdConfig {
  id: number;
  xOffset: number; // px relative to flock center
  yOffset: number; // px relative to flock center
  scale: number;
  flapDelay: number; // seconds
  flapDuration: number; // seconds
  opacity: number;
}

interface FlockInstance {
  id: number;
  startY: number; // vh
  midY: number; // vh
  endY: number; // vh
  duration: number; // seconds
  birds: BirdConfig[];
}

// Subtle distant bird SVG component with natural flap-glide cycle
function DistantBird({ bird }: { bird: BirdConfig }) {
  return (
    <div
      className="absolute top-0 left-0 pointer-events-none will-change-transform"
      style={{
        transform: `translate(${bird.xOffset}px, ${bird.yOffset}px) scale(${bird.scale})`,
        opacity: bird.opacity,
      }}
    >
      <svg
        width="28"
        height="18"
        viewBox="0 0 32 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <g
          style={{
            animation: `birdBodyBob ${bird.flapDuration}s ease-in-out infinite`,
            animationDelay: `${bird.flapDelay}s`,
          }}
        >
          {/* Aerodynamic distant body */}
          <ellipse cx="16" cy="10" rx="3" ry="1.2" fill="#1b2e4b" />

          {/* Left wing with flap -> glide animation */}
          <path
            d="M 14.5 10 Q 7.5 1.5 0.5 3.5 Q 7.5 6 14.5 10 Z"
            fill="#1b2e4b"
            style={{
              transformOrigin: "14.5px 10px",
              animation: `leftWingFlap ${bird.flapDuration}s ease-in-out infinite`,
              animationDelay: `${bird.flapDelay}s`,
            }}
          />

          {/* Right wing with flap -> glide animation */}
          <path
            d="M 17.5 10 Q 24.5 1.5 31.5 3.5 Q 24.5 6 17.5 10 Z"
            fill="#1b2e4b"
            style={{
              transformOrigin: "17.5px 10px",
              animation: `rightWingFlap ${bird.flapDuration}s ease-in-out infinite`,
              animationDelay: `${bird.flapDelay}s`,
            }}
          />
        </g>
      </svg>
    </div>
  );
}

export default function FlockAtmosphere() {
  const [flock, setFlock] = useState<FlockInstance | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const spawnFlock = () => {
    // Generate a gentle organic flock configuration (5 to 6 birds)
    const birdConfigs: BirdConfig[] = [
      { id: 1, xOffset: 0, yOffset: 0, scale: 0.85, flapDelay: 0, flapDuration: 2.3, opacity: 0.75 },
      { id: 2, xOffset: -38, yOffset: -16, scale: 0.7, flapDelay: 0.35, flapDuration: 2.5, opacity: 0.65 },
      { id: 3, xOffset: -42, yOffset: 20, scale: 0.75, flapDelay: 0.75, flapDuration: 2.2, opacity: 0.7 },
      { id: 4, xOffset: -82, yOffset: -28, scale: 0.6, flapDelay: 1.1, flapDuration: 2.6, opacity: 0.55 },
      { id: 5, xOffset: -88, yOffset: 14, scale: 0.65, flapDelay: 0.5, flapDuration: 2.4, opacity: 0.6 },
      { id: 6, xOffset: -125, yOffset: -6, scale: 0.55, flapDelay: 1.4, flapDuration: 2.7, opacity: 0.5 },
    ];

    // Varied gentle sky trajectories across the upper-to-mid horizon
    const trajectories = [
      { startY: 28, midY: 22, endY: 16, duration: 25 },
      { startY: 18, midY: 23, endY: 20, duration: 27 },
      { startY: 34, midY: 28, endY: 22, duration: 24 },
      { startY: 22, midY: 18, endY: 14, duration: 26 },
    ];

    const chosenTrajectory = trajectories[Math.floor(Math.random() * trajectories.length)];

    const newFlock: FlockInstance = {
      id: Date.now(),
      startY: chosenTrajectory.startY,
      midY: chosenTrajectory.midY,
      endY: chosenTrajectory.endY,
      duration: chosenTrajectory.duration,
      birds: birdConfigs,
    };

    setFlock(newFlock);

    // After flock finishes crossing (~duration * 1000ms), wait for a quiet sky interval (14–22s)
    const quietSkyWaitMs = chosenTrajectory.duration * 1000 + (14000 + Math.random() * 8000);

    timeoutRef.current = setTimeout(() => {
      setFlock(null);
      // Schedule next flock after a brief pause
      timeoutRef.current = setTimeout(() => {
        spawnFlock();
      }, 3000);
    }, quietSkyWaitMs);
  };

  useEffect(() => {
    // Initial quiet sky delay before the first flock appears (3.5s after hero loads)
    timeoutRef.current = setTimeout(() => {
      spawnFlock();
    }, 3500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5] select-none">
      <AnimatePresence>
        {flock && (
          <motion.div
            key={flock.id}
            initial={{
              x: "-18vw",
              y: `${flock.startY}vh`,
              opacity: 0,
            }}
            animate={{
              x: ["-18vw", "45vw", "118vw"],
              y: [`${flock.startY}vh`, `${flock.midY}vh`, `${flock.endY}vh`],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: flock.duration,
              ease: "linear",
              times: [0, 0.45, 1],
              opacity: {
                duration: flock.duration,
                times: [0, 0.08, 0.92, 1],
              },
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            {flock.birds.map((bird) => (
              <DistantBird key={bird.id} bird={bird} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
