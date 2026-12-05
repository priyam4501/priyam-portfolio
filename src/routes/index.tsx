import { createFileRoute } from "@tanstack/react-router";

import { useRef } from "react";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Marquees } from "@/components/home/marquees";
import { Manifesto } from "@/components/home/manifesto";
import { Story } from "@/components/home/story";
import { CaseStudy } from "@/components/home/case-study";
import { SelectedWork } from "@/components/home/selected-work";
import { AboutStats } from "@/components/home/about-stats";
import { ContactBlock } from "@/components/home/contact-block";
import { useHomeEffects } from "@/components/home/use-home-effects";
import { getHomeData } from "@/lib/content.functions";

export const Route = createFileRoute("/")({
  loader: () => getHomeData(),
  head: ({ loaderData }) => {
    const name = loaderData?.profile?.fullName ?? "Portfolio";
    const title = `${name} — ${loaderData?.profile?.title ?? "Developer"}`;
    const description =
      loaderData?.profile?.tagline ??
      "Portfolio of a Java full-stack developer building reliable backend systems and modern web applications.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <div role="alert" className="p-10 text-muted-foreground">
      Couldn't load site content: {error.message}
    </div>
  ),
  notFoundComponent: () => (
    <div className="p-10 text-muted-foreground">Nothing here yet.</div>
  ),
  component: Index,
});

function Index() {
  const { profile, featured, skills, roles, socials, resume, projectCount } =
    Route.useLoaderData();
  const rootRef = useRef<HTMLDivElement>(null);
  useHomeEffects(rootRef);

  const email =
    profile?.email ??
    socials.find((s) => s.url.startsWith("mailto:"))?.url.replace("mailto:", "") ??
    null;

  return (
    <div ref={rootRef} className="site home min-h-screen bg-background text-foreground">
      <div className="cur" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero profile={profile} />
        <Marquees skills={skills} projects={featured} />
        <Manifesto />
        <Story />
        <CaseStudy project={featured[0]} />
        <SelectedWork projects={featured} />
        <AboutStats
          profile={profile}
          roles={roles}
          skillCount={skills.length}
          projectCount={projectCount}
        />
        <ContactBlock email={email} resume={resume} />
      </main>
      <Footer />
    </div>
  );
}
