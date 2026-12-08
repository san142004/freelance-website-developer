"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { useMotionSettings } from "@/components/providers/motion-provider";
import {
  connectScrollSurface,
  getMaxScrollDistance,
  publishScroll,
  registerScrollToHandler,
  setScrollEngine,
} from "@/lib/animations/scroll-coordinator";
import { motionConfig } from "@/lib/animations/motion-config";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

export function SmoothScroll() {
  const quality = useMotionQuality();
  const pathname = usePathname();
  const { documentVisible, scrollLocked } = useMotionSettings();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let lenis: Lenis | null = null;
    let nativeFrame = 0;
    let refreshFrame = 0;
    let nativeCleanup: () => void = () => {};
    let disconnectSurface: () => void = () => {};
    let unregisterScrollTo: () => void = () => {};
    let resizeObserver: ResizeObserver | undefined;

    disconnectSurface = connectScrollSurface(document.documentElement);

    const refreshLayout = () => {
      if (refreshFrame) return;
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        publishScroll(window.scrollY, 0, getMaxScrollDistance());
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("resize", refreshLayout, { passive: true });
    document.fonts?.addEventListener("loadingdone", refreshLayout);
    const handleMediaLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) refreshLayout();
    };
    document.addEventListener("load", handleMediaLoad, true);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(refreshLayout);
      resizeObserver.observe(document.body);
    }

    if (motionConfig[quality].smoothScroll) {
      try {
        lenis = new Lenis({
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.075,
        });
      } catch (error) {
        if (process.env.NODE_ENV !== "production")
          console.error(
            "Lenis initialization failed; using native scrolling.",
            error,
          );
      }
    }

    if (lenis) {
      lenisRef.current = lenis;
      setScrollEngine("lenis");
      let previousTime = performance.now();
      const handleTop = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          !(event.target instanceof Element) ||
          !event.target.closest("[data-scroll-top]")
        )
          return;
        event.preventDefault();
        document.getElementById("site-top")?.focus({ preventScroll: true });
        lenis?.scrollTo(0);
      };
      const onScroll = () => {
        const now = performance.now();
        const elapsed = Math.max((now - previousTime) / 1000, 1 / 120);
        previousTime = now;
        publishScroll(
          lenis?.scroll ?? window.scrollY,
          (lenis?.velocity ?? 0) / elapsed,
          getMaxScrollDistance(),
        );
        ScrollTrigger.update();
      };
      const updateLenis = (time: number) => lenis?.raf(time * 1000);
      document.addEventListener("click", handleTop);
      lenis.on("scroll", onScroll);
      gsap.ticker.add(updateLenis);
      unregisterScrollTo = registerScrollToHandler((position, immediate) => {
        lenis?.scrollTo(position, { immediate });
      });
      publishScroll(lenis.scroll, 0, getMaxScrollDistance());

      nativeCleanup = () => {
        document.removeEventListener("click", handleTop);
        lenis?.off("scroll", onScroll);
        gsap.ticker.remove(updateLenis);
        unregisterScrollTo();
        lenis?.destroy();
        lenisRef.current = null;
      };
    } else {
      setScrollEngine("native");
      let previousPosition = window.scrollY;
      let previousTime = performance.now();
      const updateNative = () => {
        nativeFrame = 0;
        const now = performance.now();
        const position = window.scrollY;
        const elapsed = Math.max((now - previousTime) / 1000, 1 / 60);
        publishScroll(
          position,
          (position - previousPosition) / elapsed,
          getMaxScrollDistance(),
        );
        previousPosition = position;
        previousTime = now;
      };
      const scheduleNativeUpdate = () => {
        if (!nativeFrame)
          nativeFrame = window.requestAnimationFrame(updateNative);
      };
      window.addEventListener("scroll", scheduleNativeUpdate, {
        passive: true,
      });
      updateNative();
      nativeCleanup = () => {
        window.removeEventListener("scroll", scheduleNativeUpdate);
        if (nativeFrame) window.cancelAnimationFrame(nativeFrame);
      };
    }

    refreshLayout();

    return () => {
      nativeCleanup();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", refreshLayout);
      document.fonts?.removeEventListener("loadingdone", refreshLayout);
      document.removeEventListener("load", handleMediaLoad, true);
      if (nativeFrame) window.cancelAnimationFrame(nativeFrame);
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      disconnectSurface();
      setScrollEngine("native");
      ScrollTrigger.update();
    };
  }, [quality]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      publishScroll(window.scrollY, 0, getMaxScrollDistance());
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (scrollLocked || !documentVisible) lenis.stop();
    else lenis.start();
  }, [quality, scrollLocked, documentVisible]);

  return null;
}
