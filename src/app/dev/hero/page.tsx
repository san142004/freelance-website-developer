import { notFound } from "next/navigation";
import { HeroPreviewClient } from "@/components/sections/hero-preview-client";

export default function HeroPreviewPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <HeroPreviewClient />;
}
