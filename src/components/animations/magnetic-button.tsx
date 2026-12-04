"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { usePointerCapability } from "@/hooks/use-pointer-capability";

type MagneticButtonProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

export function MagneticButton({
  children,
  strength = 8,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canUse = usePointerCapability();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canUse || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    gsap.to(ref.current, {
      x: Math.max(-strength, Math.min(strength, x * 0.25)),
      y: Math.max(-strength, Math.min(strength, y * 0.25)),
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
