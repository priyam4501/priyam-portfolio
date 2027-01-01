import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactChannels } from "@/components/home/contact-cta";
import { getContactData } from "@/lib/content.functions";

import "@/components/devverse/inner.css";

import { errorMessage } from "@/lib/utils";
export const Route = createFileRoute("/contact")({
  loader: () => getContactData(),
  head: () => ({
    meta: [
      { title: "Contact — Priyam Singh" },
      {
        name: "description",
        content:
          "Get in touch with Priyam Singh — contact form, resume download, and direct links to email, LinkedIn, and GitHub.",
      },
      { property: "og:title", content: "Contact — Priyam Singh" },
      {
        property: "og:description",
        content:
          "Get in touch with Priyam Singh — contact form, resume download, and direct links to email, LinkedIn, and GitHub.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  errorComponent: ({ error }) => (
    <div role="alert" className="p-10 text-muted-foreground">
      Couldn't load contact details: {errorMessage(error)}
    </div>
  ),
  notFoundComponent: () => <div className="p-10 text-muted-foreground">Nothing here.</div>,
  component: ContactPage,
});

function ContactPage() {
  const { profile, socials, resume } = Route.useLoaderData();

  return (
    <div className="dv-page min-h-screen text-foreground">
      <Navbar />
      <main className="inner">
        <header className="sector-header">
          <div>
            <span className="sector-kicker">05 // Subspace Uplink</span>
            <h1 className="sector-title">Contact</h1>
          </div>
        </header>
        <p className="inner-lead">
          Open to full-time Java full-stack roles and interesting contract work. The fastest way to
          reach me is the form or a direct email.
        </p>
        <div className="transmit-grid">
          <ContactChannels profile={profile} socials={socials} resume={resume} />
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
