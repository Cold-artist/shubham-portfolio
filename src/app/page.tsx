"use client";

import { useState } from "react";
import DotMatrixIntro from "@/components/intro/DotMatrixIntro";
import WelcomeTransition from "@/components/intro/WelcomeTransition";
import { CloudShader } from "@/components/ui/cloud-shader";

export default function Home() {
  // Stages: "runner_intro" -> "welcome_transition" -> "portfolio"
  const [stage, setStage] = useState<"runner_intro" | "welcome_transition" | "portfolio">("runner_intro");
  const [sequenceKey, setSequenceKey] = useState(0);

  return (
    <main className="relative min-h-screen bg-black text-white select-none">
      {/* 1. Dot-Matrix Runner & Pipe Intro (Untouched) */}
      {stage === "runner_intro" && (
        <DotMatrixIntro
          key={`dot-${sequenceKey}`}
          onFinish={() => setStage("welcome_transition")}
        />
      )}

      {/* 2. Welcome Language Transition (Untouched) */}
      {stage === "welcome_transition" && (
        <WelcomeTransition
          key={`welcome-${sequenceKey}`}
          onFinish={() => setStage("portfolio")}
        />
      )}

      {/* 3. Main Portfolio Page with Aceternity Cloud Shader Environment */}
      <div
        className={`transition-opacity duration-1000 ease-out min-h-screen w-full ${
          stage === "portfolio" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <CloudShader
          speed={1}
          count={6}
          cloudColor="#fbf8f2"
          skyTopColor="#3876ba"
          skyBottomColor="#8cbfe8"
          className="min-h-screen w-full"
        >
          {/* Portfolio Content Layer (Layered cleanly above the Cloud Shader) */}
          <div className="text-center space-y-4 max-w-md p-8">
            <h1 className="text-3xl font-light tracking-tight text-white drop-shadow-md">
              Portfolio
            </h1>
            <p className="text-sm text-white/85 font-light drop-shadow">
              Main portfolio page with Aceternity Cloud Shader environment.
            </p>
            <button
              onClick={() => {
                setStage("runner_intro");
                setSequenceKey((k) => k + 1);
              }}
              className="mt-6 px-4 py-2 text-xs font-mono uppercase tracking-widest rounded-lg border border-white/20 bg-black/40 backdrop-blur-md hover:bg-black/60 text-white transition-all shadow-sm"
            >
              Replay Full Intro Sequence
            </button>
          </div>
        </CloudShader>
      </div>
    </main>
  );
}
