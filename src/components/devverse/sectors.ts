import { useEffect, useState } from "react";

export const SECTORS = [
  { id: "home", name: "ORIGIN", label: "" },
  { id: "about", name: "MANIFESTO", label: "01.Manifesto" },
  { id: "projects", name: "ARTIFACTS", label: "02.Artifacts" },
  { id: "skills", name: "SYSTEMS", label: "03.Systems" },
  { id: "experience", name: "ORBIT LOG", label: "04.Orbit" },
  { id: "contact", name: "TRANSMIT", label: "05.Transmit" },
] as const;

/** Id of the section currently under the 35% line of the viewport. */
export function useActiveSector(pathname: string): string {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.35;
      let current = "home";
      for (const { id } of SECTORS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return active;
}
