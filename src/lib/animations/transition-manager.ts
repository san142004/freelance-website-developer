export type TransitionPhase = "exiting" | "navigating" | "entering";
export type RouteDestination = {
  href: string;
  pathname: string;
  label: string;
  replace?: boolean;
  scroll?: boolean;
};
export type RouteTransition = RouteDestination & {
  id: number;
  origin: string;
  phase: TransitionPhase;
  simulation?: boolean;
};

export function getRouteDestination(
  href: string,
  current: URL,
  label?: string,
): RouteDestination | undefined {
  try {
    const destination = new URL(href, current);
    if (
      !["http:", "https:"].includes(destination.protocol) ||
      destination.origin !== current.origin ||
      destination.username ||
      destination.password ||
      destination.pathname === current.pathname
    )
      return undefined;
    const leaf =
      destination.pathname.split("/").filter(Boolean).at(-1) ?? "Home";
    const title = leaf
      .replace(/-/g, " ")
      .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
    return {
      href: destination.pathname + destination.search + destination.hash,
      pathname: destination.pathname,
      label: label ?? title,
    };
  } catch {
    return undefined;
  }
}

export function nextTransitionPhase(
  phase: TransitionPhase,
  event: "covered" | "committed" | "revealed" | "aborted",
): TransitionPhase | null {
  if (event === "aborted" || (phase === "entering" && event === "revealed"))
    return null;
  if (phase === "exiting" && event === "covered") return "navigating";
  if (phase === "navigating" && event === "committed") return "entering";
  return phase;
}
