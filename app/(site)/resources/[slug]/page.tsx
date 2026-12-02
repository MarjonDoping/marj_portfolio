import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/ui";
import { getArticle, publishedArticles } from "@/content/resources";
import { site } from "@/content/site";

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: `${article.excerpt} By Marjon Doping, web designer.`,
    path: `/resources/${slug}`,
    type: "article",
  });
}

/** Minimal renderer for the article body: "## " headings, "- " lists, paragraphs. */
function renderBody(body: string) {
  const blocks = body.trim().split(/\n{2,}/);
  const out: ReactNode[] = [];
  blocks.forEach((block, i) => {
    const lines = block.split("\n");
    lines.forEach((line, j) => {
      const key = `${i}-${j}`;
      if (line.startsWith("## ")) out.push(<h2 key={key}>{line.slice(3)}</h2>);
      else if (line.startsWith("- ")) return;
      else out.push(<p key={key}>{line}</p>);
    });
    const items = lines.filter((l) => l.startsWith("- "));
    if (items.length)
      out.push(
        <ul key={`${i}-list`}>
          {items.map((l) => (
            <li key={l}>{l.slice(2)}</li>
          ))}
        </ul>,
      );
  });
  return out;
}

/** Only the paths from generateStaticParams exist (static export). */
export const dynamicParams = false;

export default async function ArticlePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article?.body) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published,
    author: { "@type": "Person", name: site.fullName, url: site.url },
    publisher: { "@id": `${site.url}/#person` },
    mainEntityOfPage: `${site.url}/resources/${article.slug}`,
  };

  const date = new Date(`${article.published}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <article className="bg-[linear-gradient(180deg,#faf7f1_0%,#f5f1e8_260px)] pt-14 pb-24 md:pt-20 md:pb-32">
        <div className="container-x">
          <header className="mx-auto max-w-[52rem] text-center">
            <p className="label rise">{article.topic}</p>
            <h1 className="text-h2 mt-4 rise [--i:1]">{article.title}</h1>
            <p className="mt-5 text-muted rise [--i:2]">
              {site.fullName} · <time dateTime={article.published}>{date}</time> · {article.readingTime}
            </p>
          </header>
          <div className="prose-md text-lead v2-card mx-auto mt-12 max-w-[46rem] p-6 md:p-12">
            {renderBody(article.body)}
          </div>
        </div>
      </article>
      <CTA />
      <JsonLd data={schema} />
    </>
  );
}
