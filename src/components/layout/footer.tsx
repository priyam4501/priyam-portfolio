import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { getSocialLinks } from "@/lib/content.functions";
import { socialIcon } from "@/components/home/contact-cta";

/**
 * Footer self-fetches real social links so it works on every route without
 * each page's loader carrying socials. Renders no icon row if none are published.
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
      <ul>
        <li>
          <Link to="/projects">Projects</Link>
        </li>
        <li>
          <Link to="/experience">Experience</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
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
              >
                <Icon className="size-4" strokeWidth={1.75} />
              </a>
            </li>
          );
        })}
      </ul>
      <p style={{ margin: "0 auto" }}>
        © {new Date().getFullYear()} Priyam Singh. Java Full-Stack Developer.
      </p>
    </footer>
  );
}
