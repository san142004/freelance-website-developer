type ScrollSample = {
  position: number;
  velocity: number;
  direction: -1 | 0 | 1;
};
const sample: ScrollSample = { position: 0, velocity: 0, direction: 0 };
let root: HTMLElement | undefined;
export function connectScrollSurface(element: HTMLElement) {
  root = element;
  return () => {
    if (root !== element) return;
    element.style.removeProperty("--motion-scroll-tilt");
    root = undefined;
    publishScroll(0, 0);
  };
}
export function publishScroll(position: number, velocity: number) {
  sample.position = position;
  sample.velocity = velocity;
  sample.direction = velocity > 0 ? 1 : velocity < 0 ? -1 : 0;
  root?.style.setProperty(
    "--motion-scroll-tilt",
    String(Math.max(-1, Math.min(1, velocity / 24))),
  );
}
export function getScrollSample(): Readonly<ScrollSample> {
  return sample;
}
