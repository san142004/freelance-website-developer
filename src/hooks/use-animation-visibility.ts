"use client";
import { useEffect, useState, type RefObject } from "react";

export function useAnimationVisibility(
  target: RefObject<Element | null>,
  margin = "0px",
) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const element = target.current;
    if (!element) return;
    let intersecting = true;
    const update = () => setVisible(intersecting && !document.hidden);
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              intersecting = entry.isIntersecting;
              update();
            },
            { rootMargin: margin },
          );
    observer?.observe(element);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [target, margin]);
  return visible;
}
