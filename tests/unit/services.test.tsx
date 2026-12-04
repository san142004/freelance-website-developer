import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { publishedServices, getServiceHref } from "@/data/services";
import { ServiceAccordion } from "@/components/services/service-accordion";
import { ServicePreview } from "@/components/services/service-preview";

describe("Phase 5 service data", () => {
  it("provides six published services with unique identifiers, slugs, and order", () => {
    expect(publishedServices).toHaveLength(6);
    expect(new Set(publishedServices.map((service) => service.id)).size).toBe(
      6,
    );
    expect(new Set(publishedServices.map((service) => service.slug)).size).toBe(
      6,
    );
    expect(publishedServices.map((service) => service.order)).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
    expect(
      publishedServices.every((service) => service.deliverables.length > 0),
    ).toBe(true);
    expect(
      publishedServices.every((service) => service.technologies.length > 0),
    ).toBe(true);
  });

  it("routes service actions to the matching public service anchor", () => {
    expect(getServiceHref(publishedServices[0])).toBe(
      "/services#business-websites",
    );
  });
});

describe("Service accordion", () => {
  it("renders accessible controls and allows only one open service", () => {
    render(<ServiceAccordion services={publishedServices} />);
    const first = screen.getByRole("button", {
      name: /Business Website Development/,
    });
    const second = screen.getByRole("button", {
      name: /E-commerce Website Development/,
    });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute(
      "aria-controls",
      "service-panel-business-websites",
    );
    expect(
      screen.getByRole("region", { name: /Business Website Development/ }),
    ).toBeInTheDocument();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("region", { name: /E-commerce Website Development/ }),
    ).toHaveAttribute("aria-hidden", "false");
    expect(screen.getByText(/Payment gateways, inventory/)).toBeInTheDocument();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("renders deliverables, technology tags, and valid service actions", () => {
    render(<ServiceAccordion services={publishedServices} compact />);
    const panel = screen.getByRole("region", {
      name: /Business Website Development/,
    });
    expect(
      within(panel).getByText("Custom website design"),
    ).toBeInTheDocument();
    expect(within(panel).getByText("Next.js")).toBeInTheDocument();
    expect(
      within(panel).getByRole("link", {
        name: /Explore this service: Business Website Development/,
      }),
    ).toHaveAttribute("href", "/services#business-websites");
  });

  it("shows a branded placeholder when a service image fails to load", () => {
    const service = publishedServices[0];
    render(
      <ServicePreview service={{ ...service, previewImage: "/missing.svg" }} />,
    );
    fireEvent.error(screen.getByRole("img", { name: service.imageAlt }));
    expect(
      screen.getByRole("img", {
        name: "Abstract concept preview for Business websites",
      }),
    ).toBeInTheDocument();
  });
});
