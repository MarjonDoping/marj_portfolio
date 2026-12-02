import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CTA } from "@/components/CTA";
import { MobileCTA } from "@/components/MobileCTA";
import { V2Faq, V2Hero, V2InsideWork, V2Note, V2Promise, V2Results, V2Services, V2Steps, V2Trusted } from "@/components/v2/Sections";
import { faqs } from "@/content/faqs";
import { currentWork } from "@/content/projects";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = pageMeta({
  title: "Web Designer Philippines | Marjon Doping – Marj Creative",
  absoluteTitle: true,
  description:
    "Marjon Doping is a web designer and WordPress developer in the Philippines, building custom, fast, SEO-ready websites for businesses worldwide.",
  path: "/",
});

/** Homepage — hero, client proof, process, results, services, work, note, promise, FAQ, CTA. */
export default function Home() {
  const proven = currentWork.filter((p) => p.pagespeedKey).slice(0, 6);
  return (
    <>
      <V2Hero />
      <V2Trusted />
      <V2Steps />
      <V2Results projects={proven} testimonials={testimonials.slice(0, 3)} />
      <V2Services />
      <V2InsideWork />
      <V2Note />
      <V2Promise />
      <V2Faq items={faqs.slice(0, 9)} />
      <CTA />
      <MobileCTA />
    </>
  );
}
