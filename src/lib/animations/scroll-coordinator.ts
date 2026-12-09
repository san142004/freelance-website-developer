export type ScrollDirection = "up" | "down" | "idle";

export type ScrollSample = Readonly<{
  position: number;
  totalDistance: number;
  progress: number;
  velocity: number;
  direction: ScrollDirection;
  isScrolling: boolean;
}>;

export type ScrollEngine = "lenis" | "native";

export const SCROLL_VELOCITY_LIMIT = 2400;
const VELOCITY_SMOOTHING = 0.35;
const DIRECTION_DEAD_ZONE = 2;
const IDLE_DELAY_MS = 140;

let sample: ScrollSample = {
  position: 0,
  totalDistance: 0,
  progress: 0,
  velocity: 0,
  direction: "idle",
  isScrolling: false,
};
let root: HTMLElement | undefined;
let idleTimer: number | undefined;
let scrollEngine: ScrollEngine = "native";
let scrollToHandler:
  ((position: number, immediate: boolean) => void) | undefined;
const listeners = new Set<() => void>();

export function normalizeScrollProgress(
  position: number,
  totalDistance: number,
) {
  if (
    !Number.isFinite(position) ||
    !Number.isFinite(totalDistance) ||
    totalDistance <= 0
  )
    return 0;
  return Math.max(0, Math.min(1, position / totalDistance));
}

export function clampScrollVelocity(velocity: number) {
  if (!Number.isFinite(velocity)) return 0;
  return Math.max(
    -SCROLL_VELOCITY_LIMIT,
    Math.min(SCROLL_VELOCITY_LIMIT, velocity),
  );
}

export function getMaxScrollDistance() {
  if (typeof document === "undefined") return 0;
  return Math.max(
    0,
    document.documentElement.scrollHeight -
      document.documentElement.clientHeight,
  );
}

function publishSample(next: ScrollSample) {
  sample = next;
  root?.style.setProperty(
    "--motion-scroll-tilt",
    String(next.velocity / SCROLL_VELOCITY_LIMIT),
  );
  listeners.forEach((listener) => listener());
}

function clearIdleTimer() {
  if (idleTimer !== undefined && typeof window !== "undefined")
    window.clearTimeout(idleTimer);
  idleTimer = undefined;
}

export function resetScrollSample(position = 0, totalDistance = 0) {
  clearIdleTimer();
  publishSample({
    position: Math.max(0, Number.isFinite(position) ? position : 0),
    totalDistance: Math.max(
      0,
      Number.isFinite(totalDistance) ? totalDistance : 0,
    ),
    progress: normalizeScrollProgress(position, totalDistance),
    velocity: 0,
    direction: "idle",
    isScrolling: false,
  });
}

export function connectScrollSurface(element: HTMLElement) {
  root = element;
  element.style.setProperty(
    "--motion-scroll-tilt",
    String(sample.velocity / SCROLL_VELOCITY_LIMIT),
  );
  return () => {
    if (root !== element) return;
    element.style.removeProperty("--motion-scroll-tilt");
    root = undefined;
    resetScrollSample(
      typeof window === "undefined" ? sample.position : window.scrollY,
      getMaxScrollDistance(),
    );
  };
}

export function subscribeToScroll(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function publishScroll(
  position: number,
  velocity: number,
  totalDistance = getMaxScrollDistance(),
) {
  const nextPosition = Math.max(0, Number.isFinite(position) ? position : 0);
  const nextDistance = Math.max(
    0,
    Number.isFinite(totalDistance) ? totalDistance : 0,
  );
  const delta = nextPosition - sample.position;
  const rawVelocity = clampScrollVelocity(velocity);
  const scrolling = Math.abs(delta) > 0.5 || Math.abs(rawVelocity) > 8;
  const direction =
    delta > DIRECTION_DEAD_ZONE
      ? "down"
      : delta < -DIRECTION_DEAD_ZONE
        ? "up"
        : scrolling
          ? sample.direction
          : "idle";
  const smoothedVelocity = clampScrollVelocity(
    sample.velocity * (1 - VELOCITY_SMOOTHING) +
      rawVelocity * VELOCITY_SMOOTHING,
  );

  publishSample({
    position: nextPosition,
    totalDistance: nextDistance,
    progress: normalizeScrollProgress(nextPosition, nextDistance),
    velocity: smoothedVelocity,
    direction,
    isScrolling: scrolling,
  });

  clearIdleTimer();
  if (scrolling && typeof window !== "undefined") {
    idleTimer = window.setTimeout(() => {
      idleTimer = undefined;
      publishSample({
        ...sample,
        velocity: 0,
        direction: "idle",
        isScrolling: false,
      });
    }, IDLE_DELAY_MS);
  }
}

export function getScrollSample() {
  return sample;
}

export function getSectionScrollProgress(
  element: Element,
  viewportHeight = typeof window === "undefined" ? 0 : window.innerHeight,
) {
  if (!Number.isFinite(viewportHeight) || viewportHeight <= 0) return 0;
  const rect = element.getBoundingClientRect();
  const totalTravel = viewportHeight + rect.height;
  if (!Number.isFinite(totalTravel) || totalTravel <= 0) return 0;
  return normalizeScrollProgress(viewportHeight - rect.top, totalTravel);
}

export function setScrollEngine(engine: ScrollEngine) {
  scrollEngine = engine;
}

export function getScrollEngine() {
  return scrollEngine;
}

export function registerScrollToHandler(
  handler: (position: number, immediate: boolean) => void,
) {
  scrollToHandler = handler;
  return () => {
    if (scrollToHandler === handler) scrollToHandler = undefined;
  };
}

export function scrollToPosition(position: number, immediate = false) {
  const target = Math.max(0, Number.isFinite(position) ? position : 0);
  if (scrollToHandler) {
    scrollToHandler(target, immediate);
    return;
  }
  if (typeof window !== "undefined")
    window.scrollTo({
      top: target,
      behavior: immediate ? "auto" : "smooth",
    });
}

export function scrollToElement(
  element: Element,
  options: { offset?: number; immediate?: boolean } = {},
) {
  if (typeof window === "undefined") return;
  const top =
    element.getBoundingClientRect().top +
    window.scrollY +
    (options.offset ?? 0);
  scrollToPosition(top, options.immediate ?? false);
}
