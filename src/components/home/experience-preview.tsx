import { Link } from "@tanstack/react-router";

import { Reveal, RevealItem } from "@/components/motion/reveal";
import type { Role } from "@/lib/content";

import "@/components/devverse/orbit.css";

// Education is not stored in Supabase yet. Edit it here.
const EDUCATION = [
  {
    id: "mca",
    period: "2023 — 2025",
    place: "Lucknow, India",
    title: "Master of Computer Applications (MCA)",
    org: "Dr. A.P.J. Abdul Kalam Technical University · CGPA: 8.29",
    points: [
      "Focused on distributed systems, database design, algorithms, and full-stack software engineering.",
    ],
  },
  {
    id: "bca",
    period: "2020 — 2023",
    place: "Varanasi, India",
    title: "Bachelor of Computer Applications (BCA)",
    org: "Mahatma Gandhi Kashi Vidyapith · 74.08%",
    points: [
      "Built foundational mastery in object-oriented programming, data structures, and web technologies.",
    ],
  },
];

export function OrbitTimeline({ roles }: { roles: Role[] }) {
  const entries = [
    ...roles.map((role) => ({
      id: role.id,
      period: `${role.startDate} — ${role.endDate ?? "Present"}`,
      place: [role.company, role.location].filter(Boolean).join(" · "),
      title: role.title,
      org: role.stack.join(" · "),
      points: role.highlights,
    })),
    ...EDUCATION,
  ];

  return (
    <div className="orbit-timeline">
      {entries.map((entry) => (
        <Reveal key={entry.id} className="orbit-entry">
          <RevealItem className="orbit-item">
            <div>
              <div className="orbit-period">{entry.period}</div>
              <div className="orbit-place">{entry.place}</div>
            </div>
            <div>
              <h3 className="orbit-role">{entry.title}</h3>
              <p className="orbit-org">{entry.org}</p>
              <ul className="orbit-bullets">
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </RevealItem>
        </Reveal>
      ))}
    </div>
  );
}

export function ExperiencePreview({ roles }: { roles: Role[] }) {
  return (
    <Reveal as="section" id="experience" className="orbit">
      <RevealItem className="sector-header">
        <div>
          <span className="sector-kicker">04 // Trajectory</span>
          <h2 className="sector-title">Orbit Log</h2>
        </div>
        <Link to="/experience" className="sector-meta">
          View full experience →
        </Link>
      </RevealItem>

      <OrbitTimeline roles={roles} />
    </Reveal>
  );
}
