import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { AdminPageHeader, DeleteButton } from "@/components/admin/form-kit";
import { deleteContactMessage, listContactMessages } from "@/lib/admin-content";

export const Route = createFileRoute("/admin/messages")({
  component: AdminMessages,
  head: () => ({
    meta: [{ title: "Messages | Admin" }, { name: "robots", content: "noindex, nofollow" }],
  }),
});

function AdminMessages() {
  const queryClient = useQueryClient();
  const {
    data: rows = [],
    isLoading,
    error,
  } = useQuery({ queryKey: ["admin", "messages"], queryFn: listContactMessages });

  const remove = useMutation({
    mutationFn: deleteContactMessage,
    onSuccess: () => {
      toast.success("Message deleted.");
      queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <AdminPageHeader title="Messages" description="Sent from the contact form, newest first." />

      {error && (
        <p role="alert" className="mt-6 text-sm text-destructive">
          {(error as Error).message}
        </p>
      )}
      {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading messages…</p>}
      {!isLoading && !error && rows.length === 0 && (
        <p className="mt-6 text-sm text-muted-foreground">No messages yet.</p>
      )}

      <ul className="mt-6 space-y-4">
        {rows.map((row) => (
          <li key={row.id} className="rounded-md border border-border p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 break-words">
                <p className="font-medium">{row.name}</p>
                <a href={`mailto:${row.email}`} className="text-sm text-accent">
                  {row.email}
                </a>
                <p className="text-xs text-muted-foreground">
                  {new Date(row.created_at).toLocaleString()}
                </p>
              </div>
              <DeleteButton
                label={`message from ${row.name}`}
                onConfirm={() => remove.mutate(row.id)}
                pending={remove.isPending}
              />
            </div>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm">{row.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
