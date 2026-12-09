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

function focusAnchorTarget(target: HTMLElement) {
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function SmoothScroll() {
  const quality = useMotionQuality();
  const pathname = usePathname();
  const { documentVisible, scrollLocked } = useMotionSettings();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let disposed = false;
    let lenis: Lenis | null = null;
    let nativeFrame = 0;
    let refreshFrame = 0;
    let lastWidth = document.documentElement.clientWidth;
    let lastHeight = document.documentElement.scrollHeight;
    let nativeCleanup: () => void = () => {};
    let unregisterScrollTo: () => void = () => {};
    let resizeObserver: ResizeObserver | undefined;

    const disconnectSurface = connectScrollSurface(document.documentElement);

    const scheduleRefresh = (force = false) => {
      if (refreshFrame) return;
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        if (disposed) return;
        const nextWidth = document.documentElement.clientWidth;
        const nextHeight = document.documentElement.scrollHeight;
        if (!force && nextWidth === lastWidth && nextHeight === lastHeight)
          return;
        lastWidth = nextWidth;
        lastHeight = nextHeight;
        publishScroll(window.scrollY, 0, getMaxScrollDistance());
        ScrollTrigger.refresh();
      });
    };

    const handleResize = () => scheduleRefresh(true);
    const handleFontsDone = () => scheduleRefresh(true);
    const handleMediaLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) scheduleRefresh(true);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    document.fonts?.addEventListener("loadingdone", handleFontsDone);
    void document.fonts?.ready.then(() => {
      if (!disposed) scheduleRefresh(true);
    });
    document.addEventListener("load", handleMediaLoad, true);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => scheduleRefresh(false));
      resizeObserver.observe(document.body);
    }

    if (motionConfig[quality].smoothScroll) {
      try {
        lenis = new Lenis({
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.075,
          stopInertiaOnNavigate: true,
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

      const handleAnchorClick = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          !(event.target instanceof Element)
        )
          return;

        const topTrigger = event.target.closest("[data-scroll-top]");
        if (topTrigger) {
          event.preventDefault();
          const topTarget = document.getElementById("site-top");
          if (topTarget) focusAnchorTarget(topTarget);
          lenis?.scrollTo(0);
          return;
        }

        const anchor = event.target.closest("a[href]");
        if (
          !(anchor instanceof HTMLAnchorElement) ||
          anchor.hasAttribute("download") ||
          (anchor.target && anchor.target !== "_self")
        )
          return;

        let destination: URL;
        try {
          destination = new URL(anchor.href, window.location.href);
        } catch {
          return;
        }
        if (
          destination.origin !== window.location.origin ||
          destination.pathname !== window.location.pathname ||
          !destination.hash
        )
          return;

        const id = decodeURIComponent(destination.hash.slice(1));
        const target = id ? document.getElementById(id) : null;
        if (!target) return;

        event.preventDefault();
        if (window.location.hash !== destination.hash)
          window.history.pushState(null, "", destination.hash);
        focusAnchorTarget(target);
        lenis?.scrollTo(target);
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

      document.addEventListener("click", handleAnchorClick);
      lenis.on("scroll", onScroll);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
      unregisterScrollTo = registerScrollToHandler((position, immediate) => {
        lenis?.scrollTo(position, { immediate });
      });
      publishScroll(lenis.scroll, 0, getMaxScrollDistance());

      nativeCleanup = () => {
        document.removeEventListener("click", handleAnchorClick);
        lenis?.off("scroll", onScroll);
        gsap.ticker.remove(updateLenis);
        gsap.ticker.lagSmoothing(500, 33);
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

    scheduleRefresh(true);

    return () => {
      disposed = true;
      nativeCleanup();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", handleResize);
      document.fonts?.removeEventListener("loadingdone", handleFontsDone);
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
