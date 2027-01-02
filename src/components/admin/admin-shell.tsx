import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import { Link, useNavigate, useRouter, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  Braces,
  Briefcase,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Link2,
  Loader2,
  LogOut,
  User,
  Wrench,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { AdminContentSkeleton } from "@/components/admin/admin-skeleton";
import { VerseToggle } from "@/components/devverse/verse-toggle";
import { supabase } from "@/integrations/supabase/client";

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/admin", exact: true },
  { label: "Projects", icon: FolderKanban, to: "/admin/projects", exact: false },
  { label: "Experience", icon: Briefcase, to: "/admin/experience", exact: false },
  { label: "Skills", icon: Wrench, to: "/admin/skills", exact: false },
  { label: "Social Links", icon: Link2, to: "/admin/social-links", exact: false },
  { label: "Coding Stats", icon: Braces, to: "/admin/coding-stats", exact: false },
  { label: "Profile", icon: User, to: "/admin/profile", exact: false },
  { label: "Resume", icon: FileText, to: "/admin/resume", exact: false },
] as const;

// Shortest time the skeleton stays up, so cached sections don't just flicker.
const MIN_SKELETON_MS = 400;

const navItemClass = "admin-nav-link flex items-center gap-2 px-3 py-2 transition";

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const navigate = useNavigate();
  const router = useRouter();

  const [signingOut, setSigningOut] = useState(false);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [settledPath, setSettledPath] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setSettledPath(pathname), MIN_SKELETON_MS);
    return () => clearTimeout(timer);
  }, [pathname]);
  // Only first-time loads count; background refreshes keep the page visible.
  const loading = useIsFetching({
    queryKey: ["admin"],
    predicate: (query) => query.state.data === undefined,
  });
  // The next page isn't rendered until the route's session check has finished.
  const routing = useRouterState({ select: (s) => s.isLoading });
  const showSkeleton = settledPath !== pathname || routing || loading > 0;
  // Saves, deletes, publish toggles and reordering.
  const mutating = useIsMutating();

  async function signOut() {
    setSigningOut(true);
    await supabase.auth.signOut();
    await router.invalidate();
    navigate({ to: "/admin/login", replace: true });
  }

  return (
    <div className="dv-page dv-admin min-h-screen bg-background text-foreground md:flex">
      <aside className="border-b border-border bg-surface/40 md:min-h-screen md:w-60 md:border-b-0 md:border-r">
        <div className="px-5 py-5">
          <p className="label-mono text-accent">Admin</p>
          <p className="font-display text-lg font-semibold">Priyam Singh</p>
        </div>
        <nav className="flex flex-wrap gap-1 px-3 pb-4 md:flex-col">
          {NAV.map((item) => {
            const Icon = item.icon;
            const to = "to" in item ? item.to : undefined;
            return to ? (
              <Link
                key={item.label}
                to={to}
                activeOptions={{ exact: "exact" in item ? item.exact : false }}
                className={`${navItemClass} text-muted-foreground hover:bg-surface hover:text-foreground data-[status=active]:bg-surface data-[status=active]:text-accent`}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            ) : (
              <span
                key={item.label}
                title="Coming soon"
                className={`${navItemClass} cursor-not-allowed text-muted-foreground/50`}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </span>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
          <span className="label-mono text-muted-foreground">{email}</span>
          <div className="flex items-center gap-3">
            {mutating > 0 && (
              <span
                role="status"
                className="label-mono flex items-center gap-2 text-muted-foreground"
              >
                <Loader2 className="size-4 animate-spin text-accent" aria-hidden />
                Working…
              </span>
            )}
            <VerseToggle />
            <Link
              to="/"
              className="flex items-center gap-2 whitespace-nowrap rounded-md border border-border px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="size-4" aria-hidden />
              View Site
            </Link>
            <button
              type="button"
              onClick={signOut}
              disabled={signingOut}
              className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent"
            >
              {signingOut ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <LogOut className="size-4" aria-hidden />
              )}
              {signingOut ? "Signing Out…" : "Sign Out"}
            </button>
          </div>
        </header>
        <main className="px-6 py-8">
          {showSkeleton && <AdminContentSkeleton pathname={pathname} />}
          {/* Stays mounted while hidden so the page can load its data. */}
          <div hidden={showSkeleton} className="motion-safe:animate-in motion-safe:fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
