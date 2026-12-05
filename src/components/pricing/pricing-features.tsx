import { Check } from "lucide-react";
import type { PricingFeature } from "@/types/pricing";

export function PricingFeatures({
  features,
  compact = false,
}: {
  features: readonly PricingFeature[];
  compact?: boolean;
}) {
  const groups = [
    "Included",
    "Optional",
    "Subject to quotation",
    "Not included",
  ] as const;
  return (
    <div className="pricing-features">
      {groups.map((status) => {
        if (compact && status !== "Included") return null;
        const items = features.filter((feature) => feature.status === status);
        return (
          items.length > 0 && (
            <div key={status}>
              <p className="eyebrow">{status}</p>
              <ul role="list">
                {items.map((feature) => (
                  <li key={feature.label}>
                    {status === "Included" && (
                      <Check size={15} aria-hidden="true" />
                    )}
                    {feature.label}
                  </li>
                ))}
              </ul>
            </div>
          )
        );
      })}
    </div>
  );
}
