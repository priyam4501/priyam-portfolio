import { useQuery } from "@tanstack/react-query";

import { getSocialLinks } from "@/lib/content.functions";
import { socialIcon } from "@/components/home/contact-cta";
import "@/components/devverse/layout.css";

/**
 * Footer self-fetches real social links so it works consistently across
 * every route (home, projects, experience, contact) without each page's
 * loader needing to carry socials just for this. Falls back to nothing
 * rendered (not a placeholder) if none are published yet.
 */
export function Footer() {
  const { data } = useQuery({
    queryKey: ["footer-social-links"],
    queryFn: () => getSocialLinks(),
    staleTime: 5 * 60 * 1000,
  });
  const socials = data?.socials ?? [];

  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Priyam Singh // Dev-Verse</span>
      {socials.length > 0 && (
        <ul className="flex items-center gap-5">
          {socials.map(({ platform, url }) => {
            const Icon = socialIcon(platform);
            const external = !url.startsWith("mailto:");
            return (
              <li key={platform}>
                <a
                  href={url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={platform}
                  className="transition-colors hover:text-accent"
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                </a>
              </li>
            );
          })}
        </ul>
      )}
      <span>Crafted with precision · No templates</span>
    </footer>
  );
}
