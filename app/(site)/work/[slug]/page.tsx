import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CaseStudyGallery } from "@/components/CaseStudy";
import { CTA } from "@/components/CTA";
import { Metric } from "@/components/Metric";
import { getPageSpeed, PageSpeedScores } from "@/components/PageSpeed";
import { ProjectTile } from "@/components/ProjectCard";
import { UpworkBar } from "@/components/Reviews";
import { Sketch } from "@/components/Sketch";
import { ButtonLink, ExternalLink, isPlaceholder, JsonLd } from "@/components/ui";
import { DeviceMock } from "@/components/work/DeviceMock";
import { beforeAfter, currentWork, getProject, projects } from "@/content/projects";
import { cta, site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const isConcept = project.kind === "Design concept";
  const title = isConcept ? `${project.name} – UI Design Concept` : `${project.name} – Website Case Study`;
  const who = isConcept ? "UI design concept by Marj Creative." : `Web design & ${project.platform.split(" · ")[0]} build by Marj Creative.`;
  const description = `${project.summary} ${who}`.slice(0, 158);
  return pageMeta({
    title,
    description,
    path: `/work/${slug}`,
    image: { url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt },
  });
}

/** Only the paths from generateStaticParams exist (static export). */
export const dynamicParams = false;

/* Small building blocks, local to the case study layout */
function Band({ tone = "paper", id, children }: { tone?: "paper" | "cream" | "sky" | "navy"; id?: string; children: ReactNode }) {
  const bg = { paper: "", cream: "bg-cream", sky: "v2-sky-band", navy: "on-dark v2-deep-band" }[tone];
  return (
    <section aria-labelledby={id} className={`py-16 md:py-24 ${bg}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

function Heading({ id, eyebrow, title, accent, center }: { id: string; eyebrow: string; title: string; accent?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[44rem] text-center" : ""}>
      <p className="label">{eyebrow}</p>
      <h2 id={id} className="text-h2 mt-3">
        {title} {accent && <em>{accent}</em>}
      </h2>
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const isConcept = project.kind === "Design concept";
  const isLive = project.kind === "Live website";
  const speed = getPageSpeed(project.pagespeedKey);
  const isWordPress = project.platform.includes("WordPress");
  const serviceHref = isWordPress ? "/wordpress-web-design" : "/website-design";

  const pool = currentWork.includes(project) ? currentWork : projects.filter((p) => p.kind === project.kind);
  const i = pool.indexOf(project);
  const related = [1, 2, 3].map((n) => pool[(i + n) % pool.length]).filter((p) => p && p.slug !== project.slug);
  const next = related[0];

  /* At-a-glance facts: measured scores first, then project facts */
  const glance: { value: string; label: string }[] = speed?.desktop
    ? [
        { value: String(speed.desktop.performance), label: "Desktop performance" },
        { value: String(speed.desktop.seo), label: "SEO score" },
        { value: String(speed.desktop.accessibility), label: "Accessibility" },
        { value: project.platform.split(" · ")[0], label: "Platform" },
      ]
    : [
        { value: project.kind, label: "Project type" },
        { value: project.platform.split(" · ")[0], label: "Platform" },
        { value: project.industry.split(" / ")[0], label: "Industry" },
        { value: String(project.services.length), label: "Services delivered" },
      ];

  const flow = cs?.structure.split("→").map((s) => s.trim()).filter(Boolean) ?? [];
  const results = cs?.results ?? [];
  const pendingResults = results.filter((r) => isPlaceholder(r.value));
  const verifiedResults = results.filter((r) => !isPlaceholder(r.value));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
      { "@type": "ListItem", position: 3, name: project.name, item: `${site.url}/work/${project.slug}` },
    ],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url: `${site.url}/work/${project.slug}`,
    image: `${site.url}${project.cover.src}`,
    creator: { "@id": `${site.url}/#person` },
    genre: project.services.join(", "),
    ...(project.liveUrl && isLive ? { sameAs: project.liveUrl } : {}),
  };

  return (
    <>
      {/* 1. Hero — split like the homepage */}
      <section aria-labelledby="cs-title" className="grid lg:grid-cols-2">
        <div className="flex items-center bg-paper px-5 py-14 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-[36rem] rise">
            <nav aria-label="Breadcrumb" className="text-sm">
              <ol className="flex gap-2 text-muted">
                <li>
                  <Link href="/work" className="hover:text-navy">
                    Work
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-navy">
                  {project.name}
                </li>
              </ol>
            </nav>
            <p className="label mt-8">
              {isConcept ? "Design concept" : "Case study"} · {project.industry}
            </p>
            <h1 id="cs-title" className="text-display mt-3">
              {project.name}
            </h1>
            <p className="text-lead mt-5 text-navy">{project.summary}</p>
            <p className="mt-3">{project.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {project.services.map((s) => (
                <li key={s} className="rounded-full bg-white px-3 py-1 font-medium text-navy shadow-sm">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={cta.primary.href} arrow>
                {cta.primary.label}
              </ButtonLink>
              {project.liveUrl && (
                <ExternalLink href={project.liveUrl}>{project.kind === "In development" ? "Preview the staging site" : "Visit the live site"}</ExternalLink>
              )}
              {!project.liveUrl && project.behanceUrl && <ExternalLink href={project.behanceUrl}>View on Behance</ExternalLink>}
            </div>
          </div>
        </div>
        <div className="flex items-center bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_55%,#7fb1e0_100%)] px-5 py-10 sm:px-10">
          <DeviceMock project={project} priority className="w-full !bg-none shadow-none" sizes="(min-width: 1024px) 42vw, 90vw" />
        </div>
      </section>

      {/* 2. At a glance */}
      <section aria-label="At a glance" className="on-dark v2-navy-band">
        <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4 md:py-12">
          {glance.map((g) => (
            <div key={g.label} className="text-center">
              <dt className="sr-only">{g.label}</dt>
              <dd className="text-3xl font-medium tracking-tight text-white md:text-4xl">{g.value}</dd>
              <dd className="mt-1 text-sm text-white/75">{g.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Overview + challenge */}
      <Band id="cs-overview">
        <Heading id="cs-overview" eyebrow="The project" title="Overview" accent={cs ? "& challenge." : undefined} center />
        <div className={`mx-auto mt-12 grid max-w-[64rem] gap-6 ${cs ? "md:grid-cols-2" : ""}`}>
          <div className="v2-card p-7 md:p-9">
            <p className="label">Overview</p>
            <p className="text-lead mt-4">{cs?.overview ?? project.description}</p>
          </div>
          {cs && (
            <div className="v2-card p-7 md:p-9">
              <p className="label">The challenge</p>
              <p className="text-lead mt-4">{cs.challenge}</p>
            </div>
          )}
        </div>
      </Band>

      {/* 4. Strategy */}
      {cs && (
        <Band tone="cream" id="cs-strategy">
          <Heading id="cs-strategy" eyebrow="Strategy" title="How I" accent="approached it." center />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cs.strategy.map((s, n) => (
              <li key={s} className="v2-card flex flex-col p-6 reveal">
                <span className="flex size-9 items-center justify-center rounded-full bg-pale text-sm font-semibold text-blue">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-navy">{s}</p>
              </li>
            ))}
          </ol>
        </Band>
      )}

      {/* 5. Page structure as a flow */}
      {flow.length > 1 && (
        <Band id="cs-structure">
          <Heading id="cs-structure" eyebrow="UX / Structure" title="The page," accent="section by section." center />
          <ol className="mx-auto mt-12 flex max-w-[64rem] flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {flow.map((step, n) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-navy shadow-sm">
                  <span className="mr-2 text-blue">{n + 1}</span>
                  {step}
                </span>
                {n < flow.length - 1 && (
                  <span aria-hidden="true" className="text-blue">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Band>
      )}

      {/* 6. Design + build */}
      {cs && (
        <Band tone="cream" id="cs-build">
          <Heading id="cs-build" eyebrow="Design & build" title="How it" accent="looks and works." center />
          <div className="mx-auto mt-12 grid max-w-[64rem] gap-6 md:grid-cols-2">
            <div className="v2-card flex flex-col p-7">
              <div className="rounded-xl bg-pale p-4">
                <Sketch kind="design" />
              </div>
              <p className="label mt-6">Visual design</p>
              <p className="mt-3 leading-relaxed">{cs.visual}</p>
            </div>
            <div className="v2-card flex flex-col p-7">
              <div className="rounded-xl bg-pale p-4">
                <Sketch kind="build" />
              </div>
              <p className="label mt-6">Development · {project.platform}</p>
              <p className="mt-3 leading-relaxed">{cs.development ?? project.description}</p>
            </div>
          </div>
        </Band>
      )}

      {/* 7. Before / after */}
      {beforeAfter.project === project.slug && (
        <Band id="cs-ba">
          <Heading id="cs-ba" eyebrow="Before / After" title="See what" accent="changed." center />
          <div className="mt-12">
            <BeforeAfter before={beforeAfter.before} after={beforeAfter.after} changes={beforeAfter.changes} />
          </div>
        </Band>
      )}

      {/* 8. Gallery */}
      {project.gallery?.length ? (
        <Band tone="sky" id="cs-gallery">
          <Heading id="cs-gallery" eyebrow={isConcept ? "Screens" : "Desktop & mobile"} title="The website" accent={isConcept ? "screens." : "on every screen."} center />
          <div className="mt-12">
            <CaseStudyGallery shots={project.gallery} />
          </div>
        </Band>
      ) : null}

      {/* 9. Results */}
      <Band id="cs-results">
        <Heading id="cs-results" eyebrow="Results" title="Measured" accent="results." center />
        <div className="mx-auto mt-12 grid max-w-[64rem] gap-6">
          {isConcept ? (
            <div className="v2-card p-7 text-center">
              <p className="text-lead">
                This is a self-initiated design concept, so there are no client results to report. It shows visual direction,
                layout and UI thinking.
              </p>
            </div>
          ) : (
            <>
              {speed?.desktop && (
                <div className="v2-card p-6 md:p-9">
                  <PageSpeedScores siteKey={project.pagespeedKey!} />
                </div>
              )}
              {verifiedResults.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-3">
                  {verifiedResults.map((r) => (
                    <Metric key={r.label} value={r.value} label={r.label} />
                  ))}
                </div>
              )}
              {pendingResults.map((r) => (
                <p key={r.label} className="flex flex-wrap items-center justify-center gap-3 text-muted">
                  <span className="placeholder">{r.value}</span> {r.label}
                </p>
              ))}
              <UpworkBar />
            </>
          )}
        </div>
      </Band>

      {/* 10. See it live */}
      {(project.liveUrl || project.behanceUrl) && (
        <section aria-labelledby="cs-live" className="on-dark v2-deep-band py-16 text-center md:py-20">
          <div className="container-x">
            <p className="label">{project.kind === "In development" ? "In development" : isConcept ? "Full presentation" : "Live website"}</p>
            <h2 id="cs-live" className="text-h2 mt-3">
              {project.kind === "In development" ? (
                <>
                  Preview <em>{project.name}.</em>
                </>
              ) : isConcept ? (
                <>
                  See every <em>screen.</em>
                </>
              ) : (
                <>
                  See {project.name} <em>live.</em>
                </>
              )}
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={project.liveUrl ?? project.behanceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-on-dark">
                {project.liveUrl ? (project.kind === "In development" ? "Preview the site" : "Visit the website") : "View on Behance"} ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {!isConcept && (
                <Link href={serviceHref} className="btn btn-secondary btn-on-dark" aria-label={`Get a similar website — ${isWordPress ? "WordPress web design" : "website design"} services`}>
                  Get a similar website →
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 11. More case studies */}
      {related.length > 0 && (
        <Band tone="cream" id="cs-more">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading id="cs-more" eyebrow="Keep exploring" title="More" accent="case studies." />
            {next && (
              <Link href={`/work/${next.slug}`} className="link-arrow">
                Next: {next.name} <span aria-hidden="true" className="arrow">→</span>
              </Link>
            )}
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProjectTile project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
              </li>
            ))}
          </ul>
        </Band>
      )}

      <CTA />
      <JsonLd data={[schema, breadcrumb]} />
    </>
  );
}
