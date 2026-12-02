import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/components/CTA";
import { NewsletterForm } from "@/components/NewsletterForm";
import { ArticleCard, ProductCard } from "@/components/ProductCard";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { articles, products, topics } from "@/content/resources";

export const metadata: Metadata = pageMeta({
  title: "Web Design Resources, Guides & Checklists",
  description:
    "Practical web design resources from Marj Creative: checklists, guides and templates for business owners, designers and developers.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Resources for <em>better websites.</em>
          </>
        }
        intro="Practical templates, guides and tools for designers, developers and business owners. A small, curated library — growing over time."
      >
        <ul aria-label="Topics" className="flex flex-wrap justify-center gap-2">
            {topics.map((t) => (
              <li key={t} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-navy shadow-sm">
                {t}
              </li>
            ))}
          </ul>
      </PageHero>

      <Section tone="white" labelledBy="products-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="products-title" className="text-h2">
            Templates & guides
          </h2>
          <p className="text-muted">{products.length} resources in progress</p>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="updates" labelledBy="updates-title">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-6">
            <p className="label">Get notified</p>
            <h2 id="updates-title" className="text-h2 mt-6">
              Be first to know when new resources launch.
            </h2>
          </div>
          <div className="md:col-span-6">
            <NewsletterForm />
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="articles-title">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label">Journal</p>
            <h2 id="articles-title" className="text-h2 mt-6">
              Articles
            </h2>
            <p className="mt-6 max-w-[22rem] text-muted">Notes on web design, WordPress, Webflow, UX and conversion.</p>
          </div>
          <ul className="grid gap-x-8 md:col-span-8 md:grid-cols-2">
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CTA />
    </>
  );
}
