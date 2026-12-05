"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

export function CardTilt({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const boundsRef = useRef<DOMRect | null>(null);
  const tiltRef = useRef<{
    rx: (value: number) => void;
    ry: (value: number) => void;
  } | null>(null);
  const canTilt = usePointerCapability();

  useEffect(() => {
    const node = ref.current;
    if (!canTilt || !node) return;
    gsap.set(node, { transformPerspective: 900 });
    const rx = gsap.quickTo(node, "rotateX", {
      duration: 0.28,
      ease: "power2.out",
    });
    const ry = gsap.quickTo(node, "rotateY", {
      duration: 0.28,
      ease: "power2.out",
    });
    tiltRef.current = { rx, ry };
    return () => {
      rx.tween.kill();
      ry.tween.kill();
      tiltRef.current = null;
      gsap.set(node, { clearProps: "transform" });
    };
  }, [canTilt]);

  const handlePointerEnter = () => {
    if (!canTilt || !ref.current) return;
    boundsRef.current = ref.current.getBoundingClientRect();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current || !tiltRef.current) return;
    const bounds = (boundsRef.current ??= ref.current.getBoundingClientRect());
    const x = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
    const y = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5;
    tiltRef.current.rx(-y * 4);
    tiltRef.current.ry(x * 4);
  };

  const reset = () => {
    boundsRef.current = null;
    tiltRef.current?.rx(0);
    tiltRef.current?.ry(0);
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </div>
  );
}
