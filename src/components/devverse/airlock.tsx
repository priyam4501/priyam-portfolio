import { useEffect, useState } from "react";

import "./airlock.css";

const LOGS = [
  "INITIALIZING SPATIAL TELEMETRY...",
  "MOUNTING SPRING & RAILS MODULES...",
  "CALIBRATING DEV-VERSE COORDINATES...",
  "ORBITAL UPLINK READY.",
];

const DURATION = 1900; // ms

// Set only in the browser, so the intro plays once per full page load.
let hasPlayed = false;

export function Airlock() {
  const [eased, setEased] = useState(0);
  const [log, setLog] = useState(0);
  const [done, setDone] = useState(() => hasPlayed);

  useEffect(() => {
    const ready = () => {
      hasPlayed = true;
      document.body.classList.add("is-ready");
    };

    if (hasPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ready();
      setDone(true);
      return;
    }

    let frame = 0;
    const timers: number[] = [];
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(Math.max(now - start, 0) / DURATION, 1);
      setEased(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      setLog(t < 0.32 ? 0 : t < 0.64 ? 1 : t < 0.94 ? 2 : 3);

      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      // Pause at 100% so the last line registers, then stagger the page in.
      timers.push(
        window.setTimeout(() => {
          setDone(true);
          timers.push(window.setTimeout(ready, 180));
        }, 420),
      );
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className={done ? "airlock is-done" : "airlock"} aria-hidden="true">
      <noscript>
        <style>{".airlock{display:none}"}</style>
      </noscript>
      <div className="airlock-top">
        <span>PRIYAM.SYS // DEV-VERSE</span>
        <span>28.6139° N, 77.2090° E</span>
      </div>
      <div className="airlock-center">
        <span className="airlock-log">{LOGS[log]}</span>
        <div className="airlock-percent">{String(Math.round(eased * 100)).padStart(2, "0")}%</div>
        <div className="airlock-bar">
          <div className="airlock-bar-fill" style={{ width: `${(eased * 100).toFixed(2)}%` }} />
        </div>
      </div>
      <div className="airlock-bottom">
        <span>JAVA · SPRING BOOT · RAILS · REACT</span>
        <span>SECTOR CALIBRATION</span>
      </div>
    </div>
  );
}
