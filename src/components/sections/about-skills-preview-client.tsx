"use client";

import { useState } from "react";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProfileImage } from "@/components/about/profile-image";

export function AboutSkillsPreviewClient() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <main id="main-content" className="pt-20">
      <div className="fixed right-4 top-24 z-50">
        <button
          type="button"
          onClick={() => setReplayKey((current) => current + 1)}
          className="min-h-11 rounded-sm border border-border-interactive bg-background px-4 text-sm text-accent-light"
        >
          Replay image reveal
        </button>
      </div>
      <div key={replayKey}>
        <ProfileImage replayKey={replayKey} />
      </div>
      <AboutSection preview />
      <SkillsSection />
    </main>
  );
}
