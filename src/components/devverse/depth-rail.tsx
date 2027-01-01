import { Link } from "@tanstack/react-router";

import { SECTORS } from "./sectors";
import "./depth-rail.css";

export function DepthRail({ active }: { active: string }) {
  return (
    <aside className="depth-rail" aria-label="Sector Progress">
      {SECTORS.map(({ id, name }, index) => (
        <Link
          key={id}
          to="/"
          hash={id}
          activeOptions={{ includeHash: true }}
          className={active === id ? "depth-pip is-active" : "depth-pip"}
        >
          <span className="depth-pip-label">
            {String(index).padStart(2, "0")} {name}
          </span>
          <span className="depth-pip-bar" />
        </Link>
      ))}
    </aside>
  );
}
