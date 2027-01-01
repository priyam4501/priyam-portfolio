import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ArtifactList } from "@/components/home/featured-projects";
import { categoriesOf, stackTagsOf } from "@/lib/content";
import { getProjectsData } from "@/lib/content.functions";

import "@/components/devverse/artifacts.css";
import "@/components/devverse/inner.css";
import "@/components/devverse/systems.css";

import { errorMessage } from "@/lib/utils";
export const Route = createFileRoute("/projects/")({
  loader: () => getProjectsData(),
  head: () => ({
    meta: [
      { title: "Projects — Priyam Singh" },
      {
        name: "description",
        content:
          "All projects by Priyam Singh: full-stack applications, backend APIs, and developer tools built with Java, Spring Boot, and React.",
      },
      { property: "og:title", content: "Projects — Priyam Singh" },
      {
        property: "og:description",
        content:
          "All projects by Priyam Singh: full-stack applications, backend APIs, and developer tools built with Java, Spring Boot, and React.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div role="alert" className="p-10 text-muted-foreground">
      Couldn't load projects: {errorMessage(error)}
    </div>
  ),
  notFoundComponent: () => (
    <div className="p-10 text-muted-foreground">No projects published yet.</div>
  ),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { projects } = Route.useLoaderData();
  const [category, setCategory] = useState<string | null>(null);
  const [tag, setTag] = useState("");
  const shown = projects.filter(
    (p) => (!category || p.category === category) && (!tag || p.stack.includes(tag)),
  );

  return (
    <div className="dv-page min-h-screen text-foreground">
      <Navbar />
      <main className="inner">
        <header className="sector-header">
          <div>
            <span className="sector-kicker">02 // Artifact Archive</span>
            <h1 className="sector-title">All Projects</h1>
          </div>
          <p className="sector-meta">
            Full-stack applications, backend services and developer tools.
          </p>
        </header>

        <div className="systems-controls" role="group" aria-label="Filter projects">
          {[null, ...categoriesOf(projects).filter(Boolean)].map((c) => (
            <button
              key={c ?? "all"}
              type="button"
              aria-pressed={category === c}
              className={category === c ? "filter-btn is-active" : "filter-btn"}
              onClick={() => setCategory(c)}
            >
              {c ?? "All"}
            </button>
          ))}
          <select
            aria-label="Filter by technology"
            className="inner-select"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
          >
            <option value="">All technologies</option>
            {stackTagsOf(projects).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <ArtifactList projects={shown} numberFrom={projects} />
        {shown.length === 0 && (
          <p className="inner-lead" role="status">
            {projects.length === 0
              ? "No projects published yet."
              : "No projects match both filters. Choose All or All technologies."}
          </p>
        )}

        <Link to="/" className="sector-meta inner-back">
          ← Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
