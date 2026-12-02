import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { getPageSpeed } from "./PageSpeed";

/** Small dark pill used on screenshots (scores, status). */
export function ShotBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-navy-900/90 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-white uppercase">
      {children}
    </span>
  );
}

/** Project card for grids (Work page, landing pages, related work). */
export function ProjectTile({ project, sizes, headingLevel = "h3" }: { project: Project; sizes: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const speed = getPageSpeed(project.pagespeedKey)?.desktop;
  const img = project.gallery?.find((g) => g.src.endsWith("-desktop.webp")) ?? project.cover;

  return (
    <article className="v2-card h-full p-2.5">
      <Link href={`/work/${project.slug}`} className="project-link group flex h-full flex-col">
        <div className="project-media relative aspect-[16/10] overflow-hidden rounded-xl bg-pale">
          <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover object-top" />
          <span className="absolute top-3 left-3 flex gap-1.5">
            {speed ? (
              <>
                <ShotBadge>{speed.performance} perf</ShotBadge>
                <ShotBadge>{speed.seo} SEO</ShotBadge>
              </>
            ) : (
              <ShotBadge>{project.kind}</ShotBadge>
            )}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
          <p className="label-plain">{project.industry}</p>
          <Heading className="text-h4 mt-1.5 transition-colors group-hover:text-blue">{project.name}</Heading>
          <p className="mt-2 text-[0.9375rem]">{project.summary}</p>
          <p className="mt-auto flex items-center justify-between gap-3 pt-4 text-sm text-muted">
            <span>{project.platform}</span>
            <span aria-hidden="true" className="text-navy transition-transform group-hover:translate-x-1">
              →
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
