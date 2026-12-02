import { useEffect, type RefObject } from "react";

/**
 * The small amount of JavaScript the design uses: reveal fallback, card
 * spotlight, hero parallax, custom cursor and magnetic buttons. Everything
 * else on the home page is pure CSS (scroll-driven animations).
 */
export function useHomeEffects(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const abort = new AbortController();
    const { signal } = abort;
    const undo: Array<() => void> = [];

    // Reveal fallback for browsers without scroll-driven animations.
    if (!CSS.supports("animation-timeline: view()")) {
      const items = el.querySelectorAll<HTMLElement>(".rv");
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
              }
            }),
          { threshold: 0.15 },
        );
        items.forEach((item) => io.observe(item));
        undo.push(() => io.disconnect());
      } else {
        items.forEach((item) => item.classList.add("in"));
      }
    }

    // Spotlight that follows the pointer on cards and case-study panels.
    el.querySelectorAll<HTMLElement>(".card,.pn").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--x", `${e.clientX - r.left}px`);
          card.style.setProperty("--y", `${e.clientY - r.top}px`);
        },
        { signal },
      );
    });

    const fine = matchMedia("(pointer:fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;

    if (fine && !reduced) {
      // Hero orb parallax.
      const hero = el.querySelector<HTMLElement>(".hero");
      hero?.addEventListener(
        "pointermove",
        (e) => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
          hero.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
        },
        { signal },
      );

      // Custom cursor that eases toward the pointer.
      const cur = el.querySelector<HTMLElement>(".cur");
      if (cur) {
        let x = 0;
        let y = 0;
        let tx = 0;
        let ty = 0;
        let frame = 0;
        window.addEventListener(
          "pointermove",
          (e) => {
            tx = e.clientX;
            ty = e.clientY;
            cur.classList.add("on");
          },
          { signal },
        );
        const loop = () => {
          x += (tx - x) * 0.18;
          y += (ty - y) * 0.18;
          cur.style.transform = `translate(${x}px,${y}px)`;
          frame = requestAnimationFrame(loop);
        };
        loop();
        undo.push(() => cancelAnimationFrame(frame));
        document.querySelectorAll<HTMLElement>("a,button,.card").forEach((target) => {
          target.addEventListener("pointerenter", () => cur.classList.add("big"), { signal });
          target.addEventListener("pointerleave", () => cur.classList.remove("big"), { signal });
        });
      }

      // Magnetic buttons.
      el.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
        btn.addEventListener(
          "pointermove",
          (e) => {
            const r = btn.getBoundingClientRect();
            btn.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${
              (e.clientY - r.top - r.height / 2) * 0.35
            }px`;
          },
          { signal },
        );
        btn.addEventListener("pointerleave", () => (btn.style.translate = ""), { signal });
      });
    }

    return () => {
      abort.abort();
      undo.forEach((fn) => fn());
    };
  }, [root]);
}
