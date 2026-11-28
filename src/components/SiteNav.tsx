"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Navigation that knows which page it is on.
 *
 * Every entry is a page of its own, never a section to scroll to, so the
 * current page is simply the one whose address matches. A home address only
 * matches itself; any other matches its own sub-pages too (/orientation and
 * anything under it).
 */
function isCurrent(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  const target = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  if (target === "/" || target === "/fr") return path === target;
  return path === target || path.startsWith(`${target}/`);
}

export function ActiveLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const on = isCurrent(pathname, href);
  return (
    <Link href={href} className={className} data-active={on ? "true" : undefined} aria-current={on ? "page" : undefined}>
      {children}
    </Link>
  );
}

/**
 * The menu below desktop width: one button, one full-height sheet.
 *
 * The sheet opens under the header, so the logo, the language switch and the
 * Book button stay in view. It closes on any link inside it, on Escape, on a
 * tap outside, when the page changes and when the window grows back to a
 * width where the bar fits. While it is open the page behind it cannot
 * scroll, and focus returns to the button on close.
 */
export function MenuButton({
  label,
  openLabel,
  closeLabel,
  children,
}: {
  label: string;
  openLabel: string;
  closeLabel: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  // A new page closes the sheet.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !btnRef.current?.contains(t)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("resize", onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="menu-bars" data-open={open ? "true" : undefined} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="menu-word">{open ? closeLabel : openLabel}</span>
      </button>

      {open && <div className="menu-scrim" aria-hidden="true" />}

      <div
        id="site-menu"
        ref={panelRef}
        className="menu-panel menu-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        data-open={open ? "true" : undefined}
        hidden={!open}
        // Any link inside closes the sheet, including one to the page already open.
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        <div className="menu-sheet-in">{children}</div>
      </div>
    </>
  );
}

/** The header itself: sticky, and marked once the page has scrolled under it. */
export function StickyHeader({
  dark,
  children,
}: {
  dark: boolean;
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`site-header${dark ? " head-dark" : ""}`} data-scrolled={scrolled ? "true" : undefined}>
      {children}
    </header>
  );
}
