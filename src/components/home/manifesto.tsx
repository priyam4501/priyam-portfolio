import { Fragment, type CSSProperties } from "react";

import { MANIFESTO } from "@/content/site-copy";

export function Manifesto() {
  const words = MANIFESTO.split(/\s+/).slice(0, 32);
  return (
    <section className="mf">
      <div className="wrap">
        <p>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span style={{ "--i": index } as CSSProperties}>{word}</span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
