import { portfolioData } from "@/data/portfolio";

export function IntroName() {
  return (
    <div className="mt-4 grid justify-items-center text-center sm:mt-6">
      <p data-intro-name className="intro-name text-primary">
        {portfolioData.profile.name}
      </p>
      <p data-intro-role className="eyebrow mt-2 text-muted">
        Independent Web Developer
      </p>
      <p
        data-intro-motto
        className="mt-3 hidden text-[0.68rem] tracking-[0.22em] text-accent-dark uppercase sm:block"
      >
        Design with purpose. Develop with precision.
      </p>
    </div>
  );
}
