export type Service = {
  number: string;
  slug: string;
  title: string;
  description: string;
  includes: string[];
  /** Matching Google Ads landing page */
  landing: string;
};

export const services: Service[] = [
  {
    number: "01",
    slug: "website-design",
    title: "Custom Website Design",
    description:
      "Your website should look like your business, not a template. I plan the structure around what your customers need to see, then design every page in Figma — desktop and mobile — so you can review the real thing before anything is built.",
    includes: ["UI/UX design", "Figma", "Responsive design", "Landing pages", "Website redesign", "Design systems"],
    landing: "/website-design",
  },
  {
    number: "02",
    slug: "wordpress",
    title: "WordPress Development",
    description:
      "Most of my client sites run on WordPress and Elementor. I build them to be fast, secure and easy for your team to update — with service and location pages that help you show up in local search.",
    includes: ["WordPress", "Elementor", "Custom layouts", "Service & location pages", "Website migration", "Performance optimization", "Maintenance"],
    landing: "/wordpress-web-design",
  },
  {
    number: "03",
    slug: "webflow",
    title: "Webflow & Modern Builds",
    description:
      "Need something lighter or more design-led? I build in Webflow and, for maximum speed, static frameworks like Astro — the approach behind G&L Auto’s 99 desktop performance score.",
    includes: ["Webflow", "Astro", "CMS setup", "Responsive development", "Interactions", "Landing pages"],
    landing: "/webflow-web-design",
  },
  {
    number: "04",
    slug: "website-optimization",
    title: "SEO & Website Optimization",
    description:
      "Already have a website that isn’t bringing in enquiries? I review your messaging, layout, calls to action, forms, speed and on-page SEO, then fix what’s holding it back.",
    includes: ["On-page & technical SEO", "Page speed", "UX review", "CRO", "CTA placement", "Forms", "Mobile experience", "Content hierarchy"],
    landing: "/cro-website-optimization",
  },
];

export const secondaryServices = ["Graphic Design", "Email Design (Mailchimp)", "Social Media Graphics", "Marketing Design", "Project Coordination"];

/** "Why businesses choose me" — every point is backed by real work in this portfolio. */
export const reasons = [
  {
    title: "Experience across industries",
    text: "I’ve designed and built websites for commercial cleaning, auto repair, transport and towing, junk removal, food and hospitality, outsourcing and investment — for businesses in Canada, the US, the Netherlands and Australia.",
    proof: { label: "See the work", href: "/work" },
  },
  {
    title: "Design and development in one place",
    text: "I design in Figma and build in WordPress, Webflow or Astro myself, so nothing gets lost between the mockup and the live site — and you have one person to talk to from start to launch.",
    proof: { label: "How I work", href: "#process" },
  },
  {
    title: "Built to bring in enquiries",
    text: "Every layout decision has a job: quote forms in the hero, click-to-call on mobile, reviews beside the call to action, clear paths for different visitors. Beautiful is the starting point, not the goal.",
    proof: { label: "Clean Space case study", href: "/work/clean-space" },
  },
  {
    title: "Fast, accessible and SEO-ready",
    text: "Clean builds, optimised images and proper on-page SEO are part of every project — not an add-on. G&L Auto scores 99 for desktop performance and 100 for accessibility, best practices and SEO.",
    proof: { label: "G&L Auto case study", href: "/work/gl-auto" },
  },
];

/** Who I help — each audience links to the most relevant real project. */
export const audiences = [
  { who: "Commercial cleaning companies", need: "that need more quote requests from facility and property managers.", href: "/work/impact-cleaning", project: "Impact · Clean Space" },
  { who: "Auto repair, towing and transport businesses", need: "that live on phone calls and local search.", href: "/work/gl-auto", project: "G&L Auto · D&M · Canadian Towing" },
  { who: "Junk removal and home service providers", need: "who want to win quotes and rank in their service areas.", href: "/work/1-day-junk", project: "1 Day Junk" },
  { who: "Restaurants, food halls and hospitality venues", need: "that want menus, events and visit info people can actually find.", href: "/work/burlington-food-hall", project: "Burlington Food Hall" },
  { who: "Outsourcing and B2B service companies", need: "with complex offers that need explaining clearly.", href: "/work/new-media-services", project: "New Media Services" },
  { who: "Startups, platforms and investor networks", need: "that need a premium site for more than one audience.", href: "/work/dutch-dragons", project: "Dutch Dragons · DHCB" },
  { who: "Agencies and marketing teams", need: "that need a reliable designer and WordPress developer to support client work.", href: "/about", project: "Agency collaborations" },
  { who: "Small business owners", need: "with an outdated website that no longer reflects the quality of their work.", href: "/website-redesign", project: "Website redesign" },
];

export const process = [
  { number: "01", title: "Discovery", text: "A short call about your business, customers and goals — what does the website need to do?" },
  { number: "02", title: "Plan & design", text: "Page structure, content and a full design in Figma for desktop and mobile, ready for your feedback." },
  { number: "03", title: "Build", text: "Development in WordPress, Webflow or Astro — fast, responsive and SEO-ready." },
  { number: "04", title: "Test & refine", text: "Testing across devices and browsers, speed and accessibility checks, final revisions." },
  { number: "05", title: "Launch & support", text: "Go live, hand over, and support with updates and improvements after launch." },
];
