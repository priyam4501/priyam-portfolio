// Shown while the admin session check resolves. Deliberately generic —
// no sidebar nav labels, no topbar, nothing that hints at the admin UI
// structure. Just an unbranded loading state.
export function AdminSkeleton() {
  return (
    <div
      className="dv-page dv-admin flex min-h-screen items-center justify-center bg-background"
      role="status"
      aria-label="Checking access"
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-4 px-6">
        <div className="size-8 rounded-full border-2 border-border border-t-accent motion-safe:animate-spin" />
        <div className="h-3 w-40 animate-pulse rounded bg-surface" />
        <div className="h-3 w-24 animate-pulse rounded bg-surface" />
        <span className="sr-only">Checking access…</span>
      </div>
    </div>
  );
}

// Placeholder for the content area, shaped like the section being opened so the
// layout doesn't jump when the real content replaces it.
export function AdminContentSkeleton({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/$/, "");
  const isDashboard = path === "/admin";
  const isForm = path === "/admin/profile" || /\/projects\/(new|.+\/edit)$/.test(path);

  return (
    <div role="status" aria-label="Loading section" className="motion-safe:animate-pulse">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="h-8 w-40 rounded bg-surface" />
          <div className="mt-2 h-4 w-64 max-w-full rounded bg-surface" />
        </div>
        {!isDashboard && !isForm && <div className="h-9 w-28 rounded-md bg-surface" />}
      </div>

      {isDashboard ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-32 rounded-xl border border-border bg-surface" />
          ))}
        </div>
      ) : isForm ? (
        <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-14 rounded-md bg-surface" />
          ))}
          <div className="h-32 rounded-md bg-surface sm:col-span-2" />
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <div className="h-11 bg-surface" />
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="border-t border-border px-4 py-4">
              <div className="h-4 rounded bg-surface" />
            </div>
          ))}
        </div>
      )}
      <span className="sr-only">Loading…</span>
    </div>
  );
}
