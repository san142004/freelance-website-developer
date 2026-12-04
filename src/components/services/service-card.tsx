import { AnimatedBorder } from "@/components/animations/animated-border";
import { ServiceCta } from "@/components/services/service-cta";
import { ServiceDeliverables } from "@/components/services/service-deliverables";
import { ServiceIcon } from "@/components/services/service-icon";
import { ServicePreview } from "@/components/services/service-preview";
import type { FreelanceService } from "@/types/service";

export function ServiceCard({ service }: { service: FreelanceService }) {
  return (
    <article id={service.slug} className="service-card-wrap">
      <AnimatedBorder className="service-card">
        <div className="service-card-heading">
          <span className="service-number">{service.number}</span>
          <span className="service-card-icon">
            <ServiceIcon name={service.icon} />
          </span>
        </div>
        <h2 className="h3 service-card-title">{service.title}</h2>
        <p className="service-card-description">{service.shortDescription}</p>
        <div className="service-card-image">
          <ServicePreview service={service} />
        </div>
        <div className="service-audience">
          <h3 className="eyebrow">A good fit for</h3>
          <p>{service.suitableFor.join(" · ")}</p>
        </div>
        <h3 className="eyebrow service-detail-label">Potential deliverables</h3>
        <ServiceDeliverables items={service.deliverables} />
        <div
          className="service-tech-list"
          aria-label={`${service.shortTitle} technologies`}
        >
          {service.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        {service.scopeNote ? (
          <p className="service-scope-note">{service.scopeNote}</p>
        ) : null}
        <ServiceCta service={service} compact />
      </AnimatedBorder>
    </article>
  );
}
