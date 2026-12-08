"use client";
import { useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import { gsap } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useMotionQuality } from "@/hooks/use-motion-quality";
import { motionConfig } from "@/lib/animations/motion-config";

export function MagneticButton({
  children,
  strength = 8,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const move = useRef<{
    x: (value: number) => void;
    y: (value: number) => void;
  } | null>(null);
  const quality = useMotionQuality();
  const enabled = motionConfig[quality].pointerEffects;
  useEffect(() => {
    const layer = surface.current;
    if (!layer || !enabled) return;
    const x = gsap.quickTo(layer, "x", {
      duration: motionTokens.duration.micro,
      ease: motionTokens.ease.entrance,
    });
    const y = gsap.quickTo(layer, "y", {
      duration: motionTokens.duration.micro,
      ease: motionTokens.ease.entrance,
    });
    move.current = { x, y };
    return () => {
      x.tween.kill();
      y.tween.kill();
      move.current = null;
      gsap.set(layer, { clearProps: "transform" });
    };
  }, [enabled]);
  const reset = () => {
    rect.current = null;
    move.current?.x(0);
    move.current?.y(0);
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !move.current || !shell.current)
      return;
    const bounds = (rect.current ??= shell.current.getBoundingClientRect());
    const limit = Math.max(0, Math.min(strength, 12));
    move.current.x(
      gsap.utils.clamp(
        -limit,
        limit,
        (event.clientX - bounds.left - bounds.width / 2) * 0.2,
      ),
    );
    move.current.y(
      gsap.utils.clamp(
        -limit,
        limit,
        (event.clientY - bounds.top - bounds.height / 2) * 0.2,
      ),
    );
  };
  return (
    <div
      ref={shell}
      className={className}
      onPointerMove={pointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={surface}>{children}</div>
    </div>
  );
}
