# Marjon Doping — Portfolio

Next.js 16 (App Router, Cache Components) · Tailwind CSS v4 · TypeScript. No animation or UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # all pages are prerendered statically
```

## Brand

- **Logo:** `public/brand/logo.svg` (navy), `logo-white.svg` (white + sky, for dark backgrounds), `mark.svg` + `mark-512.png` (icon). Outlined vectors — no font needed. Favicon is `app/icon.svg`, Apple icon `app/apple-icon.png`.
- **Type:** Figtree for everything, with *italic blue accent words* in headings (`<em>`). Sacramento script only for the “Marj” signature (`className="script"`).
- **Colour:** cream `#F5F1E8` / `#FAF7F1`, navy headings `#0A3A66`, deep navy `#0B2340`, link/eyebrow blue `#15598C`, accent blue `#2F6FB3`, sky `#9AD3F5`, pale blue `#E4EEF8`, body text `#4A4F57`. Tokens live in `app/globals.css` (`@theme`).

## Editing content

All content lives in `content/` as typed data — no copy is hardcoded in components.

| File | What it controls |
| --- | --- |
| `content/site.ts` | Name, email, socials, CV link, Formspree endpoints, Upwork stats, client logos, skills, tools |
| `content/live-projects.ts` | Current live client websites + full case studies. `featured: true` puts a project on the homepage |
| `content/projects.ts` | Shared types, earlier work and design concepts, before/after pair |
| `content/pagespeed.json` | Measured Lighthouse scores per site (mobile + desktop), shown in case studies and on the homepage |
| `content/services.ts` | Services, secondary services, "why work with me", process steps |
| `content/testimonials.ts` | Testimonials (real quotes only) |
| `content/faqs.ts` | FAQ |
| `content/resources.ts` | Products (set `status: "available"`, `price`, `href` to launch) and articles |
| `content/landing-pages.ts` | Google Ads landing pages (`/website-design`, etc.) |

### Project images

`public/images/projects/{key}-cover.webp` (desktop + phone composite thumbnail), `-desktop`, `-mobile` and `-full` (full-length page) were captured from the live sites on 2026-10-08. To add a project, capture the same four images and add an entry to `content/live-projects.ts`.

### PageSpeed scores

Scores are Lighthouse 12.8 lab results for each live homepage (the engine behind PageSpeed Insights), measured 2026-10-08. To refresh, run the sites through https://pagespeed.web.dev and update `content/pagespeed.json` — the homepage stats recalculate automatically.

### Placeholders

Values written as `[ADD …]` or marked `[CONFIRM]` are unverified. They render as dashed tags on the site so they can't be mistaken for real data. Search for them before launch:

```bash
grep -rn "\[ADD\|\[CONFIRM" content components app
```

## Structure

- `app/(site)/` — all pages share one header/footer layout. Routes: `/`, `/work`, `/work/[slug]`, `/services`, `/about`, `/resources`, `/resources/[slug]`, `/contact`, `/[landing]` (5 ad landing pages), `/privacy`, `/terms`, sitemap, robots, OG image
- `components/v2/` — site header, footer and homepage sections (hero work grid, trusted band, steps, results, services, inside the work, note, promise, FAQ)
- `components/` — PageHero, ProjectCard, ProjectGrid, CaseStudy (Hero/Section/Gallery), PageSpeed (+Chart), Metric, BeforeAfter, ServiceCard, ProcessStep, WhoIHelp, Testimonial, ProductCard (+ArticleCard), FAQ, CTA, ContactForm, NewsletterForm
- `public/images/` — optimized WebP assets from the previous portfolio
- `assets-archive/` — unused images from the previous site (not deployed)

Old routes (`/portfolio`, `/webDesign`, `/Wordpress`, `/graphicDesigns`, `/contactPage`) and the former `/v2` preview redirect to their current equivalents.
