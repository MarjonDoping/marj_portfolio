import type { ReactNode } from "react";

/** Simple long-form layout for legal pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="pt-14 pb-24 md:pt-20 md:pb-32">
      <div className="container-x">
        <header className="text-center">
          <p className="label">Legal</p>
          <h1 className="text-h2 mt-4">{title}</h1>
          <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
        </header>
        <div className="prose-md v2-card mx-auto mt-12 max-w-[46rem] p-6 md:p-12">{children}</div>
      </div>
    </article>
  );
}
