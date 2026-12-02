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
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
