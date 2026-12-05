import type { CSSProperties } from "react";

import type { Profile, Role } from "@/lib/content";

type Stat = { value: number; label: string; suffix?: string };

function yearsSince(roles: Role[]): number {
  const starts = roles
    .map((role) => Date.parse(role.startDate))
    .filter((time) => !Number.isNaN(time));
  if (starts.length === 0) return 0;
  const years = (Date.now() - Math.min(...starts)) / (365.25 * 24 * 3600 * 1000);
  return Math.max(0, Math.floor(years));
}

export function AboutStats({
  profile,
  roles,
  skillCount,
  projectCount,
}: {
  profile: Profile | null;
  roles: Role[];
  skillCount: number;
  projectCount: number;
}) {
  const firstName = profile?.fullName?.split(" ")[0];
  const years = yearsSince(roles);
  const stats: Stat[] = [
    years > 0 ? { value: years, label: "years of experience", suffix: "+" } : null,
    projectCount > 0 ? { value: projectCount, label: "projects built" } : null,
    skillCount > 0 ? { value: skillCount, label: "technologies" } : null,
    roles.length > 0 ? { value: roles.length, label: roles.length === 1 ? "role" : "roles" } : null,
  ].filter((stat): stat is Stat => stat !== null);

  return (
    <section className="pad" id="about" style={{ paddingTop: 0 }}>
      <div className="wrap about">
        <div className="rv">
          <h2 className="sec-title" style={{ marginBottom: "1.2rem" }}>
            {firstName ? `Hi, I’m ${firstName}.` : "About me"}
          </h2>
          {profile?.bio && <p>{profile.bio}</p>}
        </div>
        {stats.length > 0 && (
          <div className="stats rv">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong style={{ "--to": stat.value } as CSSProperties} data-s={stat.suffix} />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
