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
  Mail,
  Menu,
  User,
  Wrench,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { AdminContentSkeleton } from "@/components/admin/admin-skeleton";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { VerseToggle } from "@/components/devverse/verse-toggle";
import { supabase } from "@/integrations/supabase/client";

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/admin", exact: true },
  { label: "Messages", icon: Mail, to: "/admin/messages", exact: false },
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

// Taller rows on phones make easier tap targets.
const navItemClass = "admin-nav-link flex items-center gap-2 px-3 py-3 transition md:py-2";

const actionClass =
  "flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-border px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent";

function AdminBrand() {
  return (
    <>
      <p className="label-mono text-accent">Admin</p>
      <p className="font-display text-lg font-semibold">Priyam Singh</p>
    </>
  );
}

function AdminNav({ onSelect }: { onSelect?: () => void }) {
  return (
    <nav aria-label="Admin sections" className="flex flex-col gap-1 px-3 pb-4">
      {NAV.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            to={item.to}
            onClick={onSelect}
            activeOptions={{ exact: item.exact }}
            className={`${navItemClass} text-muted-foreground hover:bg-surface hover:text-foreground data-[status=active]:bg-surface data-[status=active]:text-accent`}
          >
            <Icon className="size-4" aria-hidden />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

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

  const [menuOpen, setMenuOpen] = useState(false);
  const section =
    NAV.find((item) => (item.exact ? pathname === item.to : pathname.startsWith(item.to)))?.label ??
    "Admin";

  async function signOut() {
    setSigningOut(true);
    await supabase.auth.signOut();
    await router.invalidate();
    navigate({ to: "/admin/login", replace: true });
  }

  const actions = (
    <>
      <Link to="/" className={actionClass}>
        <ArrowLeft className="size-4" aria-hidden />
        View Site
      </Link>
      <button type="button" onClick={signOut} disabled={signingOut} className={actionClass}>
        {signingOut ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          <LogOut className="size-4" aria-hidden />
        )}
        {signingOut ? "Signing Out…" : "Sign Out"}
      </button>
    </>
  );

  return (
    <div className="dv-page dv-admin min-h-screen bg-background text-foreground md:flex">
      <aside className="hidden w-60 shrink-0 border-r border-border bg-surface/40 md:block md:min-h-screen">
        <div className="px-5 py-5">
          <AdminBrand />
        </div>
        <AdminNav />
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-border bg-background px-4 py-3 md:static md:px-6 md:py-4">
          <div className="flex items-center gap-3 md:hidden">
            {/* Radix handles Esc, tap-outside and keyboard focus. */}
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label="Open admin menu"
                className="flex size-11 items-center justify-center rounded-md border border-border transition hover:border-accent hover:text-accent"
              >
                <Menu className="size-5" aria-hidden />
              </SheetTrigger>
              <SheetContent
                side="left"
                aria-describedby={undefined}
                className="dv-admin flex w-72 max-w-[85vw] flex-col overflow-y-auto p-0"
              >
                <div className="px-5 py-5">
                  <SheetTitle className="sr-only">Admin menu</SheetTitle>
                  <AdminBrand />
                </div>
                <AdminNav onSelect={() => setMenuOpen(false)} />
                <div className="mt-auto flex flex-col gap-3 border-t border-border p-5">
                  <span className="label-mono break-all text-muted-foreground">{email}</span>
                  {actions}
                </div>
              </SheetContent>
            </Sheet>
            <span className="label-mono">{section}</span>
          </div>
          <span className="label-mono hidden text-muted-foreground md:block">{email}</span>
          <div className="flex items-center gap-3">
            {mutating > 0 && (
              <span
                role="status"
                className="label-mono flex items-center gap-2 text-muted-foreground"
              >
                <Loader2 className="size-4 animate-spin text-accent" aria-hidden />
                <span className="sr-only sm:not-sr-only">Working…</span>
              </span>
            )}
            <VerseToggle />
            <div className="hidden items-center gap-3 md:flex">{actions}</div>
          </div>
        </header>
        <main className="px-4 py-6 md:px-6 md:py-8">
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
