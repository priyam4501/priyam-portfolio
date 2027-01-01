import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrbitTimeline } from "@/components/home/experience-preview";
import { getExperienceData } from "@/lib/content.functions";

import "@/components/devverse/inner.css";

import { errorMessage } from "@/lib/utils";
export const Route = createFileRoute("/experience")({
  loader: () => getExperienceData(),
  head: () => ({
    meta: [
      { title: "Experience — Priyam Singh" },
      {
        name: "description",
        content:
          "Professional experience of Priyam Singh — Java full-stack roles, responsibilities, and impact across companies.",
      },
      { property: "og:title", content: "Experience — Priyam Singh" },
      {
        property: "og:description",
        content:
          "Professional experience of Priyam Singh — Java full-stack roles, responsibilities, and impact across companies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div role="alert" className="p-10 text-muted-foreground">
      Couldn't load experience: {errorMessage(error)}
    </div>
  ),
  notFoundComponent: () => (
    <div className="p-10 text-muted-foreground">No experience published yet.</div>
  ),
  component: ExperiencePage,
});

function ExperiencePage() {
  const { roles } = Route.useLoaderData();

  return (
    <div className="dv-page min-h-screen text-foreground">
      <Navbar />
      <main className="inner">
        <header className="sector-header">
          <div>
            <span className="sector-kicker">04 // Trajectory</span>
            <h1 className="sector-title">Experience</h1>
          </div>
        </header>
        <p className="inner-lead">
          Five years building backend systems and full-stack products — from high-throughput event
          pipelines to customer-facing React apps.
        </p>
        <OrbitTimeline roles={roles} />
      </main>
      <Footer />
    </div>
  );
}
