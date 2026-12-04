"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { BrandLogo } from "@/components/layout/brand-logo";

type FullscreenMenuProps = {
  open: boolean;
  onClose: () => void;
};

const menuItems = [
  { number: "01", label: "Home", href: "/" },
  { number: "02", label: "About", href: "/about" },
  { number: "03", label: "Services", href: "/services" },
  { number: "04", label: "Projects", href: null },
  { number: "05", label: "Pricing", href: null },
  { number: "06", label: "Contact", href: null },
] as const;

export function FullscreenMenu({ open, onClose }: FullscreenMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef("");
  const reducedMotion = useReducedMotion();

  const closeWithAnimation = () => {
    const panel = panelRef.current;
    if (!panel || reducedMotion) {
      onClose();
      return;
    }

    gsap.to(panel, {
      clipPath: "inset(100% 0 0 0)",
      duration: motionTokens.duration.fast,
      ease: motionTokens.ease.interface,
      onComplete: onClose,
    });
  };

  useEffect(() => {
    if (!open) return;

    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const panel = panelRef.current;
    if (panel && !reducedMotion) {
      gsap.fromTo(
        panel,
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: motionTokens.duration.menu,
          ease: motionTokens.ease.cinematic,
        },
      );
      gsap.fromTo(
        panel.querySelectorAll("[data-menu-link]"),
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: motionTokens.duration.reveal,
          stagger: motionTokens.stagger.text,
          ease: motionTokens.ease.reveal,
          delay: 0.15,
        },
      );
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow.current;
      gsap.killTweensOf(panel);
    };
  }, [open, onClose, reducedMotion]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[80] min-h-dvh overflow-y-auto bg-background"
    >
      <div className="mx-auto flex min-h-dvh w-[calc(100%-32px)] max-w-[1440px] flex-col py-4 sm:w-[calc(100%-64px)] lg:w-[calc(100%-96px)]">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <button
            ref={closeRef}
            type="button"
            className="grid size-12 place-items-center rounded-full border border-border-interactive text-primary"
            aria-label="Close menu"
            onClick={closeWithAnimation}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        <nav className="my-auto py-10" aria-label="Primary">
          <ol className="grid">
            {menuItems.map((item) =>
              item.href ? (
                <li key={item.number} data-menu-link>
                  <Link
                    href={item.href}
                    className="group flex min-h-16 items-baseline gap-5 border-b border-border-subtle py-3"
                  >
                    <span className="text-xs font-semibold text-accent">
                      {item.number}
                    </span>
                    <span className="h2 font-display">{item.label}</span>
                  </Link>
                </li>
              ) : (
                <li
                  key={item.number}
                  data-menu-link
                  className="flex min-h-16 items-baseline gap-5 border-b border-border-subtle py-3 text-secondary"
                >
                  <span className="text-xs font-semibold text-accent-dark">
                    {item.number}
                  </span>
                  <span className="h2 font-display">{item.label}</span>
                  <span className="ml-auto text-xs">Future route</span>
                </li>
              ),
            )}
          </ol>
        </nav>
      </div>
    </div>
  );
}
