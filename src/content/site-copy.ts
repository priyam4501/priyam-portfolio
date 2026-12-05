/**
 * Editable copy for the home page that is NOT stored in Supabase.
 * Everything else on the home page (headline, bio, skills, projects, stats,
 * contact details) is read from the database. Edit the placeholders below.
 */

/** Fallback hero headline when `profile.tagline` is empty. */
export const DEFAULT_HEADLINE = "I build reliable full-stack software.";

/** The sentence that lights up word by word as you scroll. */
export const MANIFESTO =
  "Good backend work is mostly invisible. I model the data, shape the API and harden the edges until what is left feels obvious.";

export const STORY_CHAPTERS = [
  {
    n: "01",
    title: "I start with the problem.",
    body: "Requirements, data and edge cases come first. I write down what the system must do before I write a line of code.",
  },
  {
    n: "02",
    title: "Then I build it in layers.",
    body: "Clean APIs, a sensible schema and a UI on top, delivered in small pieces that can be tested early.",
  },
  {
    n: "03",
    title: "I ship and keep it healthy.",
    body: "Tests, logging and deploys that do not surprise anyone. After launch I watch what breaks and fix what matters.",
  },
] as const;

/** Used only if the skills / projects tables return nothing. */
export const FALLBACK_STRIP = ["Backend", "APIs", "Databases", "Frontend", "Testing", "DevOps"];
