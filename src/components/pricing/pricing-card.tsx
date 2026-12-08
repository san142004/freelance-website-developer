"use client";

import { useRef } from "react";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { ArrowUpRight } from "lucide-react";
import { MetallicBorder } from "@/components/animations/metallic-border";
import { useCardReveal } from "@/hooks/use-card-reveal";
import { PricingFeatures } from "./pricing-features";
import { displayPrice, getInquiryDestination } from "@/lib/pricing";
import type { PricingPackage } from "@/types/pricing";

export function PricingCard({
  item,
  compact = false,
}: {
  item: PricingPackage;
  compact?: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  useCardReveal(cardRef);
  const price = displayPrice(item);
  const inquiry = getInquiryDestination(item.slug);
  return (
    <MetallicBorder featured={item.featured}>
      <article
        ref={cardRef}
        className="pricing-card premium-card"
        data-card="pricing"
        id={compact ? undefined : item.slug}
      >
        <div className="pricing-card-top">
          <span aria-hidden="true">{String(item.order).padStart(2, "0")}</span>
          {item.featured && <p className="eyebrow">Featured Package</p>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p className="pricing-price">
          {price !== "Custom Pricing" && (
            <span className="eyebrow">Starting from</span>
          )}
          {price}
        </p>
        <p className="pricing-scope">{item.pageScope}</p>
        <PricingFeatures
          features={Object.values(item.features)}
          compact={compact}
        />
        {compact ? (
          <Link className="pricing-action" href={`/pricing#${item.slug}`}>
            {item.cta}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        ) : (
          <div className="pricing-terms">
            <p>{item.audience}</p>
            <p>{item.functionality}</p>
            <p>
              {item.revisions} {item.support}
            </p>
            <p>
              {item.hosting} {item.domain} {item.thirdParty}
            </p>
          </div>
        )}
        {inquiry && (
          <Link className="pricing-action mt-4" href={inquiry}>
            Inquire about {item.title}{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        )}
      </article>
    </MetallicBorder>
  );
}
