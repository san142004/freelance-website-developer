import { notFound } from "next/navigation";
import { AboutSkillsPreviewClient } from "@/components/sections/about-skills-preview-client";

export default function AboutSkillsPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return <AboutSkillsPreviewClient />;
}
