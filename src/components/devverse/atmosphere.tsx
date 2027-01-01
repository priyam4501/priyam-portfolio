import { useEffect, useRef } from "react";

import { startUniverse } from "./engine";
import { useVerse } from "./verse";
import { isWarp } from "./warp";
import "./atmosphere.css";

export function Atmosphere({ showCore }: { showCore: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const core = useRef(showCore);
  const verse = useVerse();
  core.current = showCore;

  useEffect(() => {
    // The effects are hidden in Dark and Light, so do not animate them.
    if (verse !== "space" || !canvas.current) return;
    return startUniverse(canvas.current, { isWarp, showCore: () => core.current });
  }, [verse]);

  return (
    <>
      <canvas id="devverse-canvas" ref={canvas} aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div className="ambient-vignette" aria-hidden="true" />
    </>
  );
}
