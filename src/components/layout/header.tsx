"use client";

import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";
import { FullscreenMenu } from "@/components/layout/fullscreen-menu";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { motionTokens } from "@/lib/animations/motion-tokens";
import { gsap } from "@/lib/animations/gsap";

export function Header() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  const menuOpen = menuState.pathname === pathname && menuState.open;
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const closeMenu = () => {
    setMenuState({ pathname, open: false });
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  useEffect(() => {
    gsap.to(".site-header", {
      duration: motionTokens.duration.fast,
      backgroundColor: scrolled
        ? "var(--color-background)"
        : "rgba(8, 8, 8, 0)",
    });
  }, [scrolled]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors ${
          scrolled
            ? "border-border-subtle bg-background"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 w-[calc(100%-32px)] max-w-[1440px] items-center justify-between sm:w-[calc(100%-64px)] lg:w-[calc(100%-96px)]">
          <BrandLogo compact />
          <div className="flex items-center gap-2 sm:gap-4">
            <MagneticButton strength={8}>
              <a
                href="#main-content"
                className="hidden min-h-11 items-center rounded-sm border border-border-interactive px-5 text-sm font-semibold text-accent-light md:inline-flex"
              >
                Start a Project
              </a>
            </MagneticButton>
            <button
              ref={triggerRef}
              type="button"
              className="grid size-12 place-items-center rounded-full border border-border-subtle text-primary"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuState({ pathname, open: !menuOpen })}
            >
              <Menu aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </header>
      <FullscreenMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
