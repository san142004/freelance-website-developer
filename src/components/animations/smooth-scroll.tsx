"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import {
  connectScrollSurface,
  publishScroll,
} from "@/lib/animations/scroll-coordinator";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

export function SmoothScroll() {
  const quality = useMotionQuality();
  useEffect(() => {
    if (quality === "minimal" || quality === "reduced") {
      return;
    }

    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.075,
    });

    const handleTop = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !(event.target instanceof Element) ||
        !event.target.closest("[data-scroll-top]")
      )
        return;
      event.preventDefault();
      const top = document.getElementById("site-top");
      top?.focus({ preventScroll: true });
      lenis.scrollTo(0);
    };
    document.addEventListener("click", handleTop);
    const disconnect = connectScrollSurface(document.documentElement);
    const onScroll = () => {
      publishScroll(lenis.scroll, lenis.velocity);
      ScrollTrigger.update();
    };
    onScroll();
    lenis.on("scroll", onScroll);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    const refreshLayout = () => ScrollTrigger.refresh();
    document.fonts.addEventListener("loadingdone", refreshLayout);

    return () => {
      document.removeEventListener("click", handleTop);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(updateLenis);
      document.fonts.removeEventListener("loadingdone", refreshLayout);
      lenis.destroy();
      disconnect();
      ScrollTrigger.update();
    };
  }, [quality]);

  return null;
}
