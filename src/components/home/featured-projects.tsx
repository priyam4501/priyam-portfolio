import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";

import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Project } from "@/lib/content";

import "@/components/devverse/artifacts.css";

const SECTIONS = [
  ["problem", "The Problem"],
  ["approach", "Approach"],
  ["architecture", "Architecture"],
  ["outcome", "Outcome"],
] as const;

export function ArtifactList({
  projects,
  numberFrom = projects,
}: {
  projects: Project[];
  /** Full list, so a card keeps its number while the list is filtered. */
  numberFrom?: Project[] | null;
}) {
  const [open, setOpen] = useState(false);
  // Kept after closing, so the content stays during the slide-out.
  const [selected, setSelected] = useState<Project | null>(null);

  const inspect = (project: Project) => {
    setSelected(project);
    setOpen(true);
  };

  // The command menu asks for a drawer by project slug.
  useEffect(() => {
    const onInspect = (event: Event) => {
      const project = projects.find((item) => item.slug === (event as CustomEvent).detail);
      if (project) inspect(project);
    };
    window.addEventListener("dv:inspect", onInspect);
    return () => window.removeEventListener("dv:inspect", onInspect);
  }, [projects]);

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <div className="artifacts-list">
          {projects.map((project, index) => (
            <Reveal key={project.slug}>
              <RevealItem>
                <article className={index % 2 ? "artifact-card is-reversed" : "artifact-card"}>
                  <button
                    type="button"
                    className="artifact-visual"
                    aria-label={`Inspect ${project.title}`}
                    onClick={() => inspect(project)}
                  >
                    {project.coverImageUrl ? (
                      <img src={project.coverImageUrl} alt="" loading="lazy" />
                    ) : (
                      <span className="artifact-fallback" />
                    )}
                    <span className="artifact-overlay-tag">{project.category}</span>
                  </button>
                  <div className="artifact-info">
                    {numberFrom && (
                      <span className="artifact-index">
                        ARTIFACT // {String(numberFrom.indexOf(project) + 1).padStart(3, "0")}
                      </span>
                    )}
                    <h3 className="artifact-title">{project.title}</h3>
                    <p className="artifact-desc">{project.impact}</p>
                    <div className="artifact-metrics">
                      <div>
                        <div className="metric-label">Role</div>
                        <div className="metric-value">{project.role}</div>
                      </div>
                      <div>
                        <div className="metric-label">Timeframe</div>
                        <div className="metric-value">{project.timeframe}</div>
                      </div>
                    </div>
                    <div className="stack-row">
                      {project.stack.map((item) => (
                        <span key={item} className="stack-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="artifact-actions">
                      <button
                        type="button"
                        className="btn-primary magnetic"
                        onClick={() => inspect(project)}
                      >
                        <span>Inspect Architecture</span>
                        <span aria-hidden="true">→</span>
                      </button>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </RevealItem>
            </Reveal>
          ))}
        </div>

        <Dialog.Portal>
          <Dialog.Overlay className="drawer-backdrop is-open" />
          <Dialog.Content className="dv-page case-drawer is-open" aria-describedby={undefined}>
            <div className="flex items-center justify-between">
              <span className="sector-kicker">{selected?.category}</span>
              <Dialog.Close className="drawer-close">ESC // CLOSE</Dialog.Close>
            </div>
            <div className="drawer-body">
              <Dialog.Title asChild>
                <h3>{selected?.title}</h3>
              </Dialog.Title>
              <p className="artifact-subtitle">{selected?.stack.join(" · ")}</p>
              {SECTIONS.map(([key, label]) =>
                selected?.narrative[key] ? (
                  <div key={key}>
                    <div className="drawer-section-title">{label}</div>
                    <p className="artifact-desc whitespace-pre-line">{selected.narrative[key]}</p>
                  </div>
                ) : null,
              )}
              {selected && (
                <div className="artifact-actions">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: selected.slug }}
                    className="btn-primary"
                  >
                    Full Case Study
                  </Link>
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      Live Demo
                    </a>
                  )}
                  {selected.repoUrl && (
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <Reveal as="section" id="projects" className="artifacts">
      <RevealItem className="sector-header">
        <div>
          <span className="sector-kicker">02 // Selected Artifacts</span>
          <h2 className="sector-title">Shipped in the Dev-Verse</h2>
        </div>
        <Link to="/projects" className="sector-meta">
          View all projects →
        </Link>
      </RevealItem>

      <ArtifactList projects={projects} />
    </Reveal>
  );
}
