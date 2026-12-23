"use client";

import { useState } from "react";
import { CONTACT_INFO } from "../data/portfolio";
import { trackMetric } from "../lib/analytics";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(CONTACT_INFO.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        trackMetric("Form Conversion");
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          "Could not send right now. Please email luan@luanmcarvalho.com directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please reach out directly at luan@luanmcarvalho.com."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="border border-hover-bone/20 bg-hover-obsidian p-8 sm:p-10">
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-hover-gray">
          <span className="w-2 h-2 rounded-full bg-hover-bone" />
          <span>Inquiry Received</span>
        </div>
        <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-[-0.02em] text-hover-bone mt-4">
          Thank you for reaching out.
        </h3>
        <p className="text-sm sm:text-base text-hover-gray font-light mt-3 leading-relaxed">
          Your message is in my inbox. I typically reply within 24 hours with
          availability and next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] text-hover-bone hover:bg-hover-bone hover:text-hover-ink transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hover-bone/15 bg-hover-obsidian/80 p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-gray mb-2"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            placeholder="Your name or studio"
            className="w-full bg-transparent border-b border-hover-bone/25 py-2.5 text-sm sm:text-base text-hover-bone placeholder:text-hover-gray/45 focus:outline-none focus:border-hover-bone transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-gray mb-2"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            placeholder="you@studio.com"
            className="w-full bg-transparent border-b border-hover-bone/25 py-2.5 text-sm sm:text-base text-hover-bone placeholder:text-hover-gray/45 focus:outline-none focus:border-hover-bone transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-scope"
          className="block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-gray mb-2"
        >
          Project Scope (Optional)
        </label>
        <input
          id="contact-scope"
          type="text"
          name="project_scope"
          placeholder="e.g. Brand launch film, 2D/3D spot, agency booking"
          className="w-full bg-transparent border-b border-hover-bone/25 py-2.5 text-sm sm:text-base text-hover-bone placeholder:text-hover-gray/45 focus:outline-none focus:border-hover-bone transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-[0.15em] text-hover-gray mb-2"
        >
          Brief / Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell me about the project, timeline, and deliverables..."
          className="w-full bg-transparent border-b border-hover-bone/25 py-2.5 text-sm sm:text-base text-hover-bone placeholder:text-hover-gray/45 focus:outline-none focus:border-hover-bone transition-colors resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-xs font-mono text-red-300">{errorMessage}</p>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-mono text-[11px] text-hover-gray">
          Direct to {CONTACT_INFO.email}
        </span>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-hover-bone text-hover-ink font-display font-medium text-sm tracking-[-0.01em] hover:bg-white transition-colors disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-hover-ink/30 border-t-hover-ink rounded-full animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
