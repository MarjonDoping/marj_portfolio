import Image from "next/image";
import Link from "next/link";
import { GoogleIcon, LaurelAward, UpworkIcon } from "@/components/BrandIcons";
import { ShotBadge } from "@/components/ProjectCard";
import { ReviewGrid, UpworkBar } from "@/components/Reviews";
import { Sketch } from "@/components/Sketch";
import { getPageSpeed } from "@/components/PageSpeed";
import { ToolIcon, toolNames } from "@/components/ToolIcons";
import { JsonLd } from "@/components/ui";
import type { Faq } from "@/content/faqs";
import { intro } from "@/content/intro";
import { currentWork, getProject, type Project } from "@/content/projects";
import { site, websitesDone } from "@/content/site";
import type { Testimonial } from "@/content/testimonials";

const shot = (p: Project, kind: "desktop" | "mobile" | "full") => p.gallery?.find((g) => g.src.endsWith(`-${kind}.webp`));

/* ------------------------------------------------------------------ */
/* Hero — split: copy on cream, a live client site on a sky panel      */
/* ------------------------------------------------------------------ */
export function V2Hero() {
  return (
    <section aria-labelledby="v2-hero" className="relative overflow-hidden bg-paper">
      {/* Right half background on desktop — content stays on the header’s grid */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 left-1/2 hidden bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_55%,#7fb1e0_100%)] lg:block"
      />
      <div className="container-x relative grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div className="py-14 md:py-20 lg:py-16 lg:pr-14 xl:pr-20 rise">
          <p className="v2-eyebrow">
            <span className="hidden sm:inline">Marjon Doping · </span>Web designer in the Philippines
          </p>
          <h1 id="v2-hero" className="mt-5 text-[clamp(2.25rem,1rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.025em]">
            {/* Phrases stay together on larger screens so the headline breaks into three clean lines */}
            <span className="sm:block sm:whitespace-nowrap">Custom Web Design &amp;</span>{" "}
            <span className="sm:block sm:whitespace-nowrap">WordPress Services</span>{" "}
            <em className="sm:block sm:whitespace-nowrap">for Businesses</em>
          </h1>
          <p className="mt-6 max-w-[32rem] text-xl leading-[1.45] font-medium text-navy">{intro.headline}.</p>
          <p className="mt-3 max-w-[32rem] text-[1.0625rem] leading-[1.7] text-body">{intro.whoIAm}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/contact" className="v2-btn">
              Start a Project <span aria-hidden="true">→</span>
            </Link>
            <Link href="#work" className="link-arrow">
              See case studies <span aria-hidden="true" className="arrow">↓</span>
            </Link>
          </div>
        </div>

        {/* Work — full-bleed blue on mobile, sits on the blue half on desktop */}
        <div className="-mx-5 bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_55%,#7fb1e0_100%)] px-5 py-10 md:-mx-8 md:px-8 lg:mx-0 lg:bg-none lg:py-16 lg:pr-0 lg:pl-14 xl:pl-20">
          <HeroCollage />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hero work grid — one featured site + three equal cards               */
/* ------------------------------------------------------------------ */
const heroGrid = { featured: "gl-auto", rest: ["impact-cleaning", "clean-space", "burlington-food-hall"] };
/** Shorter names for the small cards so they never truncate. */
const shortNames: Record<string, string> = { "impact-cleaning": "Impact", "burlington-food-hall": "Burlington" };

function WorkCard({ slug, large, priority, className = "" }: { slug: string; large?: boolean; priority?: boolean; className?: string }) {
  const proj = getProject(slug);
  const img = proj && shot(proj, "desktop");
  if (!proj || !img) return null;
  const s = getPageSpeed(proj.pagespeedKey)?.desktop;
  return (
    <Link
      href={`/work/${proj.slug}`}
      className={`group block rounded-2xl bg-white p-2 shadow-[0_20px_40px_-24px_rgb(11_35_64/0.5)] ring-1 ring-[#0b2340]/5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 ${className}`}
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-[#e4eef8]">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority={priority}
          sizes={large ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 13vw, 30vw"}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </span>
      <span className={`flex items-center justify-between gap-2 ${large ? "px-2 pt-3 pb-1" : "px-1 pt-2"}`}>
        <span className="min-w-0">
          <span className={`block truncate font-medium text-[#0a3a66] ${large ? "" : "text-xs sm:text-sm"}`}>
            {large ? proj.name : (shortNames[proj.slug] ?? proj.name)}
          </span>
          {large && <span className="block truncate text-xs text-[#5a6270]">{proj.industry} · {proj.platform}</span>}
        </span>
        {s && (
          <span
            className={`flex flex-none items-center gap-1.5 rounded-full bg-[#e4eef8] font-semibold text-[#0a3a66] tabular-nums ${
              large ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[0.625rem]"
            }`}
            title="Desktop PageSpeed performance (Lighthouse)"
          >
            {s.performance}
            {large && <span className="font-medium text-[#5a6270]">perf · {s.seo} SEO</span>}
          </span>
        )}
      </span>
    </Link>
  );
}

function HeroCollage() {
  return (
    <div className="relative rise [--i:1]">
      <div className="w-full">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          <WorkCard slug={heroGrid.featured} large priority className="col-span-2 sm:col-span-3 rise" />
          {heroGrid.rest.map((slug, i) => (
            <WorkCard key={slug} slug={slug} className={`rise ${i === 2 ? "hidden sm:block" : ""}`} />
          ))}
        </div>
        <p className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#0a3a66]">
          <span>Scores: desktop PageSpeed (Lighthouse)</span>
          <Link href="#work" className="underline underline-offset-4 hover:text-[#1666d8]">
            See all case studies ↓
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Trusted band — client portrait cards                                 */
/* ------------------------------------------------------------------ */
export function V2Trusted() {
  return (
    <section aria-labelledby="v2-trusted" className="on-dark v2-navy-band py-20 md:py-24">
      <div className="container-x text-center">
        <p className="v2-eyebrow">Trusted by</p>
        <h2 id="v2-trusted" className="mt-4 text-[clamp(2rem,1.4rem+2vw,2.75rem)]">
          The businesses behind <em>my work.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-[38rem] text-white/80">
          Commercial cleaning, auto repair, transport, junk removal, hospitality, outsourcing and investment — in Canada,
          the US, Europe and Australia.
        </p>
      </div>
      <ul className="container-x mt-12 flex snap-x scroll-px-5 gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:scroll-px-8 xl:scroll-px-12">
        {currentWork.map((p) => {
          const m = shot(p, "mobile");
          if (!m) return null;
          return (
            <li key={p.slug} className="w-[13.5rem] flex-none snap-start">
              <Link href={`/work/${p.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-white/10">
                <Image src={m.src} alt={m.alt} fill sizes="216px" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#07203f] via-[#07203f]/85 to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="block font-medium text-white">{p.name}</span>
                  <span className="block text-xs text-white/75">{p.industry}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="container-x mt-6 text-center text-sm text-white/75">
        {websitesDone} live websites done · designed in Figma · built in WordPress, Webflow &amp; Astro
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3 simple steps                                                       */
/* ------------------------------------------------------------------ */
const steps = [
  { kind: "design" as const, title: "Discovery & plan", text: "A short call about your business, customers and goals — then a clear page plan and a personalised quote." },
  { kind: "build" as const, title: "Design & build", text: "Your site designed in Figma for desktop and mobile, then built in WordPress, Webflow or Astro." },
  { kind: "optimize" as const, title: "Launch & grow", text: "Speed, SEO and accessibility checks before launch, with support and improvements after." },
];

export function V2Steps() {
  return (
    <section id="process" aria-labelledby="v2-steps" className="bg-[#faf7f1] py-20 md:py-28">
      <div className="container-x">
        <h2 id="v2-steps" className="text-center text-[clamp(1.9rem,1.4rem+1.6vw,2.4rem)]">
          3 simple steps to <em>a better</em> website.
        </h2>
        <ol className="mx-auto mt-12 grid max-w-[64rem] gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="v2-card flex flex-col p-6 reveal">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#e4eef8] text-sm font-semibold text-[#1666d8]">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem]">{s.text}</p>
              <div className="mt-6 rounded-xl bg-[#e4eef8] p-4">
                <Sketch kind={s.kind} />
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center text-sm text-[#5a6270]">Clear communication. Thoughtful design. Reliable builds.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof strip — live sites · Upwork rating · top PageSpeed             */
/* ------------------------------------------------------------------ */
function ProofStrip() {
  const top = Math.max(...currentWork.map((w) => getPageSpeed(w.pagespeedKey)?.desktop?.performance ?? 0));
  return (
    <div className="mx-auto mt-8 grid w-full max-w-[44rem] grid-cols-2 items-center rounded-2xl border border-line bg-white py-3 sm:grid-cols-[auto_1fr_1fr] sm:divide-x sm:divide-line shadow-[0_1px_2px_rgb(10_42_74/0.05),0_12px_32px_-16px_rgb(10_42_74/0.18)]">
      <LaurelAward value={websitesDone} label="Live websites" size="sm" className="col-span-2 mx-4 mb-3 border-b border-line px-3 pb-3 sm:col-span-1 sm:mx-0 sm:mb-0 sm:border-b-0 sm:px-5 sm:pb-0" />
      <div className="flex items-center justify-center gap-2.5 px-3 sm:px-4">
        <UpworkIcon className="size-6 flex-none" />
        <p className="leading-tight">
          <span className="flex flex-wrap items-center gap-x-1.5 text-base font-semibold text-navy">
            5.0
            <span aria-label="5 out of 5 stars" className="text-xs tracking-[0.05em] text-[#e8a317]">★★★★★</span>
          </span>
          <span className="block text-[0.6875rem] text-muted">Upwork client reviews</span>
        </p>
      </div>
      <div className="flex items-center justify-center gap-2.5 border-l border-line px-3 sm:px-4">
        <GoogleIcon className="size-6 flex-none" />
        <p className="leading-tight">
          <span className="text-base font-semibold text-navy">
            {top}
            <span className="text-xs font-medium text-muted">/100</span>
          </span>
          <span className="block text-[0.6875rem] text-muted">Top desktop PageSpeed</span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proven results — case study cards with measured badges + reviews     */
/* ------------------------------------------------------------------ */
export function V2Results({ projects, testimonials }: { projects: Project[]; testimonials: Testimonial[] }) {
  return (
    <section id="work" aria-labelledby="v2-results" className="v2-sky-band py-20 md:py-28">
      <div className="container-x">
        <div className="text-center">
          <h2 id="v2-results" className="text-[clamp(2.2rem,1.5rem+2.2vw,3rem)]">
            Proven <em>results.</em>
          </h2>
          <p className="mt-3 text-[#0a3a66]/80">Real client websites, measured on the live site.</p>
        </div>
        <ProofStrip />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const d = shot(p, "desktop") ?? p.cover;
            const s = getPageSpeed(p.pagespeedKey)?.desktop;
            return (
              <li key={p.slug} className="v2-card p-3 reveal">
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#e4eef8]">
                    <Image src={d.src} alt={d.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className="absolute top-3 left-3 flex gap-1.5">
                      {s ? (
                        <>
                          <ShotBadge>{s.performance} perf</ShotBadge>
                          <ShotBadge>{s.seo} SEO</ShotBadge>
                        </>
                      ) : (
                        <ShotBadge>{p.kind}</ShotBadge>
                      )}
                    </span>
                  </div>
                  <div className="px-2 pt-4 pb-2">
                    <p className="text-[0.9375rem] leading-relaxed">“{p.summary}”</p>
                    <p className="mt-3 text-sm font-semibold text-[#0a3a66]">
                      — {p.name} <span className="font-normal text-[#5a6270]">· {p.platform}</span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-20 text-center text-2xl">
          What clients say <em>on Upwork.</em>
        </h3>
        <div className="mt-8">
          <ReviewGrid items={testimonials} />
        </div>
        <div className="mt-6">
          <UpworkBar />
        </div>
        <p className="mt-8 text-center text-sm text-[#0a3a66]/80">
          Scores are Lighthouse lab results for each live homepage. Live sites keep changing after launch.
        </p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* Services — "Three services. One goal."                                */
/* ------------------------------------------------------------------ */
const plans = [
  {
    tag: "Design",
    kicker: "Start with a plan",
    kind: "design" as const,
    title: "Custom Website Design",
    text: "Page structure, visual design and responsive layouts in Figma — review every page before anything is built.",
    points: ["UI/UX & responsive design", "Landing pages", "Website redesign"],
    href: "/website-design",
    cta: "Explore web design",
  },
  {
    tag: "Build",
    kicker: "Launch a site that works",
    kind: "build" as const,
    title: "WordPress Development",
    text: "Fast, secure WordPress and Elementor builds your team can update — plus Webflow and Astro when they fit better.",
    points: ["WordPress & Elementor", "Service & location pages", "Migration & maintenance"],
    href: "/wordpress-web-design",
    cta: "Explore WordPress",
  },
  {
    tag: "Grow",
    kicker: "Get more from your site",
    kind: "optimize" as const,
    title: "SEO & Optimization",
    text: "On-page SEO, speed and conversion fixes for websites that should be bringing in more calls, quotes and bookings.",
    points: ["On-page & technical SEO", "PageSpeed & Core Web Vitals", "CTA, form & UX fixes"],
    href: "/cro-website-optimization",
    cta: "Explore optimization",
  },
];

export function V2Services() {
  return (
    <section id="services" aria-labelledby="v2-services" className="bg-[#f5f1e8] py-20 md:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="v2-eyebrow">Choose your starting point</p>
          <h2 id="v2-services" className="mt-4 text-[clamp(2.2rem,1.5rem+2.2vw,3rem)]">
            Three services. <em>One goal.</em>
          </h2>
          <p className="mt-4">{intro.approach}</p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((pl) => (
            <li key={pl.title} className="v2-card flex flex-col overflow-hidden reveal">
              <div className="relative bg-[linear-gradient(160deg,#0b2340_0%,#1666d8_100%)] p-6">
                <div className="rounded-xl bg-white/95 p-3">
                  <Sketch kind={pl.kind} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-[#1666d8] uppercase">{pl.tag}</p>
                <p className="mt-1 text-sm">{pl.kicker}</p>
                <h3 className="mt-3 text-xl">{pl.title}</h3>
                <p className="mt-2 text-[0.9375rem]">{pl.text}</p>
                <ul className="mt-5 grid gap-2">
                  {pl.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 rounded-lg bg-[#faf7f1] px-3 py-2 text-sm text-[#0a3a66]">
                      <span aria-hidden="true" className="text-[#1666d8]">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm">
                  <strong className="font-semibold text-[#0a3a66]">Personalised quote</strong> · project-based or hourly
                </p>
                <Link href={pl.href} className="v2-btn-ghost mt-6">
                  {pl.cta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Inside the work — dark strip of full-page screenshots                */
/* ------------------------------------------------------------------ */
export function V2InsideWork() {
  return (
    <section aria-labelledby="v2-inside" className="on-dark v2-deep-band overflow-hidden py-20 md:py-24">
      <div className="container-x text-center">
        <p className="v2-eyebrow">Inside the work</p>
        <h2 id="v2-inside" className="mt-4 text-[clamp(2.2rem,1.5rem+2.2vw,3rem)]">
          See it from <em>the build.</em>
        </h2>
        <p className="mx-auto mt-4 max-w-[36rem] text-white/80">
          Full homepages, top to bottom — every section planned around what the business needs visitors to do.
        </p>
      </div>
      <ul className="container-x mt-12 flex snap-x scroll-px-5 gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:scroll-px-8 xl:scroll-px-12">
        {currentWork.map((p) => {
          const f = shot(p, "full");
          if (!f) return null;
          return (
            <li key={p.slug} className="w-[15rem] flex-none snap-start">
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-white/10">
                  <Image src={f.src} alt={f.alt} fill sizes="240px" className="object-cover object-top transition-[object-position] duration-[3s] ease-linear group-hover:object-bottom" />
                </div>
                <p className="mt-3 text-sm font-medium text-white">{p.name}</p>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center text-sm text-white/75">Hover a page to scroll it · tap to read the case study</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* A note from Marj (no photo)                                          */
/* ------------------------------------------------------------------ */
export function V2Note() {
  return (
    <section aria-labelledby="v2-note" className="bg-[#f5f1e8] py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="v2-eyebrow">A note from</p>
          <h2 id="v2-note" className="mt-4 text-[clamp(2.4rem,1.6rem+2.6vw,3.5rem)] !text-[#3d3935]">
            Your web <em>designer.</em>
          </h2>
          <div className="mt-6 grid max-w-[38rem] gap-5 text-[1.0625rem] leading-relaxed text-[#3d3935]">
            <p>{intro.approach}</p>
            <p>{intro.help}</p>
            <p>{intro.location}</p>
          </div>
          <p className="mt-8 text-4xl">
            <span className="sr-only">Signed, </span>
            <span className="script text-[#1666d8]">Marj</span>
          </p>
          <p className="mt-2 text-sm text-[#4b5563]">Web Designer &amp; WordPress Developer · Philippines</p>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_100%)] p-6 shadow-[0_30px_60px_-30px_rgb(11_35_64/0.45)] md:p-8">
            <p className="text-sm font-semibold text-[#0a3a66]">Tools I design and build with</p>
            <ul className="mt-5 grid grid-cols-4 gap-3">
              {toolNames.map((t) => (
                <li key={t} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl bg-white/90">
                  <ToolIcon name={t} className="size-6 text-[#0a3a66]" />
                  <span className="text-[0.625rem] font-medium text-[#5a6270]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Promise                                                              */
/* ------------------------------------------------------------------ */
export function V2Promise() {
  return (
    <section aria-labelledby="v2-promise" className="on-dark v2-deep-band py-20 md:py-28">
      <div className="container-x text-center">
        <svg viewBox="0 0 80 88" aria-hidden="true" className="mx-auto h-20 w-auto">
          <path d="M40 3 L74 17 V44 C74 64 59 78 40 85 C21 78 6 64 6 44 V17 Z" fill="none" stroke="#9ad3f5" strokeWidth="2.5" />
          <text x="40" y="44" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" fontFamily="inherit">
            QUOTE
          </text>
          <text x="40" y="58" textAnchor="middle" fill="#9ad3f5" fontSize="9" fontWeight="600" letterSpacing="1" fontFamily="inherit">
            FIRST
          </text>
        </svg>
        <p className="v2-eyebrow mt-6">My promise</p>
        <h2 id="v2-promise" className="mt-4 text-[clamp(2.2rem,1.4rem+2.6vw,3.25rem)]">
          Clear scope. <em>No surprises.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[38rem] text-lg text-white/90">
          You get a personalised quote before any work starts, revisions included in the agreed scope, and support after
          launch.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {["Personalised quote", "Revisions included", "Support after launch", "Remote, worldwide"].map((c) => (
            <li key={c} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0a3a66]">
              <span aria-hidden="true" className="text-[#1666d8]">✓</span>
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-white/80">
          Just send an email to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-white underline underline-offset-4">
            {site.email}
          </a>{" "}
          — I’ll take it from there.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ split with an image                                              */
/* ------------------------------------------------------------------ */
export function V2Faq({ items }: { items: Faq[] }) {
  const p = getProject("clean-space")!;
  const phone = shot(p, "mobile");
  return (
    <section id="faq" aria-labelledby="v2-faq" className="grid bg-[#faf7f1] lg:grid-cols-2">
      <div className="px-5 py-20 md:px-12 lg:px-16 xl:px-24">
        <p className="text-sm text-[#5a6270]">Questions</p>
        <h2 id="v2-faq" className="mt-2 text-2xl font-semibold">
          Frequently asked <em>questions.</em>
        </h2>
        <div className="mt-8 border-t border-line">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-6 py-4 text-[0.9375rem] font-medium text-[#0a3a66]">
                {f.q}
                <span aria-hidden="true" className="text-xl text-[#1666d8] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 text-[0.9375rem] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm">
          Still have questions?{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-[#0a3a66] underline underline-offset-4">
            Email me
          </a>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-[#0a3a66] underline underline-offset-4">
            start a project
          </Link>
          .
        </p>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      </div>
      <div className="relative flex min-h-[26rem] items-center justify-center overflow-hidden bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_60%,#8dbbe6_100%)] p-10">
        <Image src="/brand/mark-512.png" alt="" width={512} height={512} className="absolute top-6 right-6 size-12" />
        {phone && (
          <Link
            href={`/work/${p.slug}`}
            aria-label={`${p.name} case study`}
            className="relative w-[min(16rem,60%)] -rotate-3 overflow-hidden rounded-[2rem] border-[8px] border-[#0b2340] bg-[#0b2340] shadow-[0_50px_80px_-30px_rgb(11_35_64/0.6)] transition-transform duration-700 hover:rotate-0"
          >
            <span className="relative block aspect-[9/19] overflow-hidden rounded-[1.4rem]">
              <Image src={phone.src} alt={phone.alt} fill sizes="256px" className="object-cover object-top" />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
