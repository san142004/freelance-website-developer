"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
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
  const canTilt = usePointerCapability();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    gsap.to(ref.current, {
      rotateX: -y * 4,
      rotateY: x * 4,
      duration: 0.28,
      ease: "power2.out",
      transformPerspective: 900,
      overwrite: true,
    });
  };

  const reset = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.35,
      ease: "power3.out",
      overwrite: true,
    });
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
