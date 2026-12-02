"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";

const serviceOptions = [
  "Website Design",
  "WordPress Website",
  "Webflow Website",
  "Website Redesign",
  "Website Optimization / CRO",
  "Landing Page",
  "Website Review",
  "Other",
];
const budgetOptions = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"];
const timelineOptions = ["As soon as possible", "Within 1 month", "1 – 3 months", "3+ months", "Flexible"];

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-2 block w-full min-h-12 rounded-md border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors hover:border-muted focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-accent";

function Field({ label, name, required, children }: { label: string; name: string; required?: boolean; children?: React.ReactNode }) {
  return (
    <label htmlFor={name} className="block text-[0.9375rem] font-medium">
      {label}
      {required ? (
        <span className="text-accent-ink" aria-hidden="true">
          {" "}
          *
        </span>
      ) : (
        <span className="font-normal text-muted"> (optional)</span>
      )}
      {children}
    </label>
  );
}

/**
 * Project enquiry form. Posts to Formspree; works without JavaScript via
 * the native form action. `?type=review` preselects "Website Review".
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const service = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("type") === "review" && service.current) {
      service.current.value = "Website Review";
    }
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    // Clear inbox subject, e.g. "New enquiry: Website Design — Jane Smith"
    const data = new FormData(form);
    data.set("_subject", `New enquiry: ${data.get("service") || "Website project"} — ${data.get("name") || "Website visitor"}`);
    try {
      const res = await fetch(site.forms.contact, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <p className="label">Message sent</p>
        <p className="text-h3 mt-6">Thanks — I’ll be in touch soon.</p>
        <p className="mt-4 max-w-[30rem] text-muted">
          I’ll get back to you as soon as I can. If it’s urgent, email{" "}
          <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={site.forms.contact} method="POST" onSubmit={onSubmit} className="grid gap-6">
      <input type="hidden" name="_subject" value="New project enquiry — Marj Creative website" />
      {/* Honeypot for bots */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" required>
          <input id="name" name="name" type="text" autoComplete="name" required className={fieldClass} />
        </Field>
        <Field label="Email" name="email" required>
          <input id="email" name="email" type="email" autoComplete="email" required className={fieldClass} />
        </Field>
        <Field label="Company" name="company">
          <input id="company" name="company" type="text" autoComplete="organization" className={fieldClass} />
        </Field>
        <Field label="Current website" name="website">
          <input id="website" name="website" type="url" inputMode="url" placeholder="https://" className={fieldClass} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Service" name="service" required>
          <select id="service" name="service" ref={service} required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Choose one
            </option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Budget" name="budget">
          <select id="budget" name="budget" defaultValue="" className={fieldClass}>
            <option value="">Select</option>
            {budgetOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" name="timeline">
          <select id="timeline" name="timeline" defaultValue="" className={fieldClass}>
            <option value="">Select</option>
            {timelineOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" name="message" required>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="What are you working on? What isn’t working? What would you like to build?"
          className={`${fieldClass} resize-y`}
        />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Let’s Talk"}
          <span aria-hidden="true" className="arrow inline-block">
            →
          </span>
        </button>
        <p className="text-sm text-muted">
          <span aria-hidden="true" className="text-accent-ink">
            *
          </span>{" "}
          Required. Your details are only used to reply to you.
        </p>
      </div>

      <p role="alert" className="text-[0.9375rem] text-accent-ink empty:hidden">
        {status === "error" ? `Something went wrong. Please try again, or email ${site.email}.` : ""}
      </p>
    </form>
  );
}
