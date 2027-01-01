import { useState } from "react";

import { supabase } from "@/integrations/supabase/client";

import "@/components/devverse/transmit.css";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setErrorMessage(null);

    const { error } = await supabase.from("contact_messages").insert({
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    });

    if (error) {
      setErrorMessage(error.message);
      setStatus("error");
      return;
    }

    form.reset();
    setStatus("success");
  };

  return (
    <form onSubmit={onSubmit} className="transmit-form">
      <div className="field-group">
        <label htmlFor="contact-name" className="field-label">
          {"01 // Your Name"}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          placeholder="e.g. Aarav Mehta"
          className="field-input"
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-email" className="field-label">
          {"02 // Return Frequency (Email)"}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className="field-input"
        />
      </div>
      <div className="field-group">
        <label htmlFor="contact-message" className="field-label">
          {"03 // Transmission Payload"}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Tell me about the system, role, or problem we're solving..."
          className="field-textarea"
        />
      </div>
      <button type="submit" className="btn-primary magnetic" disabled={status === "submitting"}>
        <span>{status === "submitting" ? "Sending…" : "Dispatch Signal"}</span>
        <span aria-hidden="true">→</span>
      </button>
      {status === "success" && (
        <p role="status" className="form-status is-success">
          Message sent. Thanks, I'll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="form-status is-error">
          {errorMessage ?? "Something went wrong."} Please try again or email me directly.
        </p>
      )}
    </form>
  );
}
