import { Fragment, type CSSProperties } from "react";

import { DEFAULT_HEADLINE } from "@/content/site-copy";
import type { Profile } from "@/lib/content";

/** First `count` sentences of a longer bio. */
function leadSentences(text: string | undefined, count: number): string {
  if (!text) return "";
  const parts = text.trim().match(/[^.!?]+[.!?]+(\s|$)/g);
  return parts ? parts.slice(0, count).join("").trim() : text.trim();
}

export function Hero({ profile }: { profile: Profile | null }) {
  const headline = profile?.tagline?.trim() || DEFAULT_HEADLINE;
  const words = headline.split(/\s+/);
  const intro = leadSentences(profile?.bio, 2);

  return (
    <header className="hero" id="home">
      <div className="orbs">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
      </div>
      <div className="wrap">
        {profile?.title && (
          <div className="status">
            <i />
            {profile.title}
          </div>
        )}
        <h1 aria-label={headline} className={words.length > 7 ? "long" : undefined}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span aria-hidden="true">
                <i style={{ "--n": index } as CSSProperties}>{word}</i>
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        {intro && <p>{intro}</p>}
        <div className="cta">
          <a className="btn main" href="#work">
            See my work
          </a>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
      <div className="hint" aria-hidden="true" />
    </header>
  );
}
