"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface WelcomeTransitionProps {
  onFinish?: () => void;
}

interface FieldItem {
  text: string;
  lang: string;
  sizeClass: string;
  posClass: string;
  delay: number;
  driftY?: number;
  dir?: "rtl" | "ltr";
}

const FIELD_ITEMS: FieldItem[] = [
  // Top quadrant - refined editorial scale
  { text: "नमस्ते", lang: "Hindi", sizeClass: "text-lg sm:text-2xl md:text-3xl font-bold", posClass: "top-[14%] left-[10%] sm:left-[16%]", delay: 0.05, driftY: -8 },
  { text: "வணக்கம்", lang: "Tamil", sizeClass: "text-base sm:text-xl md:text-2xl font-semibold", posClass: "top-[15%] right-[10%] sm:right-[18%]", delay: 0.15, driftY: -6 },
  { text: "નમસ્તે", lang: "Gujarati", sizeClass: "text-sm sm:text-lg md:text-xl font-medium", posClass: "top-[24%] left-[48%] -translate-x-1/2", delay: 0.25, driftY: -5 },

  // Mid-upper
  { text: "নমস্কার", lang: "Bengali", sizeClass: "text-base sm:text-xl md:text-2xl font-bold", posClass: "top-[34%] left-[8%] sm:left-[12%]", delay: 0.1, driftY: -8 },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi", sizeClass: "text-sm sm:text-lg md:text-xl font-semibold", posClass: "top-[32%] right-[8%] sm:right-[14%]", delay: 0.2, driftY: -6 },
  { text: "सुस्वागतम्", lang: "Sanskrit", sizeClass: "text-base sm:text-xl md:text-2xl font-bold", posClass: "top-[40%] left-[32%] sm:left-[36%]", delay: 0.3, driftY: -6 },

  // Center & Mid-lower
  { text: "నమస్కారం", lang: "Telugu", sizeClass: "text-base sm:text-xl md:text-2xl font-bold", posClass: "top-[52%] left-[10%] sm:left-[16%]", delay: 0.18, driftY: -8 },
  { text: "നമസ്കാരം", lang: "Malayalam", sizeClass: "text-base sm:text-xl md:text-2xl font-bold", posClass: "top-[50%] right-[10%] sm:right-[16%]", delay: 0.22, driftY: -8 },
  { text: "آداب", lang: "Urdu", sizeClass: "text-sm sm:text-lg md:text-xl font-semibold", posClass: "top-[58%] left-[50%] -translate-x-1/2", delay: 0.35, driftY: -5, dir: "rtl" },

  // Lower quadrant
  { text: "नमस्कार", lang: "Marathi", sizeClass: "text-lg sm:text-2xl md:text-3xl font-bold", posClass: "top-[68%] left-[12%] sm:left-[16%]", delay: 0.12, driftY: -8 },
  { text: "ನಮಸ್ಕಾರ", lang: "Kannada", sizeClass: "text-base sm:text-xl md:text-2xl font-semibold", posClass: "top-[66%] right-[10%] sm:right-[16%]", delay: 0.28, driftY: -6 },
  { text: "খम्मा घणी", lang: "Rajasthani", sizeClass: "text-xs sm:text-sm md:text-base font-normal", posClass: "top-[78%] left-[28%] sm:left-[34%]", delay: 0.4, driftY: -5 },
  { text: "নমস্কাৰ", lang: "Assamese", sizeClass: "text-sm sm:text-lg md:text-xl font-medium", posClass: "top-[78%] right-[18%] sm:right-[24%]", delay: 0.25, driftY: -6 },
  { text: "ନମସ୍କାର", lang: "Odia", sizeClass: "text-xs sm:text-sm md:text-base font-normal", posClass: "top-[86%] left-[14%] sm:left-[20%]", delay: 0.32, driftY: -5 },
  { text: "प्रणाम", lang: "Bhojpuri", sizeClass: "text-xs sm:text-sm md:text-base font-normal", posClass: "top-[86%] right-[12%] sm:right-[18%]", delay: 0.38, driftY: -5 },
];

