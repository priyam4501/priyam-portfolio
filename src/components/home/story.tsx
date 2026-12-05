import type { CSSProperties } from "react";

import { STORY_CHAPTERS } from "@/content/site-copy";

export function Story() {
  const last = STORY_CHAPTERS.length - 1;
  return (
    <section className="story" id="story" aria-label="How I work">
      <div className="stage">
        <div className="glow" />
        <div className="trail" aria-hidden="true">
          {STORY_CHAPTERS.map((chapter, index) => (
            <i
              key={chapter.n}
              className="dot"
              style={{ "--p": (index / last) * 100 } as CSSProperties}
            />
          ))}
        </div>
        <div className="blob" aria-hidden="true" />
        <div className="wrap">
          {STORY_CHAPTERS.map((chapter) => (
            <div className="ch" key={chapter.n}>
              <b>{chapter.n}</b>
              <h2>{chapter.title}</h2>
              <p>{chapter.body}</p>
            </div>
          ))}
        </div>
        <div className="rail" aria-hidden="true" />
      </div>
    </section>
  );
}
