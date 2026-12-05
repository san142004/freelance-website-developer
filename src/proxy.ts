import { NextResponse, type NextRequest } from "next/server";
import { getPublishedProjects } from "@/lib/projects/queries";

const publishedSlugs = new Set(
  getPublishedProjects().map((project) => project.slug),
);

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  try {
    if (slug && publishedSlugs.has(decodeURIComponent(slug)))
      return NextResponse.next();
  } catch {
    // Malformed URL encoding cannot identify a project.
  }
  // Resolve missing projects before Cache Components sends the HTML shell.
  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export const config = { matcher: "/projects/:slug" };