export default function WelcomeTransition({ onFinish }: WelcomeTransitionProps) {
  const [phase, setPhase] = useState<
    "pause" | "welcome_en" | "welcome_hi" | "welcome_ur" | "field" | "fade_out"
  >("pause");

  useEffect(() => {
    // 1. Initial Pure Black Hold (0.5s)
    const t0 = setTimeout(() => {
      setPhase("welcome_en");
    }, 500);

    // 2. WELCOME (1.1s total)
    const t1 = setTimeout(() => {
      setPhase("welcome_hi");
    }, 1600);

    // 3. स्वागत है (1.0s total)
    const t2 = setTimeout(() => {
      setPhase("welcome_ur");
    }, 2600);

    // 4. خوش آمدید (1.0s total)
    const t3 = setTimeout(() => {
      setPhase("field");
    }, 3600);

    // 5. Full-screen Multilingual Field held for ~2.8s, then fade to black
    const t4 = setTimeout(() => {
      setPhase("fade_out");
    }, 6400);

    // 6. Complete transition and reveal portfolio
    const t5 = setTimeout(() => {
      if (onFinish) onFinish();
    }, 7200);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden select-none cursor-default">
      {/* ------------------------------------------------------------- */}
      {/* STAGE 1: THE THREE CENTERED GREETINGS (ONE BY ONE)            */}
      {/* Restrained, Minimal, Luxury Editorial Scale (20-30% viewport) */}
      {/* ------------------------------------------------------------- */}
      <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
        <AnimatePresence mode="wait">
          {phase === "welcome_en" && (
            <motion.div
              key="trio-en"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="crystal-white-luminous font-extrabold tracking-[0.12em] text-center"
              style={{
                fontSize: "clamp(26px, 4.2vw, 52px)",
                fontFamily: "'Syne', 'Plus Jakarta Sans', system-ui, sans-serif",
                maxWidth: "min(90vw, 420px)",
              }}
            >
              WELCOME
            </motion.div>
          )}

          {phase === "welcome_hi" && (
            <motion.div
              key="trio-hi"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="crystal-white-luminous font-bold tracking-tight text-center"
              style={{
                fontSize: "clamp(26px, 4.2vw, 50px)",
                fontFamily: "'Noto Sans Devanagari', 'Syne', system-ui, sans-serif",
                maxWidth: "min(90vw, 420px)",
              }}
            >
              स्वागत है
            </motion.div>
          )}

          {phase === "welcome_ur" && (
            <motion.div
              key="trio-ur"
              dir="rtl"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="crystal-white-luminous font-bold text-center"
              style={{
                fontSize: "clamp(28px, 4.4vw, 52px)",
                fontFamily: "'Noto Nastaliq Urdu', 'Noto Sans Devanagari', system-ui, sans-serif",
                maxWidth: "min(90vw, 420px)",
              }}
            >
              خوش آمدید
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* STAGE 2: FULL-SCREEN INDIAN LANGUAGE FIELD                     */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {phase === "field" && (
          <motion.div
            key="language-field-layer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {FIELD_ITEMS.map((item, idx) => (
              <motion.div
                key={`field-${idx}-${item.text}`}
                dir={item.dir || "ltr"}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: item.driftY || -6,
                  scale: 1,
                }}
                transition={{
                  duration: 0.85,
                  delay: item.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`absolute ${item.posClass} ${item.sizeClass} crystal-white-subtle leading-tight whitespace-nowrap`}
                style={{
                  fontFamily:
                    "'Syne', 'Noto Sans Devanagari', 'Noto Sans Bengali', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Gujarati', 'Noto Sans Gurmukhi', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Oriya', system-ui, sans-serif",
                }}
              >
                {item.text}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
