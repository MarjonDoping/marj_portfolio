import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How the Marj Creative website handles the personal information you send through its contact and resource forms.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="October 8, 2026">
      <p>
        This website is the portfolio of {site.fullName}. This page explains what information is collected through it
        and how it is used.
      </p>
      <h2>What is collected</h2>
      <ul>
        <li>
          <strong>Contact form:</strong> the details you enter (name, email, company, website, service, budget, timeline
          and message).
        </li>
        <li>
          <strong>Resource updates:</strong> your email address, if you ask to be notified about new resources.
        </li>
      </ul>
      <h2>How it is used</h2>
      <p>
        Your information is only used to reply to your enquiry, discuss a potential project, or send the updates you
        asked for. It is never sold or shared for marketing.
      </p>
      <h2>Services used</h2>
      <p>
        Form submissions are processed by Formspree. The website is hosted on Vercel, which may log basic technical
        information (such as IP address and browser type) to keep the site secure and running.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask for your information to be updated or deleted at any time by emailing{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
