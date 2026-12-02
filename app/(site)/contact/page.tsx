import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ContactForm } from "@/components/ContactForm";
import { intro } from "@/content/intro";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Hire a Web Designer – Start a Project",
  description:
    "Hire Marjon Doping, a Philippines-based web designer and WordPress developer. Tell me about your project and get a personalised quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-[#f5f1e8] py-14 md:py-20">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="v2-eyebrow">Start a project</p>
          <h1 className="mt-4 text-[clamp(2.2rem,1.5rem+2.2vw,3.25rem)] leading-[1.08]">
            {intro.closingLead} <em>{intro.closingTail}</em>
          </h1>
          <p className="mt-5 text-lg leading-relaxed">{intro.location}</p>
          <ul className="mt-8 grid gap-3">
            {["I’ll read your message and reply by email.", "We’ll have a short call about goals, scope and timeline.", "You’ll get a clear proposal and a personalised quote."].map(
              (s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="flex size-7 flex-none items-center justify-center rounded-full bg-[#e4eef8] text-sm font-semibold text-[#1666d8]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-[#0a3a66]">{s}</span>
                </li>
              ),
            )}
          </ul>
          <p className="mt-8">
            Or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-[#0a3a66] underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="v2-card p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
