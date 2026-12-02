import type { Service } from "@/content/services";
import { secondaryServices } from "@/content/services";
import { ArrowLink } from "./ui";

/** A service as an editorial row: number · title · description · includes. */
export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <article id={service.slug} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-14 reveal">
      <p className="text-sm text-muted tabular-nums md:col-span-1">{service.number}</p>
      <div className="md:col-span-5">
        <h3 className="text-h3">{service.title}</h3>
        <p className="mt-4 max-w-[30rem] text-muted">{service.description}</p>
        <ArrowLink href={service.landing} className="mt-6">
          {detailed ? `More about ${service.title.toLowerCase()}` : "Learn more"}
          <span className="sr-only"> — {service.title}</span>
        </ArrowLink>
      </div>
      <div className="md:col-span-6">
        <p className="label-plain">Includes</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 text-[0.9375rem]">
          {service.includes.map((item) => (
            <li key={item} className="border-b border-line py-2.5">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Secondary capabilities — deliberately smaller than the main services. */
export function SecondaryServices() {
  return (
    <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-baseline md:gap-8">
      <p className="label-plain flex-none">Also available</p>
      <ul className="flex flex-wrap gap-x-2 gap-y-2 text-[0.9375rem] text-muted">
        {secondaryServices.map((s, i) => (
          <li key={s}>
            {s}
            {i < secondaryServices.length - 1 && <span aria-hidden="true"> ·</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
