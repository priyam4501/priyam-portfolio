import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate, useRouterState } from "@tanstack/react-router";

import { SECTORS } from "@/components/devverse/sectors";
import { toggleWarp } from "@/components/devverse/warp";
import { getHomeData } from "@/lib/content.functions";

import "./command-menu.css";

type Command = { label: string; hint: string; run: () => void };

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [data, setData] = useState<Awaited<ReturnType<typeof getHomeData>> | null>(null);
  // Runs after the dialog closes, once page scrolling is unlocked.
  const pending = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelected(0);
    if (!data) {
      // If loading fails, the section jumps still work.
      getHomeData().then(setData, () => {});
    }
  }, [open, data]);

  const email =
    data?.profile?.email ||
    data?.socials.find((s) => s.url.startsWith("mailto:"))?.url.replace("mailto:", "");

  const commands: Command[] = [
    ...SECTORS.map(({ id, name }, index) => ({
      label: `Jump to 0${index} // ${name}`,
      hint: `#${id}`,
      run: () => {
        if (pathname === "/") document.getElementById(id)?.scrollIntoView();
        else void navigate({ to: "/", hash: id });
      },
    })),
    ...(data?.featured ?? []).map((project) => ({
      label: `Inspect Artifact: ${project.title}`,
      hint: "CASE STUDY",
      run: () => {
        if (pathname === "/") {
          window.dispatchEvent(new CustomEvent("dv:inspect", { detail: project.slug }));
        } else {
          void navigate({ to: "/projects/$slug", params: { slug: project.slug } });
        }
      },
    })),
    { label: "All Projects", hint: "PAGE", run: () => void navigate({ to: "/projects" }) },
    ...(email
      ? [
          {
            label: `Copy Email (${email})`,
            hint: "CLIPBOARD",
            run: () => void navigator.clipboard?.writeText(email).catch(() => {}),
          },
        ]
      : []),
    { label: "Admin Login", hint: "RESTRICTED", run: () => void navigate({ to: "/admin" }) },
    { label: "Toggle Starfield Warp Boost", hint: "DEV-VERSE", run: toggleWarp },
  ];

  const q = query.trim().toLowerCase();
  const filtered = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(q));

  const choose = (command: Command | undefined) => {
    if (!command) return;
    pending.current = command.run;
    onOpenChange(false);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected((value) => (value + step + filtered.length) % (filtered.length || 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(filtered[selected]);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="cmd-modal is-open dv-page">
          <Dialog.Content
            className="cmd-dialog"
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              // No automatic keyboard pop-up on touch screens.
              if (window.matchMedia("(pointer: coarse)").matches) event.preventDefault();
            }}
            onCloseAutoFocus={(event) => {
              const run = pending.current;
              pending.current = null;
              if (run) {
                event.preventDefault();
                run();
              }
            }}
          >
            <Dialog.Title className="sr-only">Command menu</Dialog.Title>
            <div className="cmd-input-wrap">
              <span className="cmd-prompt">&gt;_</span>
              <input
                type="text"
                className="cmd-input"
                aria-label="Search commands"
                placeholder="Jump to sector, inspect artifact, or run command..."
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelected(0);
                }}
                onKeyDown={onKeyDown}
              />
              <Dialog.Close className="cmd-close">ESC ×</Dialog.Close>
            </div>
            <div className="cmd-list">
              {filtered.map((command, index) => (
                <button
                  key={command.label}
                  type="button"
                  className={index === selected ? "cmd-item is-selected" : "cmd-item"}
                  onClick={() => choose(command)}
                >
                  <span>{command.label}</span>
                  <span className="cmd-item-hint">{command.hint}</span>
                </button>
              ))}
            </div>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
