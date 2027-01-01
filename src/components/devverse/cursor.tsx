import { useEffect, useRef } from "react";

import "./cursor.css";

const HOVER_TARGETS = 'a, button, [role="button"], input, textarea';

/** Reticle cursor and magnetic buttons. Events are delegated, so new elements work too. */
export function Cursor() {
  const reticle = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = reticle.current;
    const point = dot.current;
    if (!ring || !point) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let frame = 0;
    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      point.style.left = `${mx}px`;
      point.style.top = `${my}px`;
      point.classList.add("is-visible");
      ring.classList.add("is-visible");

      const target = e.target instanceof Element ? e.target : null;
      ring.classList.toggle("is-hovering", Boolean(target?.closest(HOVER_TARGETS)));

      const next = target?.closest<HTMLElement>(".magnetic") ?? null;
      if (next !== magnet) release();
      magnet = next;
      if (magnet) {
        const rect = magnet.getBoundingClientRect();
        const dx = (mx - rect.left - rect.width / 2) * 0.22;
        const dy = (my - rect.top - rect.height / 2) * 0.22;
        magnet.style.translate = `${dx}px ${dy}px`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      release();
    };
  }, []);

  return (
    <>
      <div className="cursor-reticle" ref={reticle} aria-hidden="true" />
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
