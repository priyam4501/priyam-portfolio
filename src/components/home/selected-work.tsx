import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import type { Project } from "@/lib/content";

export function SelectedWork({ projects }: { projects: Project[] }) {
  return (
    <section className="pad" id="work">
      <div className="wrap">
        <h2 className="sec-title rv">Selected work</h2>
        <div className="stack">
          {projects.map((project, index) => (
            <div className="sc" style={{ "--i": index } as CSSProperties} key={project.slug}>
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className={`card g${(index % 5) + 1} rv`}
              >
                <span className="tag">{project.category}</span>
                <span className="go" aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={2.4} />
                </span>
                <h3>{project.title}</h3>
                {project.impact && <p>{project.impact}</p>}
              </Link>
            </div>
          ))}
        </div>
        <Link to="/projects" className="btn" style={{ marginTop: "2rem" }}>
          All projects
        </Link>
      </div>
    </section>
  );
}
