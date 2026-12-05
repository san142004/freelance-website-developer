import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import type { Project, ProjectImage } from "@/types/project";

export function ProjectMockup({
  image,
  mobile,
  variant = "browser",
  priority = false,
  title,
  category,
}: {
  image?: ProjectImage;
  mobile?: ProjectImage;
  variant?: Project["mockup"];
  priority?: boolean;
  title?: string;
  category?: string;
}) {
  const screenshot = variant === "mobile" ? (mobile ?? image) : image;
  if (!screenshot)
    return (
      <div className={`project-placeholder project-placeholder--${variant}`}>
        {title ? (
          <div className="grid max-w-md justify-items-center gap-3 px-6 text-center">
            <span className="grid size-12 place-items-center rounded-full border border-border-accent text-xs font-semibold tracking-widest text-accent-light">
              {portfolioData.profile.initials}
            </span>
            <span className="eyebrow justify-center">
              {category ?? "Featured Project"}
            </span>
            <p className="h4 text-primary">{title}</p>
            <span className="text-caption text-secondary">
              Interactive case study &amp; architecture overview
            </span>
          </div>
        ) : (
          <span>
            Development preview
            <br />
            Screenshot unavailable
          </span>
        )}
      </div>
    );

  return (
    <div className={`project-device project-device--${variant}`}>
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes={
          variant === "mobile"
            ? "(min-width: 768px) 400px, 90vw"
            : "(min-width: 1440px) 1280px, 92vw"
        }
        preload={priority}
      />
      {variant === "composition" && mobile && (
        <Image
          className="project-companion"
          src={mobile.src}
          alt={mobile.alt}
          width={mobile.width}
          height={mobile.height}
          sizes="25vw"
        />
      )}
    </div>
  );
}
