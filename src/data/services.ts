import type { FreelanceService } from "@/types/service";
import { portfolioData } from "./portfolio";

export const services: FreelanceService[] = portfolioData.services.map(
  (service) => ({
    ...service,
    suitableFor: [...service.suitableFor],
    deliverables: [...service.deliverables],
    technologies: [...service.technologies],
  }),
);

export const publishedServices = services
  .filter((service) => service.publicationStatus === "published")
  .sort((a, b) => a.order - b.order);

export function getServiceHref(service: Pick<FreelanceService, "slug">) {
  return `/services#${service.slug}`;
}
