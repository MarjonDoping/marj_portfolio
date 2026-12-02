import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * One place to build page metadata so every page gets a consistent title,
 * description, canonical URL and social preview.
 *
 * Guidelines: titles ≤ 60 characters (the layout appends “| Marj Creative”
 * unless `absoluteTitle` is used), descriptions 120–155 characters, and the
 * main search phrase near the start of both.
 */
/** Social preview used when a page doesn't set its own (1200×630). */
export const defaultOgImage = { url: "/og-image.png", width: 1200, height: 630, alt: site.title };

export function pageMeta({
  title,
  description,
  path,
  absoluteTitle,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given (no “| Marj Creative” suffix). */
  absoluteTitle?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [image ?? defaultOgImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [(image ?? defaultOgImage).url] },
  };
}
