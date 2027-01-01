import { useState } from "react";

import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Profile, Role, Skill } from "@/lib/content";
import monolith from "@/assets/devverse/manifesto-monolith.jpg";
import concurrency from "@/assets/devverse/snippet-concurrency.svg";
import integrity from "@/assets/devverse/snippet-integrity.svg";
import craft from "@/assets/devverse/snippet-craft.svg";

import "@/components/devverse/manifesto.css";

const SNIPPETS = [
  { label: "01 // Concurrency", file: "RateLimitInterceptor.java", src: concurrency },
  { label: "02 // Data Integrity", file: "SettlementMinimizer.java", src: integrity },
  { label: "03 // Product Craft", file: "SettingsController.java", src: craft },
] as const;

export function About({
  profile,
  roles,
  projectCount,
  skills,
}: {
  profile: Profile | null;
  roles: Role[];
  projectCount: number;
  skills: Skill[];
}) {
  const [active, setActive] = useState(0);
  const snippet = SNIPPETS[active] ?? SNIPPETS[0];

  const earliest = roles[roles.length - 1]?.startDate;
  const startYear = earliest ? Number(earliest.split(" ")[1]) : null;
  const years =
    startYear && !Number.isNaN(startYear)
      ? `${Math.max(1, new Date().getFullYear() - startYear)}+`
      : "—";

  const topSkills = skills
    .filter((s) => s.level >= 4)
    .slice(0, 3)
    .map((s) => s.name)
    .join(" · ");

  const stats = [
    { value: years, label: "Years experience" },
    { value: `${projectCount}+`, label: "Projects shipped" },
    { value: topSkills || "Full-stack", label: "Core stack" },
    { value: profile?.location ?? "Remote", label: "Based in" },
  ];

  return (
    <Reveal as="section" id="about" className="manifesto">
      <RevealItem className="sector-header">
        <div>
          <span className="sector-kicker">01 // Engineering Philosophy</span>
          <h2 className="sector-title">Built from First Principles</h2>
        </div>
        <p className="sector-meta">
          Bridging thread-safe distributed backends with zero-friction user interfaces.
        </p>
      </RevealItem>

      <div className="manifesto-grid">
        <RevealItem>
          <figure className="monolith-frame">
            <img
              src={monolith}
              alt="Obsidian architectural monolith representing precision systems engineering"
              loading="lazy"
            />
            <figcaption className="monolith-caption">
              <span>FIG 01 // THE MONOLITH</span>
              <span>PRECISION · RESILIENCE</span>
            </figcaption>
          </figure>
        </RevealItem>

        <RevealItem>
          <p className="manifesto-statement">
            Great software feels effortless on the surface because every invariant is enforced
            underneath.
          </p>
          <p className="manifesto-body">{profile?.bio}</p>

          <div className="arch-tabs" role="tablist" aria-label="Architecture Principles">
            {SNIPPETS.map((item, index) => (
              <button
                key={item.file}
                type="button"
                role="tab"
                aria-selected={index === active}
                className={index === active ? "arch-tab is-active" : "arch-tab"}
                onClick={() => setActive(index)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="arch-terminal" role="tabpanel" aria-live="polite">
            <div className="arch-terminal-bar">
              <span>{snippet.file}</span>
              <span>SPRING BOOT · THREAD-SAFE</span>
            </div>
            <div className="arch-code-img-wrap">
              <img
                src={snippet.src}
                alt={`${snippet.file} code snippet`}
                className="arch-code-img"
              />
            </div>
          </div>
        </RevealItem>
      </div>

      <ul className="manifesto-stats">
        {stats.map((stat) => (
          <RevealItem as="li" key={stat.label}>
            <p className="font-display text-h5 font-semibold text-foreground">{stat.value}</p>
            <p className="mt-1 label-mono text-[0.65rem]">{stat.label}</p>
          </RevealItem>
        ))}
      </ul>
    </Reveal>
  );
}
