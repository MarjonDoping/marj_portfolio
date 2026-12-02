import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { getPageSpeed, pagespeedMeta } from "@/components/PageSpeed";
import { PageSpeedChart, type SpeedRow } from "@/components/PageSpeedChart";
import { ProjectTile } from "@/components/ProjectCard";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ReviewGrid, UpworkBar } from "@/components/Reviews";
import { SectionIntro } from "@/components/ui";
import { Spotlight } from "@/components/work/Spotlight";
import { currentWork, getProject, projects, type Project } from "@/content/projects";
import { upwork, websitesDone } from "@/content/site";
import { upworkReviews } from "@/content/testimonials";

export const metadata: Metadata = pageMeta({
  title: "Web Design Portfolio & Case Studies",
  description:
    "Web design portfolio of Marjon Doping, a web designer in the Philippines: real client websites in WordPress and Astro, with measured PageSpeed results.",
  path: "/work",
});

/** Four large spotlight case studies, then the rest of the current client work. */
const spotlight = ["gl-auto", "impact-cleaning", "clean-space", "burlington-food-hall"].map(getProject).filter(Boolean) as Project[];
const moreClientWork = currentWork.filter((p) => !spotlight.includes(p));
const earlierWork = projects.filter((p) => !currentWork.includes(p));

const speedRows: SpeedRow[] = currentWork.flatMap((p) => {
  const s = getPageSpeed(p.pagespeedKey);
  return s?.desktop && s?.mobile ? [{ slug: p.slug, name: p.name, desktop: s.desktop, mobile: s.mobile }] : [];
});
const topScore = Math.max(...speedRows.map((r) => r.desktop.performance));
const measuredOn = new Date(`${pagespeedMeta.measuredOn}T00:00:00Z`).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            Website design &amp; WordPress case studies <em>for real businesses.</em>
          </>
        }
        intro="Websites I’ve designed and built for businesses in Canada, the US, Europe and Australia — each with the UX decisions, the build and the measured results."
      >
        <ul className="flex flex-wrap justify-center gap-2 text-sm">
          {[`${websitesDone} live websites done`, `Top desktop PageSpeed: ${topScore}`, `5.0★ Upwork client reviews`, `${upwork.jobs} Upwork jobs`].map((c) => (
            <li key={c} className="rounded-full bg-white px-4 py-2 font-medium text-navy shadow-sm">
              {c}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Featured case studies */}
      <section aria-labelledby="featured-title" className="v2-sky-band py-20 md:py-28">
        <div className="container-x">
          <SectionIntro
            center
            id="featured-title"
            label="Featured"
            title="Featured"
            titleMuted="case studies."
            intro="The brief, the UX decisions, the build — and the measured results on the live site."
          />
          <div className="mt-16 grid gap-20 md:gap-28">
            {spotlight.map((p, i) => (
              <Spotlight key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* More client websites */}
      <section aria-labelledby="more-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionIntro center id="more-title" label="Client websites" title="More client" titleMuted="websites." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreClientWork.map((p) => (
              <li key={p.slug}>
                <ProjectTile project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section aria-labelledby="numbers-title" className="bg-cream py-20 md:py-28">
        <div className="container-x">
          <SectionIntro
            center
            id="numbers-title"
            label="By the numbers"
            title="Measured,"
            titleMuted="not described."
            intro={`PageSpeed (Lighthouse) scores from the live client homepages, measured ${measuredOn}.`}
          />
          <div className="mx-auto mt-12 max-w-[64rem]">
            <PageSpeedChart rows={speedRows} caption={`${pagespeedMeta.tool} · 90+ is good · lab test of each live homepage · ${measuredOn}`} />
          </div>
        </div>
      </section>

      {/* Earlier work & concepts */}
      <section aria-labelledby="earlier-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionIntro
            center
            id="earlier-title"
            label="Archive"
            title="Earlier work &"
            titleMuted="design concepts."
            intro="Earlier client websites and self-initiated UI concepts designed in Figma."
          />
          <div className="mt-12">
            <ProjectGrid projects={earlierWork} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-title" className="v2-sky-band py-20 md:py-28">
        <div className="container-x">
          <SectionIntro center id="reviews-title" label="Reviews" title="What clients say" titleMuted="on Upwork." />
          <div className="mt-12">
            <ReviewGrid items={upworkReviews} />
          </div>
          <div className="mt-6">
            <UpworkBar />
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
