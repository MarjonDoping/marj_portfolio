"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

/** Email signup for resource/product launches (Formspree). */
export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(site.forms.newsletter, {
        method: "POST",
        body: new FormData(form),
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
      <p role="status" className="text-lead">
        You’re on the list. I’ll email you when new resources are ready.
      </p>
    );
  }

  return (
    <form action={site.forms.newsletter} method="POST" onSubmit={onSubmit} className="w-full max-w-[32rem]">
      <input type="hidden" name="_subject" value="Resources waitlist signup" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label htmlFor="newsletter-email" className="text-[0.9375rem] font-medium">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          className="min-h-12 flex-1 rounded-full border border-line bg-white px-5 text-base placeholder:text-muted/70 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
        />
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? "Joining…" : "Notify me"}
        </button>
      </div>
      <p role="alert" className="mt-3 text-sm text-accent-ink empty:hidden">
        {status === "error" ? "Something went wrong. Please try again." : ""}
      </p>
    </form>
  );
}
