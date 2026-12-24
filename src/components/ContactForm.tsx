"use client";

import { useState, useRef } from "react";
import { CONTACT_INFO } from "../data/portfolio";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Enter your name or studio.";
    if (!email || !EMAIL_PATTERN.test(email)) {
      nextErrors.email = "Enter a valid email address (for example, alex@studio.com).";
    }
    if (message.length < 10) {
      nextErrors.message = "Share a short note on your project, timeline, or deliverables.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch(CONTACT_INFO.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          `Unable to send the inquiry right now. Email ${CONTACT_INFO.email} directly instead.`
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `Connection interrupted. Check your network or email ${CONTACT_INFO.email} directly.`
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-hover-bone/20 bg-hover-obsidian p-8 sm:p-10"
      >
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-hover-gray">
          <span className="w-2 h-2 rounded-full bg-hover-bone" aria-hidden="true" />
          <span>Inquiry Received</span>
        </div>
        <h3 className="font-display font-medium text-2xl sm:text-3xl tracking-[-0.02em] text-hover-bone mt-4 text-balance">
          Message sent to {CONTACT_INFO.name}.
        </h3>
        <p className="text-sm sm:text-base text-hover-gray font-normal mt-3 leading-relaxed text-pretty">
          Your brief is in my inbox. Expect a reply within 24 hours with
          availability and next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 border border-hover-bone/25 text-xs font-mono uppercase tracking-[0.14em] text-hover-bone hover:bg-hover-bone hover:text-hover-ink active:scale-[0.97] transition-[transform,background-color,color] duration-150 ease-out-ui"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-hover-bone/15 bg-hover-obsidian/85 p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-hover-gray mb-2"
          >
            Name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            onChange={() => {
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            placeholder="Alex Rivera — North Studio"
            className="w-full min-h-[44px] bg-hover-ink/40 border border-hover-bone/25 px-3.5 py-2.5 text-base text-hover-bone placeholder:text-hover-gray/75 focus:border-hover-bone transition-colors duration-150 ease-out-ui"
          />
          {fieldErrors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-red-300"
            >
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase tracking-[0.14em] text-hover-gray mb-2"
          >
            Email
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            type="email"
            inputMode="email"
            name="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            onChange={() => {
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="alex@studio.com"
            className="w-full min-h-[44px] bg-hover-ink/40 border border-hover-bone/25 px-3.5 py-2.5 text-base text-hover-bone placeholder:text-hover-gray/75 focus:border-hover-bone transition-colors duration-150 ease-out-ui"
          />
          {fieldErrors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 font-mono text-xs text-red-300"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-scope"
          className="block font-mono text-xs uppercase tracking-[0.14em] text-hover-gray mb-2"
        >
          Project Scope (Optional)
        </label>
        <input
          id="contact-scope"
          type="text"
          name="project_scope"
          placeholder="Brand launch film, 2D/3D spot, HealthTech explainer, agency booking"
          className="w-full min-h-[44px] bg-hover-ink/40 border border-hover-bone/25 px-3.5 py-2.5 text-base text-hover-bone placeholder:text-hover-gray/75 focus:border-hover-bone transition-colors duration-150 ease-out-ui"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs uppercase tracking-[0.14em] text-hover-gray mb-2"
        >
          Brief / Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          onChange={() => {
            if (fieldErrors.message) {
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          placeholder="Outline the scope, target timeline, and deliverables…"
          className="w-full bg-hover-ink/40 border border-hover-bone/25 px-3.5 py-3 text-base text-hover-bone placeholder:text-hover-gray/75 focus:border-hover-bone transition-colors duration-150 ease-out-ui resize-y"
        />
        {fieldErrors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 font-mono text-xs text-red-300"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div aria-live="assertive">
        {status === "error" && (
          <p role="alert" className="text-xs font-mono text-red-300">
            {errorMessage}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-mono text-xs text-hover-gray">
          Direct to {CONTACT_INFO.email}
        </span>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3 bg-hover-bone text-hover-ink font-display font-medium text-sm tracking-[-0.01em] hover:bg-hover-boneLight active:scale-[0.97] disabled:active:scale-100 transition-[transform,background-color] duration-150 ease-out-ui disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <span
                className="w-3.5 h-3.5 border-2 border-hover-ink/30 border-t-hover-ink rounded-full animate-spin"
                aria-hidden="true"
              />
              <span>Sending…</span>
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
