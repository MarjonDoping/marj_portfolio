import { process, reasons } from "@/content/services";
import { ArrowLink } from "./ui";

export function ProcessStep({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <li className="border-t border-ink pt-5 reveal">
      <p className="text-sm tabular-nums text-muted">{number}</p>
      <h3 className="text-h4 mt-8 md:mt-12">{title}</h3>
      <p className="mt-3 text-[0.9375rem] text-muted">{text}</p>
    </li>
  );
}

export function ProcessSteps() {
  return (
    <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
      {process.map((step) => (
        <ProcessStep key={step.number} {...step} />
      ))}
    </ol>
  );
}

export function Reasons() {
  return (
    <ol className="grid border-t border-line md:grid-cols-2">
      {reasons.map((r, i) => (
        <li
          key={r.title}
          className={`grid grid-cols-[2.5rem_1fr] border-b border-line py-8 md:py-10 reveal ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}
        >
          <span className="text-sm tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-h4">{r.title}</h3>
            <p className="mt-3 max-w-[30rem] text-muted">{r.text}</p>
            <ArrowLink href={r.proof.href} className="mt-5 text-[0.9375rem]">
              {r.proof.label}
            </ArrowLink>
          </div>
        </li>
      ))}
    </ol>
  );
}
