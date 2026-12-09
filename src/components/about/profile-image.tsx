import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { ImageReveal } from "@/components/animations/image-reveal";
import { ImageParallax } from "@/components/animations/media/image-parallax";

export function ProfileImage({ replayKey = 0 }: { replayKey?: number }) {
  return (
    <ImageReveal once={replayKey === 0}>
      <div
        className="relative mx-auto aspect-[4/5] w-full max-w-[520px]"
        key={replayKey}
      >
        <div
          data-image-frame
          className="absolute -right-4 -bottom-4 h-[92%] w-[88%] border border-border-accent"
          aria-hidden="true"
        />
        <div
          data-image-media
          className="absolute inset-0 overflow-hidden border border-border-subtle bg-secondary"
        >
          <ImageParallax
            distance={10}
            className="h-full w-full overflow-hidden"
          >
            {profile.profileImagePath ? (
              <Image
                src={profile.profileImagePath}
                alt={profile.profileImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 520px"
                className="object-cover"
              />
            ) : (
              <div
                className="grid h-full min-h-[280px] place-items-center"
                role="img"
                aria-label={profile.profileImageAlt}
              >
                <div className="grid size-32 place-items-center whitespace-nowrap rounded-full border border-border-accent text-5xl font-semibold text-accent-light">
                  {portfolioData.profile.initials}
                </div>
              </div>
            )}
          </ImageParallax>
        </div>
        <div
          data-image-mask
          className="pointer-events-none absolute inset-0 z-10 origin-top bg-accent opacity-0"
          aria-hidden="true"
        />
      </div>
    </ImageReveal>
  );
}
