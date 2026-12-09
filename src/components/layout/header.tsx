"use client";

import { TransitionLink as Link } from "@/components/animations/transition-link";
import { Menu } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";
import { FullscreenMenu } from "@/components/layout/fullscreen-menu";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { homepageSectionNavigation } from "@/config/navigation";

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

  const closeMenu = useCallback(() => {
    setMenuState({ pathname, open: false });
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, [pathname]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors ${
          scrolled
            ? "border-border-subtle bg-background"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[var(--header-content-height)] w-[calc(100%-32px)] max-w-[1440px] items-center justify-between gap-4 sm:w-[calc(100%-64px)] lg:w-[calc(100%-96px)]">
          <div data-header-logo>
            <BrandLogo compact />
          </div>
          <nav
            aria-label="Primary section navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {homepageSectionNavigation.slice(0, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-header-nav-item
                className="text-xs font-medium tracking-[0.14em] text-secondary uppercase transition-colors hover:text-accent-light"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <div data-header-action>
              <MagneticButton strength={8}>
                <Link
                  href="/contact"
                  className="hidden min-h-11 items-center rounded-sm border border-border-interactive px-5 text-sm font-semibold text-accent-light md:inline-flex"
                >
                  Start a Project
                </Link>
              </MagneticButton>
            </div>
            <button
              ref={triggerRef}
              type="button"
              data-header-action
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
      <FullscreenMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
