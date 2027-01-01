import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { VerseToggle } from "@/components/devverse/verse-toggle";
import { toggleWarp, useWarp } from "@/components/devverse/warp";
import "@/components/devverse/layout.css";

const SECTORS = [
  { id: "home", sector: "SEC-00 // ORIGIN", label: "" },
  { id: "about", sector: "SEC-01 // MANIFESTO", label: "01.Manifesto" },
  { id: "projects", sector: "SEC-02 // ARTIFACTS", label: "02.Artifacts" },
  { id: "skills", sector: "SEC-03 // SYSTEMS", label: "03.Systems" },
  { id: "experience", sector: "SEC-04 // ORBIT LOG", label: "04.Orbit" },
  { id: "contact", sector: "SEC-05 // TRANSMIT", label: "05.Transmit" },
] as const;

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState("home");
  const [open, setOpen] = useState(false);
  const warp = useWarp();

  useEffect(() => {
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.35;
      let current = "home";
      for (const { id } of SECTORS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) current = id;
      }
      setScrolled(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Inner pages highlight the section they belong to.
  const active = pathname === "/" ? scrolled : (pathname.split("/")[1] ?? "home");
  const readout = SECTORS.find((s) => s.id === active)?.sector ?? SECTORS[0].sector;

  const links = SECTORS.slice(1).map(({ id, label }) => (
    <Link
      key={id}
      to="/"
      hash={id}
      activeOptions={{ includeHash: true }}
      className={active === id ? "hud-link is-active" : "hud-link"}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  ));

  return (
    <header className="hud-nav">
      <Link to="/" hash="home" className="hud-brand" aria-label="Priyam Singh, home">
        <span className="hud-mark">PS</span>
        <span className="hud-identity">
          <span className="hud-name">Priyam Singh</span>
          <span className="hud-sector">{readout}</span>
        </span>
      </Link>

      <nav className="hud-links" aria-label="Primary Navigation">
        {links}
      </nav>

      <div className="hud-actions">
        <VerseToggle />
        <button
          type="button"
          className={warp ? "hud-warp-btn is-active" : "hud-warp-btn"}
          aria-pressed={warp}
          title="Toggle Warp Velocity"
          onClick={toggleWarp}
        >
          {warp ? "WARP: HYPER" : "WARP: STD"}
        </button>
        <button
          type="button"
          className="hud-mobile-toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="hud-menu" aria-label="Mobile Navigation">
          {links}
        </nav>
      )}
    </header>
  );
}
