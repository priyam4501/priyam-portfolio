import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Profile, Resume, Role, Skill } from "@/lib/content";

import "@/components/devverse/hero.css";

// Not stored in Supabase yet. Edit these two here.
const ARCHITECTURE = "REST · JWT · HLD/LLD · SQL";
const CREDENTIALS = "MCA (8.29 CGPA) · AKTU";

export function Hero({
  profile,
  resume,
  roles,
  skills,
}: {
  profile: Profile | null;
  resume: Resume | null;
  roles: Role[];
  skills: Skill[];
}) {
  const name = profile?.fullName || "Portfolio";
  const role = roles.find((item) => !item.endDate) ?? roles[0];
  const telemetry = [
    ["Current Role", role ? `${role.title} @ ${role.company}` : profile?.title],
    [
      "Core Stack",
      skills
        .slice(0, 4)
        .map((skill) => skill.name)
        .join(" · "),
    ],
    ["Architecture", ARCHITECTURE],
    ["Credentials", CREDENTIALS],
    ["Coordinates", profile?.location],
  ].filter(([, value]) => value);

  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div>
          <div className="hero-coord-line">
            <span className="accent-bar" />
            <span>{[profile?.title, profile?.location].filter(Boolean).join(" // ")}</span>
          </div>

          <h1 className="hero-headline">
            <span className="sr-only">{name}: </span>
            <span className="line-mask">
              <span className="line-mask-inner">SYSTEMS THAT</span>
            </span>
            <span className="line-mask">
              <span className="line-mask-inner">
                <span className="accent-word">SCALE.</span> INTERFACES
              </span>
            </span>
            <span className="line-mask">
              <span className="line-mask-inner">THAT BREATHE.</span>
            </span>
          </h1>

          <p className="hero-lead">
            Welcome to the <strong>Dev-Verse of {name}</strong>. {profile?.tagline}{" "}
            {profile?.bio?.split(". ").slice(0, 2).join(". ")}
          </p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary magnetic">
              <span>Enter the Archive</span>
              <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn-secondary magnetic">
              Initiate Transmission
            </a>
            {resume && (
              <a href={resume.fileUrl} download className="btn-secondary magnetic">
                Download Resume
              </a>
            )}
          </div>
        </div>

        <Reveal className="hero-side">
          <RevealItem>
            {profile?.avatarUrl && (
              <div className="hero-badge">
                <img src={profile.avatarUrl} alt={name} width={112} height={112} />
                <span>{name}</span>
              </div>
            )}
          </RevealItem>
          <RevealItem className="hero-telemetry" aria-label="Engineer telemetry">
            <div className="telemetry-header">
              <span>SYS.TELEMETRY // {name.split(" ")[0]}</span>
              <span className="telemetry-live">● ACTIVE ORBIT</span>
            </div>
            {telemetry.map(([key, value]) => (
              <div key={key} className="telemetry-row">
                <span className="telemetry-key">{key}</span>
                <span className="telemetry-val">{value}</span>
              </div>
            ))}
          </RevealItem>
        </Reveal>
      </div>

      <div className="hero-footer">
        <div className="scroll-cue">
          <span className="scroll-cue-line" />
          <span>Scroll to traverse sectors</span>
        </div>
        <span>Press ⌘K / Ctrl+K for Command Jump</span>
      </div>
    </section>
  );
}
