import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CTA, InlineCTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { ProcessSteps, Reasons } from "@/components/ProcessStep";
import { WhoIHelp } from "@/components/WhoIHelp";
import { SecondaryServices, ServiceCard } from "@/components/ServiceCard";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Section, SectionIntro } from "@/components/ui";
import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import { intro } from "@/content/intro";
import { cta } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Web Design & WordPress Services",
  description:
    "Custom web design, WordPress development, Webflow builds and SEO from a Philippines-based web designer. Clear process and a personalised quote.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Custom Web Design &amp; WordPress Services <em>for businesses.</em>
          </>
        }
        intro={
          <>
            <p>{intro.approach}</p>
            <p className="mt-4">{intro.help}</p>
          </>
        }
      >
        <ButtonLink href={cta.primary.href} arrow>
          {cta.primary.label}
        </ButtonLink>
        <ButtonLink href={cta.review.href} variant="secondary">
          {cta.review.label}
        </ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="services-list" className="!pt-8 md:!pt-12">
        <h2 id="services-list" className="sr-only">
          Services
        </h2>
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} detailed />
        ))}
        <SecondaryServices />
      </Section>

      <Section labelledBy="who-title">
        <SectionIntro
          id="who-title"
          label="Who I help"
          title="Websites for businesses"
          titleMuted="that need their website to work."
          intro="I’ve built websites for these kinds of businesses — click any of them to see the project."
        />
        <div className="mt-14">
          <WhoIHelp />
        </div>
      </Section>

      <Section tone="white" labelledBy="why-title">
        <SectionIntro id="why-title" label="Why work with me" title="Why businesses" titleMuted="choose to work with me." />
        <div className="mt-14">
          <Reasons />
        </div>
      </Section>

      <Section labelledBy="process-title">
        <SectionIntro id="process-title" label="Process" title="Simple process." titleMuted="Clear communication." />
        <div className="mt-14 md:mt-20">
          <ProcessSteps />
        </div>
        <div className="mt-20">
          <InlineCTA text="Ready to talk about your project?" action="primary" />
        </div>
      </Section>

      <Section tone="white" labelledBy="faq-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <h2 id="faq-title" className="text-h2 md:col-span-4">
            Frequently asked <em>questions.</em>
          </h2>
          <div className="md:col-span-8">
            <FAQ items={faqs} />
          </div>
        </div>
      </Section>

      <CTA />
    </>
  );
}
