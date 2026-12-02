import { FALLBACK_STRIP } from "@/content/site-copy";
import type { Project, Skill } from "@/lib/content";

function unique(values: string[]): string[] {
  return [...new Set(values.map((v) => v.trim()).filter(Boolean))];
}

/** Repeat a short list until one half of the track is wider than the screen. */
function fill(items: string[]): string[] {
  const base = items.length > 0 ? items : FALLBACK_STRIP;
  const out: string[] = [];
  while (out.length < 8) out.push(...base);
  return out;
}

function Track({ items }: { items: string[] }) {
  const half = fill(items);
  return (
    <div className="track">
      {[...half, ...half].map((item, index) => (
        <span key={`${item}-${index}`}>{item}</span>
      ))}
    </div>
  );
}

export function Marquees({ skills, projects }: { skills: Skill[]; projects: Project[] }) {
  const top = unique(skills.map((s) => s.name)).slice(0, 12);
  const bottom = unique([...projects.map((p) => p.category), ...skills.map((s) => s.category)]).slice(
    0,
    10,
  );
  return (
    <>
      <div className="marq" aria-hidden="true">
        <Track items={top} />
      </div>
      <div className="marq r" aria-hidden="true">
        <Track items={bottom} />
      </div>
    </>
  );
}
