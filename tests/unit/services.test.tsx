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
      "/services#frontend-development",
    );
  });
});

describe("Service accordion", () => {
  it("renders accessible controls and allows only one open service", () => {
    render(<ServiceAccordion services={publishedServices} />);
    const first = screen.getByRole("button", {
      name: /Frontend Website Development/,
    });
    const second = screen.getByRole("button", {
      name: /React.js and Next.js Applications/,
    });
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute(
      "aria-controls",
      "service-panel-frontend-development",
    );
    expect(
      screen.getByRole("region", { name: /Frontend Website Development/ }),
    ).toBeInTheDocument();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("region", { name: /React.js and Next.js Applications/ }),
    ).toHaveAttribute("aria-hidden", "false");
    expect(
      screen.getByText(/dashboards, workflows, course platforms/),
    ).toBeInTheDocument();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });

  it("renders deliverables, technology tags, and valid service actions", () => {
    render(<ServiceAccordion services={publishedServices} compact />);
    const panel = screen.getByRole("region", {
      name: /Frontend Website Development/,
    });
    expect(
      within(panel).getByText("Semantic, responsive HTML5 and CSS3 layouts"),
    ).toBeInTheDocument();
    expect(within(panel).getByText("Tailwind CSS")).toBeInTheDocument();
    expect(
      within(panel).getByRole("link", {
        name: /Explore this service: Frontend Website Development/,
      }),
    ).toHaveAttribute("href", "/services#frontend-development");
  });

  it("shows a branded placeholder when a service image fails to load", () => {
    const service = publishedServices[0];
    render(
      <ServicePreview service={{ ...service, previewImage: "/missing.svg" }} />,
    );
    fireEvent.error(screen.getByRole("img", { name: service.imageAlt }));
    expect(
      screen.getByRole("img", {
        name: "Abstract concept preview for Frontend websites",
      }),
    ).toBeInTheDocument();
  });
});
