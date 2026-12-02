import Link from "next/link";
import { audiences } from "@/content/services";

/** Who I help — each audience links to the most relevant real project. */
export function WhoIHelp() {
  return (
    <ul className="grid border-t border-line md:grid-cols-2">
      {audiences.map((a, i) => (
        <li key={a.who} className={`border-b border-line reveal ${i % 2 === 0 ? "md:border-r" : ""}`}>
          <Link
            href={a.href}
            className={`group flex h-full items-start justify-between gap-6 py-6 transition-colors hover:bg-paper ${
              i % 2 === 0 ? "md:pr-8" : "md:pl-8"
            }`}
          >
            <span>
              <span className="block font-medium">{a.who}</span>
              <span className="mt-1 block text-[0.9375rem] text-muted">{a.need}</span>
              <span className="mt-3 block text-sm text-accent-ink">{a.project}</span>
            </span>
            <span aria-hidden="true" className="pt-1 text-muted transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
