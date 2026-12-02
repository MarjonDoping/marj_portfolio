import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: "Terms for using the Marj Creative website, including portfolio content, resources and how project details are agreed.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="October 8, 2026">
      <p>By using this website you agree to these terms.</p>
      <h2>Portfolio content</h2>
      <p>
        Projects shown here are presented to illustrate {site.fullName}’s work. Client names, logos, websites and
        trademarks belong to their respective owners. Design concepts are marked as such and are not client projects.
      </p>
      <h2>Use of content</h2>
      <p>
        Text, designs and images on this website may not be copied or reused without permission. Resources and
        templates are licensed under the terms provided with each product.
      </p>
      <h2>No guarantees</h2>
      <p>
        Information on this website is provided as-is. Project scope, pricing and timelines are agreed separately for
        each engagement.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
