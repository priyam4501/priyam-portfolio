import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import type { Resume } from "@/lib/content";

export function ContactBlock({ email, resume }: { email: string | null; resume: Resume | null }) {
  const [toast, setToast] = useState({ text: "", show: false });
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    if (!email) return;
    let ok = true;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      ok = false;
    }
    setToast({
      text: ok ? "Email copied" : "Copy failed. Select the address and copy it manually",
      show: true,
    });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 2200);
  };

  return (
    <section className="pad" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="contact rv">
          <h2>Have a project in mind?</h2>
          <p>Tell me what you’re building and I’ll get back to you.</p>
          <div className="cta" style={{ justifyContent: "center", margin: 0 }}>
            {email ? (
              <>
                <a className="btn" href={`mailto:${email}`}>
                  Email me
                </a>
                <button className="btn copy" type="button" onClick={copy}>
                  Copy {email}
                </button>
              </>
            ) : (
              <Link className="btn" to="/contact">
                Contact form
              </Link>
            )}
            {resume && (
              <a className="btn" href={resume.fileUrl} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            )}
          </div>
        </div>
      </div>
      <div className={`toast${toast.show ? " show" : ""}`} role="status" aria-live="polite">
        {toast.text}
      </div>
    </section>
  );
}
