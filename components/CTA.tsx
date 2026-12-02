import { intro } from "@/content/intro";
import { cta, site } from "@/content/site";
import { ButtonLink } from "./ui";

const riskReversal = ["Personalised quote before any work starts", "Revisions included in the agreed scope", "Support available after launch"];

/** Closing call to action used at the end of every major page. */
export function CTA({
  title = (
    <>
      {intro.closingLead} <em>{intro.closingTail}</em>
    </>
  ),
  text = "Tell me what you’re working on, what isn’t working, or what you’d like to build. I’ll reply with honest advice and a personalised quote.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section id="final-cta" aria-labelledby="cta-title" className="py-16 md:py-24">
      <div className="container-x">
        <div className="on-dark rounded-[2rem] bg-[linear-gradient(120deg,#0b2340_0%,#1666d8_100%)] px-6 py-14 text-center md:px-16 md:py-20">
          <h2 id="cta-title" className="mx-auto max-w-[44rem] text-[clamp(2rem,1.4rem+2.2vw,3rem)] leading-tight">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-[36rem] text-white/85">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={cta.primary.href} onDark arrow>
              {cta.primary.label}
            </ButtonLink>
            <ButtonLink href={cta.review.href} variant="secondary" onDark>
              {cta.review.label}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
            {riskReversal.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-sky">✓</span>
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/75">
            or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Slim mid-page CTA, so visitors never have to scroll to the end to act. */
export function InlineCTA({ text, action = "review" }: { text: string; action?: "primary" | "review" }) {
  const target = cta[action];
  return (
    <div className="flex flex-col gap-5 border-y border-line py-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-lead">{text}</p>
      <ButtonLink href={target.href} variant={action === "primary" ? "primary" : "secondary"} arrow className="self-start sm:self-auto">
        {target.label}
      </ButtonLink>
    </div>
  );
}
