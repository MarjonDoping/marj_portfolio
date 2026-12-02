import type { Testimonial } from "@/content/testimonials";
import { upworkReviews } from "@/content/testimonials";
import { upwork } from "@/content/site";

export function Stars({ rating = 5, className = "" }: { rating?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-[#f2a33a] ${className}`} role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={`size-4 ${i < Math.round(rating) ? "fill-current" : "fill-line"}`}>
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

const initials = (n: string) =>
  n
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** One review card — Upwork reviews show stars, the job title and date. */
export function ReviewCard({ t }: { t: Testimonial }) {
  const isUpwork = t.source === "Upwork";
  return (
    <figure className="v2-card flex h-full min-w-0 flex-col p-6 md:p-7">
      {t.rating ? (
        <p className="flex items-center gap-2">
          <Stars rating={t.rating} />
          <span className="text-sm font-semibold text-navy">{t.rating.toFixed(1)}</span>
        </p>
      ) : null}
      <p className={`font-semibold text-navy ${t.rating ? "mt-4" : ""}`}>“{t.headline}”</p>
      <blockquote className="mt-3 flex-1 text-[0.9375rem] leading-relaxed">
        <p>{t.quote}</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span
          aria-hidden="true"
          className={`flex size-10 flex-none items-center justify-center rounded-full text-xs font-semibold ${
            isUpwork ? "bg-[#0e7a00] text-white" : "bg-pale text-navy"
          }`}
        >
          {isUpwork ? "Up" : initials(t.name)}
        </span>
        <span className="min-w-0 text-sm">
          <span className="block truncate font-semibold text-navy">{isUpwork ? t.role : t.name}</span>
          <span className="block truncate text-muted">
            {isUpwork ? `Verified Upwork client${t.date ? ` · ${t.date}` : ""}` : `${t.role} · ${t.projectType}`}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewGrid({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={`${t.name}-${t.role}`} className="min-w-0">
          <ReviewCard t={t} />
        </li>
      ))}
    </ul>
  );
}

/** Compact Upwork proof bar: rating from the reviews shown + link to the profile. */
export function UpworkBar({ onDark }: { onDark?: boolean }) {
  const avg = upworkReviews.reduce((a, r) => a + (r.rating ?? 0), 0) / upworkReviews.length;
  return (
    <div
      className={`flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row ${
        onDark ? "bg-white/10 text-white" : "v2-card"
      }`}
    >
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:text-left">
        <span className="rounded-full bg-[#0e7a00] px-2.5 py-1 text-xs font-bold text-white">Upwork</span>
        <Stars rating={avg} />
        <span className={`font-semibold ${onDark ? "text-white" : "text-navy"}`}>{avg.toFixed(1)} on every client review</span>
        <span className={onDark ? "text-white/75" : "text-muted"}>· {upwork.jobs} Upwork jobs</span>
      </p>
      <a
        href={upwork.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`font-semibold underline underline-offset-4 ${onDark ? "text-white" : "text-navy hover:text-blue"}`}
      >
        View my Upwork profile ↗<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
