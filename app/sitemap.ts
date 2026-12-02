import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { landingPages } from "@/content/landing-pages";
import { projects } from "@/content/projects";
import { publishedArticles } from "@/content/resources";
import { site } from "@/content/site";

/** Date of this build — tells Google when pages last changed. */
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/resources", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified, priority: p === "" ? 1 : p === "/privacy" || p === "/terms" ? 0.3 : 0.8 })),
    ...landingPages.map((p) => ({ url: `${site.url}/${p.slug}`, lastModified, priority: p.slug === "web-designer-philippines" ? 0.9 : 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified, priority: p.featured ? 0.7 : 0.5 })),
    ...publishedArticles.map((a) => ({ url: `${site.url}/resources/${a.slug}`, lastModified: a.published, priority: 0.5 })),
  ];
}
