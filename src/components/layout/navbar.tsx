import { Link, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { id: "story", label: "Process" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

/** After a click, ignore scroll-spy while the page scrolls to the target. */
const CLICK_LOCK_MS = 1100;

/** Which nav item to highlight on pages other than the home route. */
function sectionForPath(pathname: string): string | undefined {
  if (pathname.startsWith("/projects")) return "work";
  if (pathname.startsWith("/contact")) return "contact";
  return undefined;
}

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [spied, setSpied] = useState<string>("");
  const [bar, setBar] = useState({ x: 0, w: 0, show: false });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lockUntil = useRef(0);

  // Highlight the section under the middle of the screen (home page only).
  useEffect(() => {
    if (!isHome) return;
    const targets = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting && Date.now() >= lockUntil.current) setSpied(entry.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, [isHome]);

  const active = isHome ? spied : sectionForPath(pathname);
  const target = active;

  // Slide the bar under the active link (set by clicking or by scrolling).
  const measure = useCallback(() => {
    const el = target ? linkRefs.current[target] : null;
    if (!el || el.offsetWidth === 0) {
      setBar((prev) => (prev.show ? { ...prev, show: false } : prev));
      return;
    }
    setBar({ x: el.offsetLeft, w: el.offsetWidth, show: true });
  }, [target]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <header className="site-nav">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-[min(1100px,100%-2.5rem)] items-center justify-between"
        >
          <Link
            to="/"
            hash="home"
            className="font-extrabold tracking-tight text-foreground no-underline"
          >
            <span className="hidden sm:inline">Priyam Singh</span>
            <span className="sm:hidden" aria-label="Priyam Singh">
              PS
            </span>
          </Link>
          <div className="flex items-center gap-4 sm:gap-5">
            <ul className="nav-list m-0 flex list-none items-center gap-3 p-0 sm:gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    ref={(el) => {
                      linkRefs.current[link.id] = el;
                    }}
                    to="/"
                    hash={link.id}
                    data-active={active === link.id ? "" : undefined}
                    className="nav-link text-[0.85rem] sm:text-[0.95rem]"
                    onClick={() => {
                      lockUntil.current = Date.now() + CLICK_LOCK_MS;
                      setSpied(link.id);
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li
                aria-hidden="true"
                className="nav-ind"
                data-show={bar.show ? "" : undefined}
                style={{ "--x": `${bar.x}px`, "--w": `${bar.w}px` } as CSSProperties}
              />
            </ul>
            <ThemeToggle />
          </div>
        </nav>
      </header>
    </>
  );
}
