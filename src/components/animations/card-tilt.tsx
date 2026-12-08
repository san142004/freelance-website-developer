"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

export function CardTilt({
  children,
  className,
  variant,
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  variant?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const tiltRef = useRef<{
    rx: (value: number) => void;
    ry: (value: number) => void;
    lightX: (value: number) => void;
    lightY: (value: number) => void;
  } | null>(null);
  const canTilt = usePointerCapability();

  useEffect(() => {
    const node = ref.current;
    if (!canTilt || !node) return;
    const compact = window.matchMedia("(max-width: 767px)");
    if (tilt) gsap.set(node, { transformPerspective: 900 });
    const rx = gsap.quickTo(node, "rotationX", {
      duration: 0.28,
      ease: "power2.out",
    });
    const ry = gsap.quickTo(node, "rotationY", {
      duration: 0.28,
      ease: "power2.out",
    });
    const lightX = gsap.quickTo(node, "--card-pointer-x", { duration: 0.35 });
    const lightY = gsap.quickTo(node, "--card-pointer-y", { duration: 0.35 });
    tiltRef.current = compact.matches ? null : { rx, ry, lightX, lightY };
    const update = () => {
      resetTilt();
      tiltRef.current = compact.matches ? null : { rx, ry, lightX, lightY };
    };
    function resetTilt() {
      rx(0);
      ry(0);
      boundsRef.current = null;
    }
    compact.addEventListener("change", update);
    return () => {
      compact.removeEventListener("change", update);
      rx.tween.kill();
      ry.tween.kill();
      lightX.tween.kill();
      lightY.tween.kill();
      node.style.removeProperty("--card-pointer-x");
      node.style.removeProperty("--card-pointer-y");
      tiltRef.current = null;
      gsap.set(node, { clearProps: "transform" });
    };
  }, [canTilt, tilt]);

  const handlePointerEnter = () => {
    if (!canTilt || !ref.current) return;
    boundsRef.current = ref.current.getBoundingClientRect();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !canTilt ||
      !ref.current ||
      !tiltRef.current
    )
      return;
    const bounds = (boundsRef.current ??= ref.current.getBoundingClientRect());
    const x =
      gsap.utils.clamp(
        0,
        1,
        (event.clientX - bounds.left) / Math.max(bounds.width, 1),
      ) - 0.5;
    const y =
      gsap.utils.clamp(
        0,
        1,
        (event.clientY - bounds.top) / Math.max(bounds.height, 1),
      ) - 0.5;
    tiltRef.current.lightX((x + 0.5) * 100);
    tiltRef.current.lightY((y + 0.5) * 100);
    if (tilt) {
      tiltRef.current.rx(-y * 6);
      tiltRef.current.ry(x * 6);
    }
  };

  const reset = () => {
    boundsRef.current = null;
    tiltRef.current?.rx(0);
    tiltRef.current?.ry(0);
    tiltRef.current?.lightX(50);
    tiltRef.current?.lightY(50);
  };

  return (
    <div
      ref={ref}
      className={className}
      data-skill-category={variant}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
