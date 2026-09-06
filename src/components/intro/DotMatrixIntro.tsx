"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface DotMatrixIntroProps {
  onFinish?: () => void;
}

export default function DotMatrixIntro({ onFinish }: DotMatrixIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const finishedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Dot Matrix Grid Dimensions
    const COLS = 140;
    const ROWS = 56;
    const GROUND_ROW = 44;

    let animationFrameId: number;
    let startTime: number | null = null;
    const TOTAL_DURATION = 5.4; // 5.4 seconds total sequence

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const render = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const p = Math.min(elapsed / TOTAL_DURATION, 1.0);

      const width = canvas.getBoundingClientRect().width;
      const height = canvas.getBoundingClientRect().height;

      const cellW = width / COLS;
      const cellH = height / ROWS;
      const dotRadius = Math.min(cellW, cellH) * 0.38;

      ctx.clearRect(0, 0, width, height);

      // Matrix buffers:
      // grid: 0 = off, 1 = standard white, 2 = bright white, 3 = dim white, 4 = green pipe
      const grid = new Uint8Array(COLS * ROWS);

      const setDot = (c: number, r: number, type = 1) => {
        const col = Math.round(c);
        const row = Math.round(r);
        if (col >= 0 && col < COLS && row >= 0 && row < ROWS) {
          grid[row * COLS + col] = type;
        }
      };

      // 1. Dotted Ground Path (White dots floating in darkness)
      for (let c = 0; c < COLS; c++) {
        setDot(c, GROUND_ROW, 1);
      }

      // 2. Dotted Obstacle 1 (Clean small hurdle at col 38)
      const obs1Center = 38;
      for (let r = GROUND_ROW - 5; r < GROUND_ROW; r++) {
        const span = (r - (GROUND_ROW - 5)) * 0.7;
        for (let c = obs1Center - span; c <= obs1Center + span; c++) {
          setDot(c, r, 1);
        }
      }

      // 3. Subtle Green Dotted Pipe (Destination at col 118)
      const pipeCenter = 118;
      const pipeLipRow = GROUND_ROW - 11; // row 33

      // Pipe rim / collar (wider top)
      for (let r = pipeLipRow; r <= pipeLipRow + 2; r++) {
        for (let c = pipeCenter - 4; c <= pipeCenter + 4; c++) {
          if (c === pipeCenter - 4 || c === pipeCenter + 4 || r === pipeLipRow || r === pipeLipRow + 2) {
            setDot(c, r, 4); // Green outline
          } else {
            setDot(c, r, 4); // Green interior
          }
        }
      }

      // Pipe vertical body
      for (let r = pipeLipRow + 3; r < GROUND_ROW; r++) {
        for (let c = pipeCenter - 3; c <= pipeCenter + 3; c++) {
          if (c === pipeCenter - 3 || c === pipeCenter + 3 || c % 2 === 0) {
            setDot(c, r, 4); // Green stem
          }
        }
      }

      // 4. Tiny Dotted Bird (Flying from right to left at head-height)
      // Bird appears around t = 1.8s and flies across until t = 4.2s
      if (elapsed > 1.8 && elapsed < 4.2) {
        const birdProgress = (elapsed - 1.8) / 2.4; // 0 to 1
        const birdCol = 135 - birdProgress * 110; // flies from 135 down to 25
        const birdRow = GROUND_ROW - 4 + Math.sin(elapsed * 6) * 0.8; // flying height
        const flap = Math.sin(elapsed * 18); // wing flap cycle

        // Bird Beak / Head (facing left)
        setDot(birdCol - 2, birdRow, 2);
        // Bird Body
        setDot(birdCol - 1, birdRow, 1);
        setDot(birdCol, birdRow, 1);
        setDot(birdCol + 1, birdRow, 1);

        // Bird Wings (animated flap)
        if (flap > 0.2) {
          // Wings Up
          setDot(birdCol, birdRow - 1, 1);
          setDot(birdCol + 0.5, birdRow - 2, 2);
        } else if (flap < -0.2) {
          // Wings Down
          setDot(birdCol, birdRow + 1, 1);
          setDot(birdCol + 0.5, birdRow + 2, 2);
        } else {
          // Wings Level
          setDot(birdCol, birdRow, 1);
          setDot(birdCol + 1, birdRow - 0.5, 1);
        }
      }

      // 5. Calculate Runner Motion & Trajectory
      let charCol = 10;
      let charBaseRow = GROUND_ROW - 1;
      let isJumping = false;
      let isEnteringPipe = false;
      let runCycle = elapsed * 16;

      if (p < 0.20) {
        // Run from col 10 to col 28
        const subP = p / 0.20;
        charCol = 10 + subP * 18;
        charBaseRow = GROUND_ROW - 1;
      } else if (p < 0.36) {
        // Jump 1 over Obstacle 1 (col 28 to 48, apex at 38)
        const subP = (p - 0.20) / 0.16;
        charCol = 28 + subP * 20;
        const jumpHeight = Math.sin(subP * Math.PI) * 11;
        charBaseRow = GROUND_ROW - 1 - jumpHeight;
        isJumping = true;
      } else if (p < 0.50) {
        // Run between obstacle and incoming bird (col 48 to 64)
        const subP = (p - 0.36) / 0.14;
        charCol = 48 + subP * 16;
        charBaseRow = GROUND_ROW - 1;
      } else if (p < 0.68) {
        // Jump 2 over the flying bird (col 64 to 86, apex at 75)
        const subP = (p - 0.50) / 0.18;
        charCol = 64 + subP * 22;
        const jumpHeight = Math.sin(subP * Math.PI) * 13.5;
        charBaseRow = GROUND_ROW - 1 - jumpHeight;
        isJumping = true;
      } else if (p < 0.78) {
        // Run toward the green pipe (col 86 to 108)
        const subP = (p - 0.68) / 0.10;
        charCol = 86 + subP * 22;
        charBaseRow = GROUND_ROW - 1;
      } else if (p < 0.88) {
        // Final leap onto the pipe opening (col 108 to 118)
        const subP = (p - 0.78) / 0.10;
        charCol = 108 + subP * 10;
        const jumpHeight = Math.sin(subP * Math.PI * 0.5) * 14;
        charBaseRow = GROUND_ROW - 1 - jumpHeight;
        isJumping = true;
      } else if (p < 0.97) {
        // Slide downward inside the green pipe
        const subP = (p - 0.88) / 0.09;
        charCol = pipeCenter;
        charBaseRow = (pipeLipRow - 1) + subP * 16;
        isEnteringPipe = true;
      } else {
        // Disappeared inside pipe
        charCol = pipeCenter;
        charBaseRow = GROUND_ROW + 10;
        isEnteringPipe = true;

        if (!finishedRef.current) {
          finishedRef.current = true;
          setIsVisible(false);
          if (onFinish) onFinish();
        }
      }

      // 6. Draw Dotted Human Runner Character
      const headY = charBaseRow - 8;
      const neckY = charBaseRow - 6;
      const hipY = charBaseRow - 3;

      const setCharDot = (c: number, r: number, intensity = 2) => {
        if (isEnteringPipe && r >= pipeLipRow) {
          return; // clipped inside pipe opening
        }
        setDot(c, r, intensity);
      };

      // Head
      setCharDot(charCol - 0.5, headY - 1, 2);
      setCharDot(charCol + 0.5, headY - 1, 2);
      setCharDot(charCol - 0.8, headY, 2);
      setCharDot(charCol, headY, 2);
      setCharDot(charCol + 0.8, headY, 2);

      // Spine / Torso
      setCharDot(charCol, neckY, 2);
      setCharDot(charCol, neckY + 1, 2);
      setCharDot(charCol, neckY + 2, 2);
      setCharDot(charCol, hipY, 2);

      if (isEnteringPipe) {
        // Vertical streamlined descent pose
        setCharDot(charCol - 1, neckY - 1, 1);
        setCharDot(charCol + 1, neckY - 1, 1);
        setCharDot(charCol - 1, neckY - 2, 1);
        setCharDot(charCol + 1, neckY - 2, 1);
        setCharDot(charCol, charBaseRow - 2, 1);
        setCharDot(charCol, charBaseRow - 1, 1);
        setCharDot(charCol, charBaseRow, 1);
      } else if (isJumping) {
        // Tucked jump pose
        setCharDot(charCol - 1.5, neckY - 0.5, 1);
        setCharDot(charCol + 1.5, neckY - 0.5, 1);
        setCharDot(charCol - 2.2, neckY - 1.2, 1);
        setCharDot(charCol + 2.2, neckY - 1.2, 1);

        setCharDot(charCol - 1.2, hipY + 1, 2);
        setCharDot(charCol + 1.2, hipY + 1, 2);
        setCharDot(charCol - 1.5, hipY + 2, 2);
        setCharDot(charCol + 1.5, hipY + 2, 2);
      } else {
        // Running stride
        const armSwing = Math.sin(runCycle);
        const legSwing = Math.sin(runCycle);

        // Arms
        setCharDot(charCol - 1 - armSwing * 1.5, neckY + 1, 1);
        setCharDot(charCol - 2 - armSwing * 2.2, neckY + 2 - armSwing * 0.8, 1);
        setCharDot(charCol + 1 + armSwing * 1.5, neckY + 1, 1);
        setCharDot(charCol + 2 + armSwing * 2.2, neckY + 2 + armSwing * 0.8, 1);

        // Left Leg
        const lKneeX = charCol - 1 + legSwing * 1.8;
        const lKneeY = hipY + 1.5;
        const lFootX = charCol - 1 + legSwing * 2.8;
        const lFootY = charBaseRow;
        setCharDot(lKneeX, lKneeY, 2);
        setCharDot(lFootX, lFootY, 2);

        // Right Leg
        const rKneeX = charCol + 1 - legSwing * 1.8;
        const rKneeY = hipY + 1.5;
        const rFootX = charCol + 1 - legSwing * 2.8;
        const rFootY = charBaseRow;
        setCharDot(rKneeX, rKneeY, 2);
        setCharDot(rFootX, rFootY, 2);
      }

      // 7. Render Active Dots Directly on Transparent/Black Canvas (No Box, No Border)
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const val = grid[r * COLS + c];
          if (val > 0) {
            const x = (c + 0.5) * cellW;
            const y = (r + 0.5) * cellH;

            if (val === 4) {
              // Subtle Green Pipe Dot
              ctx.fillStyle = "rgba(34, 197, 94, 0.95)";
              ctx.beginPath();
              ctx.arc(x, y, dotRadius * 1.0, 0, Math.PI * 2);
              ctx.fill();
            } else if (val === 2) {
              // Core Bright White Dot
              ctx.fillStyle = "rgba(255, 255, 255, 1.0)";
              ctx.beginPath();
              ctx.arc(x, y, dotRadius * 1.05, 0, Math.PI * 2);
              ctx.fill();
            } else if (val === 1) {
              // Standard White Dot
              ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
              ctx.beginPath();
              ctx.arc(x, y, dotRadius * 0.95, 0, Math.PI * 2);
              ctx.fill();
            } else if (val === 3) {
              // Dim White Accent Dot
              ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
              ctx.beginPath();
              ctx.arc(x, y, dotRadius * 0.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      if (!finishedRef.current) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="dot-matrix-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4 overflow-hidden select-none cursor-default"
        >
          {/* Frameless, seamless canvas centered directly on the black screen */}
          <div className="relative w-full max-w-[580px] aspect-[140/56] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              className="w-full h-full block"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
