"use client";

import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/animations/magnetic-button";

export function ResumeButton({ preview = false }: { preview?: boolean }) {
  if (!profile.resumePath && !preview) return null;

  if (!profile.resumePath) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-border-subtle px-5 text-sm font-semibold text-secondary opacity-60"
      >
        <Download size={16} aria-hidden="true" />
        Resume unavailable
      </button>
    );
  }

  return (
    <MagneticButton strength={8}>
      <a
        href={profile.resumePath}
        download="Royal-Portfolio-Resume.pdf"
        className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-border-interactive px-5 text-sm font-semibold text-accent-light"
      >
        <Download size={16} aria-hidden="true" />
        Download Resume
      </a>
    </MagneticButton>
  );
}
