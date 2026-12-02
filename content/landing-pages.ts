/**
 * Google Ads landing pages. Each one matches a search intent and follows:
 * Problem → Solution → Proof (work + testimonials) → Process → FAQ → CTA.
 */

export type LandingPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  problemHeading: string;
  problems: string[];
  solutionHeading: string;
  solutions: { title: string; text: string }[];
  projectSlugs: string[];
  testimonialNames: string[];
  faqQuestions: string[];
};

const commonFaqs = ["How much does a professionally designed website cost?", "How long does a project take?", "How do I start a project?"];

export const landingPages: LandingPage[] = [
  {
    slug: "web-designer-philippines",
    metaTitle: "Web Designer in the Philippines",
    metaDescription:
      "Looking for a web designer in the Philippines? Marjon Doping designs and builds custom WordPress websites for local and international businesses.",
    eyebrow: "Web Designer Philippines",
    headline: "A web designer in the Philippines for businesses worldwide.",
    intro:
      "I’m Marj (Marjon Doping), a Philippines-based web designer and WordPress developer. I design and build modern, high-performing websites for businesses in the Philippines and internationally — from the first sketch to launch day.",
    problemHeading: "Hiring a web designer can be hard",
    problems: [
      "Templates that look like everyone else’s website.",
      "Designers who can’t build, and developers who can’t design.",
      "Slow websites that don’t show up in Google.",
      "Slow replies and unclear quotes.",
    ],
    solutionHeading: "What you get working with me.",
    solutions: [
      { title: "Design and build in one place", text: "I design in Figma and build in WordPress, Webflow or Astro myself — one person from start to launch." },
      { title: "Fast and SEO-ready", text: "Clean builds and on-page SEO in every project. G&L Auto scores 99 for desktop performance and 100 for SEO." },
      { title: "Clear, quick communication", text: "Regular updates by email and video calls, shared Figma designs and a personalised quote before work starts." },
      { title: "Proven with real clients", text: "Live websites for businesses in Canada, the US, Europe and Australia, and 5.0-star Upwork client reviews." },
    ],
    projectSlugs: ["gl-auto", "impact-cleaning", "clean-space"],
    testimonialNames: [],
    faqQuestions: ["Where are you based?", "Do I need to be in the same country to work with you?", ...commonFaqs],
  },
  {
    slug: "website-design",
    metaTitle: "Website Design Services for Businesses",
    metaDescription:
      "Website design services from a Philippines-based web designer: clear UX, responsive layouts and modern UI, built in WordPress or Webflow.",
    eyebrow: "Website Design",
    headline: "A better website starts with better design.",
    intro:
      "I design modern, responsive websites that make it easy for people to understand your business, trust your brand and get in touch.",
    problemHeading: "Sound familiar?",
    problems: [
      "Your website looks dated next to competitors.",
      "Visitors land on the site but don't enquire.",
      "It's hard to use on a phone.",
      "Your offer isn't clear in the first few seconds.",
    ],
    solutionHeading: "Design that does a job.",
    solutions: [
      { title: "Clear structure", text: "Pages planned around what visitors need to know and do — before any visual design starts." },
      { title: "Modern UI in Figma", text: "A clean, consistent design you can review and comment on before anything is built." },
      { title: "Responsive by default", text: "Layouts designed for mobile, tablet and desktop — not shrunk afterwards." },
      { title: "Built to convert", text: "Calls to action, proof and contact options placed where visitors are ready to act." },
    ],
    projectSlugs: ["new-media-services", "chekkee", "ref-ottawa-millwork"],
    testimonialNames: ["Ryan J.", "Adelynne Malubay"],
    faqQuestions: ["What platforms do you work with?", ...commonFaqs],
  },
  {
    slug: "wordpress-web-design",
    metaTitle: "WordPress Developer Philippines",
    metaDescription:
      "Hire a WordPress developer in the Philippines. Custom WordPress and Elementor websites that are fast, responsive and easy to update.",
    eyebrow: "WordPress Web Design",
    headline: "WordPress websites built around your business.",
    intro:
      "Custom WordPress and Elementor websites that look professional, load fast and are easy for your team to update.",
    problemHeading: "Common WordPress headaches",
    problems: [
      "A theme that looks like everyone else's.",
      "A slow site weighed down by plugins.",
      "Afraid to edit pages in case something breaks.",
      "Layouts that fall apart on mobile.",
    ],
    solutionHeading: "WordPress, done properly.",
    solutions: [
      { title: "Custom design", text: "Designed in Figma for your business first, then built in WordPress — not forced into a template." },
      { title: "Easy to edit", text: "Elementor or custom layouts set up so your team can update content with confidence." },
      { title: "Performance", text: "Optimised images, fewer plugins and clean layouts for faster loading." },
      { title: "Migration & maintenance", text: "Moving from another platform or need ongoing updates? That's covered too." },
    ],
    projectSlugs: ["dm-tilt-n-load", "new-media-services", "ref-ottawa-millwork"],
    testimonialNames: ["Angeline Seveses", "Ryan J."],
    faqQuestions: ["Do you provide ongoing support?", ...commonFaqs],
  },
  {
    slug: "webflow-web-design",
    metaTitle: "Webflow Web Design Services",
    metaDescription:
      "Webflow web design from a Philippines-based designer: clean responsive layouts, an easy CMS and subtle interactions for growing businesses.",
    eyebrow: "Webflow Web Design",
    headline: "Modern Webflow websites without the unnecessary complexity.",
    intro:
      "Clean, responsive Webflow websites with a CMS your team can actually use — designed in Figma and built with care.",
    problemHeading: "Why teams move to Webflow",
    problems: [
      "Every small change needs a developer.",
      "Plugins and updates keep breaking things.",
      "The site doesn't match the quality of your brand.",
      "Marketing needs landing pages, fast.",
    ],
    solutionHeading: "A Webflow site that's simple to run.",
    solutions: [
      { title: "Figma to Webflow", text: "A considered design system translated into clean, responsive Webflow layouts." },
      { title: "CMS set up for you", text: "Collections for blog posts, case studies or team members — structured for easy editing." },
      { title: "Subtle interactions", text: "Motion that supports the content, never slows it down." },
      { title: "Landing pages", text: "Reusable sections so new campaign pages can launch quickly." },
    ],
    projectSlugs: ["genesys", "rebank", "loyaltytxt"],
    testimonialNames: ["Adelynne Malubay", "Angeline Seveses"],
    faqQuestions: ["What platforms do you work with?", ...commonFaqs],
  },
  {
    slug: "website-redesign",
    metaTitle: "Website Redesign Services",
    metaDescription:
      "Website redesign services: clearer messaging, better UX, stronger calls to action and a better mobile experience — by Marj Creative.",
    eyebrow: "Website Redesign",
    headline: "Your website may not need more features. It may just need to work better.",
    intro:
      "A redesign focused on what matters: clearer messaging, simpler navigation, stronger calls to action and a better mobile experience.",
    problemHeading: "Signs it's time for a redesign",
    problems: [
      "Visitors leave without understanding what you do.",
      "The site doesn't reflect the quality of your work anymore.",
      "Navigation has grown into a maze.",
      "Your best calls to action are buried.",
    ],
    solutionHeading: "What a redesign should change.",
    solutions: [
      { title: "Keep what works", text: "Existing content, pages and SEO value are reviewed and kept where they're useful." },
      { title: "Clarify the message", text: "Headlines and page structure that explain your offer in seconds." },
      { title: "Simplify the journey", text: "Fewer, clearer paths to the action you want visitors to take." },
      { title: "Modernise the design", text: "A cleaner, more confident visual design that builds trust." },
    ],
    projectSlugs: ["new-media-services", "loyaltytxt", "dm-tilt-n-load"],
    testimonialNames: ["Ryan J.", "Angeline Seveses"],
    faqQuestions: ["Can I see previous work?", ...commonFaqs],
  },
  {
    slug: "cro-website-optimization",
    metaTitle: "Website Optimization & CRO Services",
    metaDescription:
      "Find what's stopping your website from converting: UX and CRO review, page speed, clearer CTAs, better forms and on-page SEO fixes.",
    eyebrow: "CRO & Website Optimization",
    headline: "Find what’s stopping your website from converting.",
    intro:
      "A focused review of your website's UX, messaging, calls to action, forms and mobile experience — followed by clear, practical fixes.",
    problemHeading: "Traffic, but no enquiries?",
    problems: [
      "Ads bring visitors, but few of them get in touch.",
      "Forms get started but not submitted.",
      "Mobile visitors drop off quickly.",
      "It's unclear which page or step is the problem.",
    ],
    solutionHeading: "What gets reviewed.",
    solutions: [
      { title: "Messaging & hierarchy", text: "Is the offer clear in five seconds? Is the most important thing the most visible?" },
      { title: "CTAs & forms", text: "Placement, wording and friction — every step between interest and enquiry." },
      { title: "Mobile experience", text: "Tap targets, speed, layout and contact options on real phone sizes." },
      { title: "Landing page fit", text: "Does the page match what people searched for or clicked on?" },
    ],
    projectSlugs: ["dm-tilt-n-load", "ref-ottawa-millwork", "chekkee"],
    testimonialNames: ["Ryan J.", "Adelynne Malubay"],
    faqQuestions: ["Do you offer revisions?", ...commonFaqs],
  },
];

export const getLandingPage = (slug: string) => landingPages.find((p) => p.slug === slug);
