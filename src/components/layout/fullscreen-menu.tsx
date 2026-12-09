"use client";

import { X } from "lucide-react";
import { TransitionLink as Link } from "@/components/animations/transition-link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations/gsap";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useSystemReducedMotion } from "@/hooks/use-system-reduced-motion";
import {
  setMotionPreference,
  type MotionPreference,
} from "@/lib/animations/motion-preference";
import { useScrollLock } from "@/components/providers/motion-provider";
import { homepageSectionNavigation, siteNavigation } from "@/config/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";

type FullscreenMenuProps = {
  open: boolean;
  pathname?: string;
  onClose: () => void;
};

export function FullscreenMenu({
  open,
  onClose,
  pathname,
}: FullscreenMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const motionPreference = useMotionPreference();
  const systemReducedMotion = useSystemReducedMotion();
  useScrollLock(open);
  const motionOptions: { value: MotionPreference; label: string }[] = [
    { value: "standard", label: "Standard" },
    { value: "reduced", label: "Reduced" },
    { value: "off", label: "Off" },
  ];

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
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => {
        if (!(element instanceof HTMLInputElement) || element.type !== "radio")
          return true;
        const selected = panel.querySelector<HTMLInputElement>(
          `input[type="radio"][name="${CSS.escape(element.name)}"]:checked`,
        );
        return !selected || selected === element;
      });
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
      gsap.killTweensOf(panel);
      if (panel) gsap.killTweensOf(panel.querySelectorAll("[data-menu-link]"));
    };
  }, [open, onClose, reducedMotion]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-lenis-prevent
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
            {siteNavigation.map((item, index) => (
              <li key={item.href} data-menu-link>
                <Link
                  href={item.href}
                  destinationLabel={item.label}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={(event) => {
                    if (
                      pathname === item.href &&
                      !event.ctrlKey &&
                      !event.metaKey &&
                      !event.shiftKey &&
                      !event.altKey
                    )
                      onClose();
                  }}
                  className="group flex min-h-16 items-baseline gap-5 border-b border-border-subtle py-3"
                >
                  <span className="text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h2 font-display">{item.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-8 border-t border-border-subtle pt-6">
            <p className="eyebrow mb-4">On This Page</p>
            <div className="flex flex-wrap gap-3">
              {homepageSectionNavigation
                .filter((section) =>
                  ["/#experience", "/#skills", "/#education"].includes(
                    section.href,
                  ),
                )
                .map((section) => (
                  <Link
                    key={section.href}
                    href={section.href}
                    onClick={() => onClose()}
                    className="rounded-sm border border-border-subtle px-3.5 py-2 text-xs font-medium tracking-[0.12em] text-secondary uppercase transition-colors hover:border-border-accent hover:text-accent-light"
                  >
                    {section.label}
                  </Link>
                ))}
            </div>
          </div>
          <fieldset className="mt-8 border-t border-border-subtle pt-6">
            <legend className="eyebrow mb-3 px-0">Motion preference</legend>
            <p
              id="motion-preference-help"
              className="mb-4 max-w-prose text-sm text-secondary"
            >
              Choose how much decorative motion to use. Your system&apos;s
              reduced-motion setting always takes priority.
            </p>
            <div className="flex flex-wrap gap-2">
              {motionOptions.map(({ value, label }) => (
                <label
                  key={value}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm transition-colors ${
                    motionPreference === value
                      ? "border-border-accent text-accent-light"
                      : "border-border-subtle text-secondary"
                  }`}
                >
                  <input
                    type="radio"
                    name="motion-preference"
                    value={value}
                    checked={motionPreference === value}
                    aria-describedby="motion-preference-help"
                    className="accent-accent"
                    onChange={() => setMotionPreference(value)}
                  />
                  {label}
                </label>
              ))}
            </div>
            {systemReducedMotion && (
              <p className="mt-3 text-xs text-secondary">
                Reduced motion is active because of your system setting.
              </p>
            )}
          </fieldset>
        </nav>
      </div>
    </div>
  );
}
