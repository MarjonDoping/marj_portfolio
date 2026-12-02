import Link from "next/link";
import type { Project } from "@/content/projects";
import { getPageSpeed } from "../PageSpeed";
import { DeviceMock } from "./DeviceMock";

/** Large alternating case-study row for the Work page. */
export function Spotlight({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const speed = getPageSpeed(project.pagespeedKey)?.desktop;
  const points = project.caseStudy?.strategy.slice(0, 3) ?? [];
  const href = `/work/${project.slug}`;

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12 reveal">
      <Link href={href} className={`group block lg:col-span-7 ${flip ? "lg:order-2" : ""}`} aria-label={`${project.name} case study`}>
        <DeviceMock project={project} />
      </Link>
      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="label">
          Case study {String(index + 1).padStart(2, "0")} · {project.industry}
        </p>
        <h3 className="text-h2 mt-3">
          <Link href={href} className="transition-colors hover:text-blue">
            {project.name}
          </Link>
        </h3>
        <p className="text-lead mt-4">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2 text-sm">
          <li className="rounded-full bg-white px-3 py-1 font-medium text-navy shadow-sm">{project.platform}</li>
          {speed && (
            <>
              <li className="rounded-full bg-white px-3 py-1 font-medium text-navy shadow-sm">{speed.performance} desktop perf</li>
              <li className="rounded-full bg-white px-3 py-1 font-medium text-navy shadow-sm">{speed.seo} SEO</li>
            </>
          )}
          {project.kind === "In development" && <li className="rounded-full bg-white px-3 py-1 font-medium text-navy shadow-sm">In development</li>}
        </ul>
        {points.length > 0 && (
          <ul className="mt-6 grid gap-2.5 text-[0.9375rem]">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 flex size-5 flex-none items-center justify-center rounded-full bg-pale text-xs text-blue">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}
        <Link href={href} className="btn btn-primary mt-8">
          Read the case study <span aria-hidden="true" className="arrow">→</span>
        </Link>
      </div>
    </article>
  );
}
