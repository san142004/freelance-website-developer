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
          <div className="project-placeholder-copy">
            <span className="project-monogram">
              {portfolioData.profile.initials}
            </span>
            <span className="eyebrow">{category ?? "Featured Project"}</span>
            <p className="h4 text-primary">{title}</p>
            <span className="text-caption text-secondary">
              Screenshot unavailable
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
