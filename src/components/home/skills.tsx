import { useState } from "react";
import {
  Braces,
  Cloud,
  Coffee,
  Container,
  Database,
  GitBranch,
  Leaf,
  Layers,
  Server,
  TerminalSquare,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Skill } from "@/lib/content";

import "@/components/devverse/systems.css";

const ICONS: Record<string, LucideIcon> = {
  coffee: Coffee,
  leaf: Leaf,
  layers: Layers,
  workflow: Workflow,
  server: Server,
  braces: Braces,
  container: Container,
  cloud: Cloud,
  terminal: TerminalSquare,
  database: Database,
  git: GitBranch,
};

function ProficiencyDots({ level }: { level: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`Proficiency ${level} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`size-1 rounded-full ${i < level ? "bg-accent" : "bg-border"}`} />
      ))}
    </span>
  );
}

export function Skills({ skills }: { skills: Skill[] }) {
  const [active, setActive] = useState<string | null>(null);
  const categories = [...new Set(skills.map((skill) => skill.category))];
  const current = active && categories.includes(active) ? active : null;

  if (skills.length === 0) return null;

  return (
    <Reveal as="section" id="skills" className="systems">
      <RevealItem className="sector-header">
        <div>
          <span className="sector-kicker">03 // Technical Matrix</span>
          <h2 className="sector-title">Capabilities Constellation</h2>
        </div>
        <p className="sector-meta">
          Filter by engineering domain to inspect the production toolkit.
        </p>
      </RevealItem>

      <RevealItem className="systems-controls" role="group" aria-label="Filter skills by domain">
        {[null, ...categories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={current === category}
            className={current === category ? "filter-btn is-active" : "filter-btn"}
            onClick={() => setActive(category)}
          >
            {category ?? "All Systems"}
          </button>
        ))}
      </RevealItem>

      <RevealItem className="systems-matrix">
        {skills.map((skill) => {
          const Icon = ICONS[skill.iconKey ?? ""] ?? Layers;
          const dimmed = current !== null && skill.category !== current;
          return (
            <div key={skill.name} className={dimmed ? "system-cell is-dimmed" : "system-cell"}>
              <div className="system-cell-top">
                <span className="system-domain">{skill.category}</span>
                <Icon className="size-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="system-name">{skill.name}</h3>
              <ProficiencyDots level={skill.level} />
            </div>
          );
        })}
      </RevealItem>
    </Reveal>
  );
}
