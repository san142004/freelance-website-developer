import { ArrowUpRight, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll/scroll-reveal";
import { StaggerReveal } from "@/components/animations/scroll/scroll-stagger";
import { AnimatedPath } from "@/components/animations/svg/animated-path";
import { ScrollTextHighlight } from "@/components/animations/typography/scroll-text-highlight";
import { profile } from "@/data/profile";

export function DeveloperIntro() {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">
        {profile.developerName
          ? `${profile.developerName} · ${profile.professionalTitle}`
          : profile.professionalTitle}
      </p>
      <ScrollTextHighlight className="mt-5">
        {profile.shortBiography}
      </ScrollTextHighlight>
      {(profile.location || profile.githubUrl) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-body-small text-secondary">
          {profile.location && (
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" size={15} className="text-accent" />
              {profile.location}
            </span>
          )}
          {profile.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent-light underline underline-offset-4"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" size={14} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
      <div className="my-6" aria-hidden="true">
        <AnimatedPath variant="horizontal" selfAnimated scrub />
      </div>
      <ScrollReveal preset="editorial-up">
        <div>
          <h3 className="h4">Background &amp; focus</h3>
          <p className="mt-3 text-body text-secondary">
            {profile.detailedBiography}
          </p>
        </div>
      </ScrollReveal>
      <div className="mt-7">
        <h3 className="h4">Areas of focus</h3>
        <StaggerReveal cardPreset="editorial">
          <ul className="mt-3 grid gap-2 text-body text-secondary sm:grid-cols-2">
            {profile.interests.map((interest) => (
              <li key={interest} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent"
                />
                {interest}
              </li>
            ))}
          </ul>
        </StaggerReveal>
      </div>
    </div>
  );
}
