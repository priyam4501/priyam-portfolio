import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ArtifactList } from "@/components/home/featured-projects";
import { getProjectDetail } from "@/lib/content.functions";

import "@/components/devverse/artifacts.css";
import "@/components/devverse/inner.css";
import "@/components/devverse/orbit.css";

import { errorMessage } from "@/lib/utils";
export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ params }) => {
    const { project, related } = await getProjectDetail({
      data: { slug: params.slug },
    });
    if (!project) throw notFound();
    return { project, related };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} — Priyam Singh` },
          { name: "description", content: loaderData.project.impact },
          {
            property: "og:title",
            content: `${loaderData.project.title} — Priyam Singh`,
          },
          { property: "og:description", content: loaderData.project.impact },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Project not found — Priyam Singh" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: ({ error }) => (
    <div role="alert" className="p-10 text-muted-foreground">
      Couldn't load this project: {errorMessage(error)}
    </div>
  ),
  notFoundComponent: () => (
    <div className="dv-page min-h-screen text-foreground">
      <Navbar />
      <main className="inner">
        <span className="sector-kicker">404</span>
        <h1 className="sector-title">Project not found</h1>
        <p className="inner-lead">This project doesn't exist or isn't published.</p>
        <Link to="/projects" className="sector-meta inner-back">
          ← All projects
        </Link>
      </main>
      <Footer />
    </div>
  ),
  component: ProjectDetailPage,
});

const NARRATIVE = [
  ["problem", "The Problem"],
  ["approach", "Approach"],
  ["architecture", "Architecture"],
  ["outcome", "Outcome"],
] as const;

function ProjectDetailPage() {
  const { project, related } = Route.useLoaderData();
  const links = [
    ["Live Demo", project.liveUrl],
    ["GitHub", project.repoUrl],
    ["Case Study", project.caseStudyUrl],
  ].filter((link): link is [string, string] => Boolean(link[1]));

  return (
    <div className="dv-page min-h-screen text-foreground">
      <Navbar />
      <main className="inner">
        <header className="sector-header">
          <div>
            <span className="sector-kicker">{project.category}</span>
            <h1 className="sector-title">{project.title}</h1>
          </div>
          <Link to="/projects" className="sector-meta">
            ← All projects
          </Link>
        </header>

        {project.coverImageUrl && (
          <img src={project.coverImageUrl} alt={`${project.title} cover`} className="inner-cover" />
        )}
        <p className="inner-lead">{project.impact}</p>

        <div className="artifact-metrics">
          <div>
            <div className="metric-label">Role</div>
            <div className="metric-value">{project.role || "—"}</div>
          </div>
          <div>
            <div className="metric-label">Timeframe</div>
            <div className="metric-value">{project.timeframe || "—"}</div>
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
          {links.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={index === 0 ? "btn-primary magnetic" : "btn-secondary"}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="inner-block">
          {NARRATIVE.map(([key, label]) =>
            project.narrative[key] ? (
              <section key={key} className="orbit-item">
                <div className="orbit-period">{label}</div>
                <p className="inner-lead whitespace-pre-line">{project.narrative[key]}</p>
              </section>
            ) : null,
          )}
        </div>

        {project.galleryUrls.length > 0 && (
          <section className="inner-block">
            <h2 className="orbit-role">Gallery</h2>
            <div className="inner-gallery">
              {project.galleryUrls.map((url) => (
                <img key={url} src={url} alt={`${project.title} screenshot`} loading="lazy" />
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="inner-block">
            <h2 className="orbit-role">Related projects</h2>
            <ArtifactList projects={related} numberFrom={null} />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
