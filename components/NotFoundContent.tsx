import { ButtonLink } from "./ui";
import { cta } from "@/content/site";

/** Body of the 404 page, shared by the global and (site) not-found files. */
export function NotFoundContent() {
  return (
    <section className="section">
      <title>Page not found — Marjon Doping</title>
      <div className="container-x">
        <p className="label">Error 404</p>
        <h1 className="text-display mt-4 max-w-[16ch]">This page <em>doesn’t exist.</em></h1>
        <p className="text-lead mt-6 max-w-[30rem] text-muted">It may have moved. Try the work or start a conversation instead.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={cta.secondary.href} arrow>
            {cta.secondary.label}
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
