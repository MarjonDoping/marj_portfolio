import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { CTA, InlineCTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { ProcessSteps } from "@/components/ProcessStep";
import { ProjectTile } from "@/components/ProjectCard";
import { ReviewGrid, UpworkBar } from "@/components/Reviews";
import { MobileCTA } from "@/components/MobileCTA";
import { accentLast, PageHero } from "@/components/PageHero";
import { ButtonLink, JsonLd, Section, SectionIntro } from "@/components/ui";
import { pickFaqs } from "@/content/faqs";
import { getLandingPage, landingPages } from "@/content/landing-pages";
import { getProject, type Project } from "@/content/projects";
import { cta, site } from "@/content/site";
import { testimonials, upworkReviews } from "@/content/testimonials";

/**
 * Google Ads landing pages: /website-design, /wordpress-web-design,
 * /webflow-web-design, /website-redesign, /cro-website-optimization.
 * Content lives in content/landing-pages.ts.
 */
export function generateStaticParams() {
  return landingPages.map((p) => ({ landing: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[landing]">): Promise<Metadata> {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/${page.slug}` });
}

/** Only the paths from generateStaticParams exist (static export). */
export const dynamicParams = false;

export default async function LandingPage({ params }: PageProps<"/[landing]">) {
  const { landing } = await params;
  const page = getLandingPage(landing);
  if (!page) notFound();

  const work = page.projectSlugs.map(getProject).filter(Boolean) as Project[];
  const quotes = [...upworkReviews, ...testimonials.filter((t) => page.testimonialNames.includes(t.name))].slice(0, 3);
  const faqs = pickFaqs(page.faqQuestions);

  return (
    <>
      {/* Headline matched to search intent + CTA immediately */}
      <div id="hero">
        <PageHero eyebrow={page.eyebrow} title={accentLast(page.headline)} intro={page.intro}>
          <ButtonLink href={cta.primary.href} arrow>
            {cta.primary.label}
          </ButtonLink>
          <ButtonLink href={cta.review.href} variant="secondary">
            {cta.review.label}
          </ButtonLink>
        </PageHero>
      </div>

      {/* Problem */}
      <Section tone="white" labelledBy="problem-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label">The problem</p>
            <h2 id="problem-title" className="text-h2 mt-6">
              {page.problemHeading}
            </h2>
          </div>
          <ul className="border-t border-line md:col-span-8">
            {page.problems.map((p) => (
              <li key={p} className="text-lead flex gap-4 border-b border-line py-5 reveal">
                <span aria-hidden="true" className="text-muted">
                  —
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Solution */}
      <Section labelledBy="solution-title">
        <SectionIntro id="solution-title" label="The solution" title={page.solutionHeading} />
        <ul className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {page.solutions.map((s) => (
            <li key={s.title} className="border-t border-ink pt-5 pb-10 reveal">
              <h3 className="text-h4">{s.title}</h3>
              <p className="mt-3 text-[0.9375rem] text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
        <InlineCTA text="Want to see what this could look like for your business?" action="primary" />
      </Section>

      {/* Relevant work (proof) */}
      <Section tone="white" labelledBy="lp-work-title">
        <SectionIntro id="lp-work-title" label="Relevant work" title="Recent projects" />
        <ul className="mt-14 grid gap-x-6 gap-y-14 md:mt-20 md:grid-cols-3">
          {work.map((p) => (
            <li key={p.slug}>
              <ProjectTile project={p} sizes="(min-width: 768px) 33vw, 100vw" />
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials */}
      {quotes.length > 0 && (
        <Section labelledBy="lp-testimonials-title">
          <SectionIntro id="lp-testimonials-title" label="Testimonials" title="What people say." />
          <div className="mt-14 md:mt-20">
            <ReviewGrid items={quotes} />
          <div className="mt-6">
            <UpworkBar />
          </div>
          </div>
        </Section>
      )}

      {/* Process */}
      <Section tone="white" labelledBy="lp-process-title">
        <SectionIntro id="lp-process-title" label="Process" title="Simple process. Clear communication." />
        <div className="mt-14 md:mt-20">
          <ProcessSteps />
        </div>
      </Section>

      {/* FAQ */}
      <Section labelledBy="lp-faq-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <h2 id="lp-faq-title" className="text-h2 md:col-span-4">
            Frequently asked <em>questions.</em>
          </h2>
          <div className="md:col-span-8">
            <FAQ items={faqs} />
          </div>
        </div>
      </Section>

      <CTA />
      <MobileCTA />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.eyebrow,
          description: page.metaDescription,
          url: `${site.url}/${page.slug}`,
          provider: { "@id": `${site.url}/#person` },
          areaServed: ["Canada", "United States", "Europe", "Australia"],
        }}
      />
    </>
  );
}
