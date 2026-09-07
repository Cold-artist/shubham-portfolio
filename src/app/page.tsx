"use client";

import { useState } from "react";
import DotMatrixIntro from "@/components/intro/DotMatrixIntro";
import WelcomeTransition from "@/components/intro/WelcomeTransition";
import { CloudShader } from "@/components/ui/cloud-shader";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  // Stages: "runner_intro" -> "welcome_transition" -> "portfolio"
  const [stage, setStage] = useState<"runner_intro" | "welcome_transition" | "portfolio">("runner_intro");
  const [sequenceKey] = useState(0);

  return (
    <main className="relative min-h-screen bg-black text-white select-none overflow-x-hidden">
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

      {/* 3. Main Portfolio Page with Cloud Shader Background + Editorial Hero Section */}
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
          <HeroSection />
        </CloudShader>
      </div>
    </main>
  );
}
