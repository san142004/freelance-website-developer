import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  getFeaturedProjects,
  getNextProject,
  getPreviousProject,
  getProjectBySlug,
  getProjectCategories,
  getProjectsByCategory,
  getPublishedProjects,
} from "@/lib/projects/queries";
import { validateProjects } from "@/lib/projects/validation";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectCard } from "@/components/projects/project-card";

const cover = {
  src: "/projects/sample/desktop.webp",
  alt: "Sample desktop layout",
  width: 1200,
  height: 750,
};
const first: Project = {
  id: "sample",
  slug: "sample",
  title: "Sample",
  category: "Business Websites",
  engagement: "Concept Project",
  status: "Concept",
  publication: "published",
  featured: true,
  order: 1,
  description: "Test record",
  cover,
  role: "Test role",
  contribution: "Test contribution",
  technologies: [{ name: "CSS", category: "frontend" }],
  publicationNotes: "Test approval",
};
const second: Project = {
  ...first,
  id: "other",
  slug: "other",
  title: "Other",
  category: "Interactive 3D",
  featured: false,
  order: 3,
};
const draft: Project = {
  ...first,
  id: "draft",
  slug: "draft",
  publication: "draft",
  order: 2,
};
const source = [second, draft, first];

describe("project catalog", () => {
  it("validates the public catalog and complete samples", () => {
    expect(validateProjects(projects)).toEqual([]);
    expect(validateProjects(source)).toEqual([]);
  });
  it("flags duplicate identifiers, bad URLs, conflicting assets, and missing publication fields", () => {
    const errors = validateProjects([
      first,
      {
        ...first,
        cover: { ...cover, width: 500 },
        role: undefined,
        links: { live: { url: "javascript:void(0)", verified: true } },
      },
    ]);
    expect(errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("duplicate ID"),
        expect.stringContaining("duplicate slug"),
        expect.stringContaining("Published projects require"),
        expect.stringContaining("Invalid external URL"),
        expect.stringContaining("Inconsistent image dimensions"),
      ]),
    );
  });
  it("sorts published projects, filters featured entries, and builds populated categories", () => {
    expect(getPublishedProjects(source)).toEqual([first, second]);
    expect(getFeaturedProjects(source)).toEqual([first]);
    expect(getProjectsByCategory("Interactive 3D", source)).toEqual([second]);
    expect(getProjectCategories(source)).toEqual([
      "Business Websites",
      "Interactive 3D",
    ]);
  });
  it("looks up case studies and finds adjacent published entries without cycling", () => {
    expect(getProjectBySlug("sample", source)).toBe(first);
    expect(getProjectBySlug("draft", source)).toBeUndefined();
    expect(getProjectBySlug("unknown", source)).toBeUndefined();
    expect(getNextProject("sample", source)).toBe(second);
    expect(getPreviousProject("other", source)).toBe(first);
    expect(getNextProject("other", source)).toBeUndefined();
    expect(getPreviousProject("sample", [first])).toBeUndefined();
    expect(getNextProject("draft", source)).toBeUndefined();
  });
});

describe("project presentation", () => {
  it("shows the screenshot fallback when no image is supplied", () => {
    render(<ProjectMockup />);
    expect(screen.getByText(/Screenshot unavailable/)).toBeInTheDocument();
  });
  it("renders case study links and the gallery's accessible media description", () => {
    render(
      <>
        <ProjectCard project={first} index={0} horizontal />
        <ProjectGallery project={{ ...first, gallery: [cover] }} />
      </>,
    );
    expect(
      screen.getByRole("link", { name: "View Case Study" }),
    ).toHaveAttribute("href", "/projects/sample");
    expect(
      screen.getByRole("heading", { name: "Project Gallery" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: cover.alt })).toHaveLength(2);
  });
  it("shows verified gallery video with captions and omits unverified video", () => {
    const demoVideo = {
      src: "/projects/sample/demo.mp4",
      captions: "/projects/sample/demo.vtt",
      label: "Sample walkthrough",
      verified: true,
    };
    const { rerender } = render(
      <ProjectGallery project={{ ...first, demoVideo }} />,
    );
    expect(screen.getByLabelText(demoVideo.label)).toHaveAttribute("controls");
    expect(
      screen.getByLabelText(demoVideo.label).querySelector("track"),
    ).toHaveAttribute("src", demoVideo.captions);
    rerender(
      <ProjectGallery
        project={{ ...first, demoVideo: { ...demoVideo, verified: false } }}
      />,
    );
    expect(screen.queryByLabelText(demoVideo.label)).not.toBeInTheDocument();
  });

  it("links only to verified HTTP destinations with new-tab security", () => {
    render(
      <ProjectLinks
        links={{
          live: { url: "https://example.com", verified: true },
          repository: { url: "https://example.com/private", verified: false },
          demo: { url: "data:text/html,test", verified: true },
        }}
      />,
    );
    const live = screen.getByRole("link", { name: /Visit Live Website/ });
    expect(live).toHaveAttribute("rel", "noopener noreferrer");
    expect(live).toHaveAttribute("target", "_blank");
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
