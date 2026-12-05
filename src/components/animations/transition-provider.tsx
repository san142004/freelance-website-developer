"use client";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { routeMotion } from "@/lib/animations/animation-config";
import {
  getRouteDestination,
  nextTransitionPhase,
  type RouteTransition,
} from "@/lib/animations/transition-manager";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { PageTransition } from "./page-transition";

type TransitionContextValue = {
  begin: (
    href: string,
    options: { label?: string; replace?: boolean; scroll?: boolean },
  ) => boolean;
  preview: (behavior?: "success" | "slow" | "cancel") => void;
  phase: RouteTransition["phase"] | "idle";
};
const TransitionContext = createContext<TransitionContextValue | null>(null);
export const useRouteTransition = () => useContext(TransitionContext);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const quality = useMotionQuality();
  const [transition, setTransition] = useState<RouteTransition | null>(null);
  const current = useRef<RouteTransition | null>(null);
  const serial = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const simulationTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const previewBehavior = useRef<"success" | "slow" | "cancel">("success");
  const supportsCurtain = quality === "full" || quality === "balanced";

  const update = useCallback((next: RouteTransition | null) => {
    current.current = next;
    setTransition(next);
  }, []);
  const clearTimers = useCallback(() => {
    clearTimeout(timeout.current);
    clearTimeout(simulationTimeout.current);
  }, []);
  const cancel = useCallback(() => {
    clearTimers();
    update(null);
  }, [clearTimers, update]);

  useEffect(() => {
    window.addEventListener("popstate", cancel);
    return () => {
      window.removeEventListener("popstate", cancel);
      clearTimers();
    };
  }, [cancel, clearTimers]);

  const onCommit = useCallback(
    (pathname: string) => {
      const pending = current.current;
      if (!pending || pending.simulation || pathname === pending.origin) return;
      if (pending.phase === "navigating") {
        const phase = nextTransitionPhase(pending.phase, "committed");
        if (phase) update({ ...pending, phase });
      } else if (pending.phase === "exiting") cancel();
    },
    [update, cancel],
  );

  useEffect(() => {
    if (supportsCurtain) return;
    const pending = current.current;
    if (pending?.phase === "exiting" && !pending.simulation) {
      cancel();
      (pending.replace ? router.replace : router.push)(pending.href, {
        scroll: pending.scroll,
      });
    } else cancel();
  }, [supportsCurtain, cancel, router]);

  const begin = useCallback(
    (
      href: string,
      options: { label?: string; replace?: boolean; scroll?: boolean },
    ) => {
      if (!supportsCurtain || document.querySelector("[data-preloader]"))
        return false;
      const destination = getRouteDestination(
        href,
        new URL(window.location.href),
        options.label,
      );
      if (!destination) {
        if (current.current?.phase === "exiting") cancel();
        return false;
      }
      if (current.current) return true;
      const id = ++serial.current;
      update({
        ...destination,
        id,
        origin: window.location.pathname,
        phase: "exiting",
        replace: options.replace,
        scroll: options.scroll,
      });
      timeout.current = setTimeout(() => {
        const pending = current.current;
        if (pending?.id !== id) return;
        cancel();
        if (pending.phase === "exiting") window.location.assign(pending.href);
      }, routeMotion.timeoutMs);
      return true;
    },
    [supportsCurtain, cancel, update],
  );

  const covered = useCallback(
    (id: number) => {
      const pending = current.current;
      if (pending?.id !== id || pending.phase !== "exiting") return;
      const phase = nextTransitionPhase(pending.phase, "covered");
      if (!phase) return;
      update({ ...pending, phase });
      if (pending.simulation) {
        simulationTimeout.current = setTimeout(
          () => {
            if (current.current?.id !== id) return;
            if (previewBehavior.current === "cancel") {
              cancel();
              return;
            }
            update({ ...pending, phase: "entering" });
          },
          previewBehavior.current === "slow" ? 1600 : 200,
        );
        return;
      }
      try {
        (pending.replace ? router.replace : router.push)(pending.href, {
          scroll: pending.scroll,
        });
      } catch {
        cancel();
      }
    },
    [cancel, router, update],
  );

  const revealed = useCallback(
    (id: number) => {
      const pending = current.current;
      if (pending?.id !== id) return;
      if (!pending.simulation) {
        const hash = new URL(pending.href, window.location.href).hash.slice(1);
        let destination: HTMLElement | null = null;
        try {
          if (hash)
            destination =
              Array.from(
                document.querySelectorAll<HTMLElement>(
                  `#${CSS.escape(decodeURIComponent(hash))}`,
                ),
              ).find((node) => node.getClientRects().length > 0) ?? null;
        } catch {}
        const main =
          destination ??
          Array.from(document.querySelectorAll<HTMLElement>("main")).find(
            (node) => node.getClientRects().length > 0,
          );
        if (main) {
          if (!main.hasAttribute("tabindex"))
            main.setAttribute("tabindex", "-1");
          main.focus({ preventScroll: true });
        }
      }
      cancel();
    },
    [cancel],
  );

  const preview = useCallback(
    (behavior: "success" | "slow" | "cancel" = "success") => {
      if (
        process.env.NODE_ENV === "production" ||
        !supportsCurtain ||
        current.current ||
        document.querySelector("[data-preloader]")
      )
        return;
      const id = ++serial.current;
      previewBehavior.current = behavior;
      const pathname = window.location.pathname;
      update({
        id,
        href: pathname,
        pathname,
        origin: window.location.pathname,
        label: "Motion Lab",
        phase: "exiting",
        simulation: true,
      });
      timeout.current = setTimeout(cancel, routeMotion.timeoutMs);
    },
    [supportsCurtain, update, cancel],
  );

  return (
    <TransitionContext.Provider
      value={{ begin, preview, phase: transition?.phase ?? "idle" }}
    >
      <Suspense fallback={null}>
        <RouteCommitListener onCommit={onCommit} />
      </Suspense>
      {children}
      {transition && supportsCurtain && (
        <PageTransition
          transition={transition}
          quality={quality}
          covered={covered}
          revealed={revealed}
        />
      )}
    </TransitionContext.Provider>
  );
}

function RouteCommitListener({
  onCommit,
}: {
  onCommit: (pathname: string) => void;
}) {
  const pathname = usePathname();
  useEffect(() => {
    onCommit(pathname);
  }, [pathname, onCommit]);
  return null;
}
