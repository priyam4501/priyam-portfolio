import { useState } from "react";
import { Github, Globe, Linkedin, Mail } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Profile, Resume, SocialLink } from "@/lib/content";

// The phone number is not stored in Supabase. Set to "" to hide it.
const PHONE = "+91-9140814863";

export function socialIcon(platform: string) {
  const key = platform.toLowerCase();
  if (key.includes("mail")) return Mail;
  if (key.includes("linkedin")) return Linkedin;
  if (key.includes("github")) return Github;
  return Globe;
}

function CopyChip({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: the value stays visible to copy by hand.
    }
  };

  return (
    <button type="button" className="copy-chip" onClick={copy}>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function ContactChannels({
  profile,
  socials,
  resume,
}: {
  profile: Profile | null;
  socials: SocialLink[];
  resume?: Resume | null;
}) {
  const mailLink = socials.find((social) => social.url.startsWith("mailto:"));
  const email = profile?.email || mailLink?.url.replace("mailto:", "");
  const links = socials.filter((social) => !social.url.startsWith("mailto:"));

  return (
    <div className="direct-channels">
      {email && (
        <div className="channel-row">
          <span className="channel-label">Email</span>
          <span className="channel-value">
            <a href={`mailto:${email}`}>{email}</a>
            <CopyChip value={email} />
          </span>
        </div>
      )}
      {PHONE && (
        <div className="channel-row">
          <span className="channel-label">Phone</span>
          <span className="channel-value">
            <a href={`tel:${PHONE.replaceAll("-", "")}`}>{PHONE}</a>
            <CopyChip value={PHONE} />
          </span>
        </div>
      )}
      {links.map(({ platform, url }) => (
        <div key={platform} className="channel-row">
          <span className="channel-label">{platform}</span>
          <span className="channel-value">
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
            </a>
          </span>
        </div>
      ))}
      {resume && (
        <div className="channel-row">
          <span className="channel-label">Resume</span>
          <span className="channel-value">
            {[resume.fileSizeLabel, resume.versionLabel].filter(Boolean).join(" · ")}
            <a href={resume.fileUrl} download className="copy-chip">
              Download
            </a>
          </span>
        </div>
      )}
      {profile?.location && (
        <div className="channel-row">
          <span className="channel-label">Base</span>
          <span className="channel-value">{profile.location}</span>
        </div>
      )}
    </div>
  );
}

export function ContactCta({
  profile,
  socials,
}: {
  profile: Profile | null;
  socials: SocialLink[];
}) {
  return (
    <Reveal as="section" id="contact" className="transmit">
      <RevealItem className="sector-header">
        <div>
          <span className="sector-kicker">05 // Subspace Uplink</span>
          <h2 className="sector-title">Initiate Transmission</h2>
        </div>
        <p className="sector-meta">
          Open to high-impact engineering roles, architecture discussions, and product
          collaborations.
        </p>
      </RevealItem>

      <div className="transmit-grid">
        <RevealItem>
          <h3 className="transmit-headline">Let's build something resilient together.</h3>
          <p className="transmit-sub">
            Whether you're scaling a backend platform, shipping a complex product module, or looking
            for a full-stack engineer who cares deeply about both architecture and craft, my
            frequency is open.
          </p>

          <ContactChannels profile={profile} socials={socials} />
        </RevealItem>

        <RevealItem>
          <ContactForm />
        </RevealItem>
      </div>
    </Reveal>
  );
}
