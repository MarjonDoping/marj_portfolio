export type Faq = { q: string; a: string };

/**
 * Answers combine the design spec with the answers from the previous portfolio.
 */
export const faqs: Faq[] = [
  {
    q: "What services do you offer?",
    a: "Web design, UI/UX, WordPress, Webflow, landing pages, website redesign and website optimization. I also help with graphic design, SEO and email design (Mailchimp) when a project needs it.",
  },
  {
    q: "What platforms do you work with?",
    a: "Mostly WordPress with Elementor, plus Webflow and Astro when a lighter, faster build makes sense. All design work is done in Figma first, so you see your website before it’s built.",
  },
  {
    q: "How do I start a project?",
    a: "Send your project details through the contact form or email me. We'll schedule a short call to discuss your goals and requirements, and I'll recommend the best approach.",
  },
  {
    q: "How much does a professionally designed website cost?",
    a: "Pricing depends on scope, complexity, number of pages and requirements. I work with both project-based fees and hourly rates — share your project details and I'll send a personalised quote.",
  },
  {
    q: "Where are you based?",
    a: "I’m based in the Philippines and work remotely with clients in the Philippines and internationally — including businesses in Canada, the US, Europe and Australia.",
  },
  {
    q: "Do I need to be in the same country to work with you?",
    a: "No. I work remotely with businesses in Canada, the US, Europe and Australia. We keep things simple with video calls, shared Figma designs and clear email updates.",
  },
  {
    q: "Do you help with SEO?",
    a: "Yes. Every site I build includes on-page and technical SEO basics — page titles, descriptions, headings, fast loading, mobile-friendly layouts and service or location pages where they help. Most of my recent client sites score 100 for SEO on desktop in Lighthouse.",
  },
  {
    q: "Can you help with hosting and domains?",
    a: "Yes. I can recommend hosting that suits your site and help set up or move your domain and website — or work with the hosting you already have.",
  },
  {
    q: "How long does a project take?",
    a: "The timeline depends on the project scope. We'll agree on realistic milestones before starting so you always know what's happening next.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. Revisions are included depending on the agreed project scope. Additional revisions beyond the initial scope can be arranged.",
  },
  {
    q: "Do you provide ongoing support?",
    a: "Yes. Website updates, maintenance, troubleshooting and improvements can be arranged after launch.",
  },
  {
    q: "Can I see previous work?",
    a: "Yes. Browse the selected work and individual case studies, or see more design concepts on Behance.",
  },
];

/** Subsets for landing pages, by question text. */
export const pickFaqs = (questions: string[]) => faqs.filter((f) => questions.includes(f.q));
