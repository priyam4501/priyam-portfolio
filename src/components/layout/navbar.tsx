import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { id: "story", label: "Process" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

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

  // Highlight the section under the middle of the screen (home page only).
  useEffect(() => {
    if (!isHome) return;
    const targets = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSpied(entry.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, [isHome]);

  const active = isHome ? spied : sectionForPath(pathname);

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
            <ul className="m-0 flex list-none items-center gap-3 p-0 sm:gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to="/"
                    hash={link.id}
                    aria-current={active === link.id ? "true" : undefined}
                    className="nav-link text-[0.85rem] sm:text-[0.95rem]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </div>
        </nav>
      </header>
    </>
  );
}
