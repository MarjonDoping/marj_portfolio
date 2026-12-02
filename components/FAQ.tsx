import type { Faq } from "@/content/faqs";
import { JsonLd } from "./ui";

/** Accessible accordion using native <details>/<summary> — no JS required. */
export function FAQ({ items, schema = true }: { items: Faq[]; schema?: boolean }) {
  return (
    <div className="border-t border-line">
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-6 text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] font-medium tracking-tight transition-colors hover:text-accent-ink">
            {item.q}
            <span aria-hidden="true" className="faq-icon relative block size-4 flex-none" />
          </summary>
          <p className="max-w-[44rem] pb-7 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
