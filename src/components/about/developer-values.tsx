import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function DeveloperValues() {
  return (
    <ol className="grid gap-px border-y border-border-subtle sm:grid-cols-2 lg:grid-cols-3">
      {profile.values.map((value, index) => (
        <li
          key={value.title}
          data-developer-value
          className="border-b border-border-subtle p-5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0 lg:border-r lg:even:border-r lg:last:border-r-0"
        >
          <div className="flex items-start justify-between">
            <span className="text-caption text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-accent-dark"
            />
          </div>
          <h3 className="mt-8 text-base font-semibold text-primary">
            {value.title}
          </h3>
          <p className="mt-2 text-body-small text-secondary">
            {value.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
