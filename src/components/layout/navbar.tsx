import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";

import { CommandMenu } from "@/components/devverse/command-menu";
import { DepthRail } from "@/components/devverse/depth-rail";
import { SECTORS, useActiveSector } from "@/components/devverse/sectors";
import { VerseToggle } from "@/components/devverse/verse-toggle";
import { toggleWarp, useWarp } from "@/components/devverse/warp";
import "@/components/devverse/layout.css";

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const scrolled = useActiveSector(pathname);
  const [open, setOpen] = useState(false);
  const warp = useWarp();

  // Inner pages highlight the section they belong to.
  const active = pathname === "/" ? scrolled : (pathname.split("/")[1] ?? "home");
  const index = Math.max(
    SECTORS.findIndex((s) => s.id === active),
    0,
  );
  const readout = `SEC-0${index} // ${SECTORS[index]?.name}`;

  const links = SECTORS.slice(1).map(({ id, label }) => (
    <Link
      key={id}
      to="/"
      hash={id}
      activeOptions={{ includeHash: true }}
      className={active === id ? "hud-link is-active" : "hud-link"}
    >
      {label}
    </Link>
  ));

  return (
    <>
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
          <button type="button" className="hud-cmd-btn" onClick={() => setOpen(true)}>
            CMD <span className="hud-kbd">⌘K</span>
          </button>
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
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>
      <CommandMenu open={open} onOpenChange={setOpen} />
      {pathname === "/" && <DepthRail active={active} />}
    </>
  );
}
