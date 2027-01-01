import { useSyncExternalStore } from "react";

export const VERSES = ["space", "dark", "light"] as const;
export type Verse = (typeof VERSES)[number];

const STORAGE_KEY = "devverse-theme";

/** Runs in <head> before first paint, so a saved mode does not flash. */
export const VERSE_INIT_SCRIPT = `try{var v=localStorage.getItem("${STORAGE_KEY}");if(v==="dark"||v==="light")document.documentElement.setAttribute("data-verse",v)}catch(e){}`;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getVerse(): Verse {
  const value = document.documentElement.getAttribute("data-verse");
  return value === "dark" || value === "light" ? value : "space";
}

export function nextVerse(verse: Verse): Verse {
  return VERSES[(VERSES.indexOf(verse) + 1) % VERSES.length] ?? "space";
}

export function setVerse(verse: Verse) {
  if (verse === "space") document.documentElement.removeAttribute("data-verse");
  else document.documentElement.setAttribute("data-verse", verse);
  try {
    localStorage.setItem(STORAGE_KEY, verse);
  } catch {
    // Storage blocked: the mode lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

export function useVerse(): Verse {
  return useSyncExternalStore(subscribe, getVerse, () => "space");
}
