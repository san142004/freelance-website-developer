import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { MotionLab } from "./motion-lab";

export const metadata: Metadata = {
  title: "Motion Lab | Royal Portfolio",
  robots: { index: false, follow: false },
};

export default async function MotionLabPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const { projectSamples } = await import("../projects/fixtures");
  return (
    <MotionLab>
      <SelectedProjects projects={projectSamples} preview />
    </MotionLab>
  );
}
