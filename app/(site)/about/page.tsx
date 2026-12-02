import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { bio, ToolsGrid } from "@/components/AboutIntro";
import { PageHero } from "@/components/PageHero";
import { CTA } from "@/components/CTA";
import { ReviewGrid, UpworkBar } from "@/components/Reviews";
import { ExternalLink, Section, SectionIntro } from "@/components/ui";
import { intro } from "@/content/intro";
import { site, skills, tools, yearsExperience } from "@/content/site";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = pageMeta({
  title: "About Marjon Doping – Web Designer",
  description:
    "Meet Marjon (Marj) Doping, a web designer and WordPress developer based in the Philippines, building modern websites for clients worldwide.",
  path: "/about",
});

/** [ADD EXPERIENCE] Replace with real roles, companies and dates. */
const experience = [
  { period: "[ADD YEARS]", role: "[ADD ROLE]", org: "[ADD COMPANY / FREELANCE]" },
  { period: "[ADD YEARS]", role: "[ADD ROLE]", org: "[ADD COMPANY / FREELANCE]" },
];

const philosophy = [
  {
    title: "Clarity first",
    text: "If a visitor can’t tell what you do in a few seconds, nothing else on the page matters.",
  },
  {
    title: "Balance aesthetics and usability",
    text: "Designs should reflect the client’s needs and resonate with their audience — beautiful and easy to use.",
  },
  {
    title: "Every project is different",
    text: "Understanding each client’s goals comes before choosing layouts, colours or platforms.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Introduction — no photo; the copy and the work do the talking */}
      <PageHero
        eyebrow="About Marj"
        title={
          <>
            Web designer &amp; WordPress developer <em>based in the Philippines.</em>
          </>
        }
        intro={intro.headline}
      />

      <Section labelledBy="bio-title">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label">Hello</p>
            <h2 id="bio-title" className="text-h2 mt-3">
              Hi, I’m <em>Marj.</em>
            </h2>
            <p className="mt-6 text-4xl">
              <span className="sr-only">Signed, </span>
              <span className="script text-blue">Marj</span>
            </p>
          </div>
          <div className="text-lead grid max-w-[42rem] gap-5 md:col-span-8">
            {bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-semibold text-navy">{intro.closing}</p>
            <div className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
              <ExternalLink href={site.cvUrl}>Download CV</ExternalLink>
              <ExternalLink href="https://www.behance.net/marjondoping">Behance</ExternalLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Tools */}
      <Section tone="white" labelledBy="tools-title">
        <SectionIntro id="tools-title" label="Toolkit" title="Tools I design" titleMuted="and build with." />
        <div className="mt-12">
          <ToolsGrid />
        </div>
      </Section>

      {/* Experience */}
      {experience.some((e) => !e.role.startsWith("[")) && (
      <Section tone="white" labelledBy="experience-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label">Experience</p>
            <h2 id="experience-title" className="text-h2 mt-6">
              {yearsExperience} years of building websites.
            </h2>
          </div>
          <ol className="border-t border-line md:col-span-8">
            {experience.map((e, i) => (
              <li key={i} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[10rem_1fr]">
                <span className="placeholder self-start">{e.period}</span>
                <span>
                  <span className="placeholder">{e.role}</span> <span className="placeholder">{e.org}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      )}

      {/* Skills & tools */}
      <Section labelledBy="skills-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="label">Skills & tools</p>
            <h2 id="skills-title" className="text-h2 mt-6">
              Design and development, under one roof.
            </h2>
          </div>
          <div className="grid gap-12 sm:grid-cols-2 md:col-span-8">
            <div>
              <h3 className="label-plain">Skills</h3>
              <ul className="mt-4 border-t border-line">
                {skills.map((s) => (
                  <li key={s} className="border-b border-line py-3">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label-plain">Tools</h3>
              <ul className="mt-4 border-t border-line">
                {tools.map((t) => (
                  <li key={t} className="border-b border-line py-3">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Philosophy */}
      <Section tone="white" labelledBy="philosophy-title">
        <SectionIntro id="philosophy-title" label="How I work" title="Good design is" titleMuted="clear, useful and honest." />
        <ul className="mt-14 grid gap-x-8 md:mt-20 md:grid-cols-3">
          {philosophy.map((p) => (
            <li key={p.title} className="border-t border-ink pt-6 pb-10 reveal">
              <h3 className="text-h4">{p.title}</h3>
              <p className="mt-3 text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" labelledBy="testimonials-title">
        <SectionIntro id="testimonials-title" label="Testimonials" title="What clients" titleMuted="and collaborators say." />
        <div className="mt-14 md:mt-20">
          <ReviewGrid items={testimonials} />
          <div className="mt-6">
            <UpworkBar />
          </div>
        </div>
      </Section>

      <CTA />
    </>
  );
}
