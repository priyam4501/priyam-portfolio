import { Link } from "@tanstack/react-router";

import type { Project } from "@/lib/content";

/** Horizontal, scroll-driven walkthrough of one project's narrative. */
export function CaseStudy({ project }: { project: Project | undefined }) {
  if (!project) return null;
  const { problem, approach, architecture, outcome } = project.narrative;
  const panels = [
    { n: "01", heading: "The problem", text: problem },
    { n: "02", heading: "The approach", text: approach },
    { n: "03", heading: "The architecture", text: architecture },
    { n: "04", heading: "The outcome", text: outcome },
  ].filter((panel) => panel.text.trim().length > 0);

  if (panels.length < 2) return null;

  return (
    <section className="hz" aria-label="Case study">
      <div className="hzs">
        <div className="wrap">
          <h2>
            <small>Case study</small>
            {project.title}
          </h2>
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="btn"
            style={{ marginTop: "1.2rem" }}
          >
            Read the full case study
          </Link>
        </div>
        <div className="strip">
          {panels.map((panel) => (
            <article className="pn" key={panel.n}>
              <div className="n">{panel.n}</div>
              <div>
                <h3>{panel.heading}</h3>
                <p>{panel.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="hzp" aria-hidden="true" />
      </div>
    </section>
  );
}
