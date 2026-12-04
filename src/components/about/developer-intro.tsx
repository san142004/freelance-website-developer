import { profile } from "@/data/profile";

export function DeveloperIntro() {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{profile.professionalTitle}</p>
      <p className="mt-5 text-body-large text-primary">
        {profile.shortBiography}
      </p>
      <div className="mt-7">
        <h3 className="h4">Development philosophy</h3>
        <p className="mt-3 text-body text-secondary">
          {profile.detailedBiography}
        </p>
      </div>
      <div className="mt-7">
        <h3 className="h4">Areas of interest</h3>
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
      </div>
    </div>
  );
}
