"use client";

import { useState, useEffect } from "react";
import DotMatrixIntro from "@/components/intro/DotMatrixIntro";
import WelcomeTransition from "@/components/intro/WelcomeTransition";
import { CloudShader } from "@/components/ui/cloud-shader";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import PaperPlaneJourney from "@/components/about/PaperPlaneJourney";
import ProjectsSection from "@/components/projects/ProjectsSection";

export default function Home() {
  // Stages: "runner_intro" -> "welcome_transition" -> "portfolio"
  const [stage, setStage] = useState<"runner_intro" | "welcome_transition" | "portfolio">("runner_intro");
  const [sequenceKey] = useState(0);

  // Guarantee that initial page load and refresh always start at the TOP / Hero
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }
  }, []);

  // Ensure scroll position is reset to top when transitioning into portfolio stage
  useEffect(() => {
    if (stage === "portfolio" && typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
  }, [stage]);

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

      {/* 3. Main Portfolio Journey with Continuous Cloud Shader Sky + Hero + About + Projects */}
      <div
        className={`transition-opacity duration-1000 ease-out w-full ${
          stage === "portfolio" ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Fixed Sky Cloud Shader Atmosphere */}
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
          <CloudShader
            speed={1}
            count={6}
            cloudColor="#fbf8f2"
            skyTopColor="#3876ba"
            skyBottomColor="#8cbfe8"
            className="h-full w-full"
          />
        </div>

        {/* Scroll-Driven Content Flow: Hero (top fold) -> PaperPlaneJourney -> About (middle fold) -> Projects (bottom fold) */}
        <div className="relative z-10 w-full">
          <HeroSection />
          {stage === "portfolio" && <PaperPlaneJourney />}
          <AboutSection />
          <ProjectsSection />
        </div>
      </div>
    </main>
  );
}
