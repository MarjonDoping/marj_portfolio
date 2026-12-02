/**
 * Portfolio projects.
 *
 * Current live work is in ./live-projects.ts. This file holds the shared
 * types plus earlier work from the previous portfolio. Platforms for
 * live sites were checked against each site's markup (wp-content /
 * Elementor) where the site was reachable.
 *
 * Case-study narratives describe design decisions visible in the work.
 * They are drafts — review them and add the real brief, constraints and
 * results. Results stay as placeholders until there's real data.
 */

import { liveProjects as currentWork } from "./live-projects";

export type Category = "Web Design" | "WordPress" | "Webflow" | "UI/UX" | "Landing Pages";

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudy = {
  overview: string;
  challenge: string;
  strategy: string[];
  structure: string;
  visual: string;
  development?: string;
  results: { value: string; label: string }[];
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  industry: string;
  platform: string;
  services: string[];
  categories: Category[];
  kind: "Live website" | "In development" | "Design concept";
  liveUrl?: string;
  behanceUrl?: string;
  featured?: boolean;
  cover: Shot;
  gallery?: Shot[];
  caseStudy?: CaseStudy;
  /** Key into content/pagespeed.json for measured Lighthouse scores. */
  pagespeedKey?: string;
};

const pendingResults = [
  { value: "[ADD RESULT]", label: "e.g. enquiries, leads or conversion change" },
  { value: "[ADD RESULT]", label: "e.g. page speed or Core Web Vitals" },
  { value: "[ADD CLIENT RESULT]", label: "e.g. client feedback or business outcome" },
];

/** Earlier live websites and design concepts, listed after current work. */
const earlierWork: Project[] = [
  {
    slug: "chekkee",
    name: "CHEKKEE",
    summary: "Making human + AI content moderation feel approachable.",
    description:
      "Website design and WordPress build for a content moderation provider serving online platforms, communities and marketplaces.",
    industry: "Trust & safety / Content moderation",
    platform: "WordPress",
    services: ["Web Design", "UI/UX", "WordPress Development"],
    categories: ["Web Design", "WordPress", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://chekkee.com/",
    cover: {
      src: "/images/work/chekkee.webp",
      alt: "CHEKKEE homepage: “Taking human-powered and AI content moderation services to the next level”, with an illustration of a moderator and service tags.",
      width: 1440,
      height: 962,
    },
    caseStudy: {
      overview:
        "CHEKKEE provides real-time human and AI-powered content moderation for online platforms. The audience ranges from startup founders to trust & safety leads.",
      challenge:
        "Content moderation is a serious, sometimes uncomfortable topic. The site needed to feel credible and friendly at the same time, and explain several moderation types without overwhelming visitors.",
      strategy: [
        "Use a warm orange accent and a human illustration to soften a technical subject.",
        "Surface the service types (image, video, text & chat, profile moderation) as tags in the hero.",
        "Keep a single primary action — Book a Meeting — consistent across the page.",
      ],
      structure:
        "Hero with positioning and service tags → services → industries → why CHEKKEE → free trial and meeting CTAs. Navigation includes industries and a free trial entry point.",
      visual:
        "A large two-tone headline, generous whitespace and soft rounded UI tags that echo the product experience.",
      development: "Built in WordPress so the marketing team can publish blog content and new service pages.",
      results: pendingResults,
    },
  },
  {
    slug: "ref-ottawa-millwork",
    name: "REF Ottawa Millwork",
    summary: "Craftsmanship first — with a quote form right in the hero.",
    description:
      "Website design and WordPress (Elementor) development for a custom millwork and furniture design company in Ottawa.",
    industry: "Custom millwork & furniture",
    platform: "WordPress · Elementor",
    services: ["Web Design", "WordPress Development", "CRO"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://ottawamillwork.ca/",
    cover: {
      src: "/images/work/ref-millwork.webp",
      alt: "REF Ottawa Millwork homepage with a workshop photo, three selling points and a project enquiry form in the hero.",
      width: 1440,
      height: 1039,
    },
    caseStudy: {
      overview:
        "REF builds custom millwork and furniture in Ottawa. The website needed to show the craftsmanship and make it easy for homeowners to start a project.",
      challenge:
        "High-ticket custom work relies on trust and imagery, but the people ready to buy shouldn't have to hunt for a contact form.",
      strategy: [
        "Place a short project enquiry form directly in the hero, next to the promise.",
        "Support the headline with three clear benefits: tailored solutions, craftsmanship, home value.",
        "Let workshop photography do the selling in the background.",
      ],
      structure:
        "Header with phone CTA → hero with benefits and enquiry form → about → how it works → services → contact.",
      visual:
        "Dark, warm photography with crisp white type and a restrained palette that lets the wood and craftsmanship stand out.",
      development: "Built with WordPress and Elementor for easy content and gallery updates.",
      results: pendingResults,
    },
  },
  {
    slug: "genesys",
    name: "Genesys",
    summary: "AI agents, presented with a calm, product-led landing page.",
    description: "Landing page design and WordPress build for an AI agent platform.",
    industry: "AI / SaaS",
    platform: "WordPress",
    services: ["Web Design", "UI/UX", "WordPress Development"],
    categories: ["Web Design", "WordPress", "UI/UX", "Landing Pages"],
    kind: "Live website",
    liveUrl: "https://genesys.popai.agency/",
    cover: {
      src: "/images/work/genesys.webp",
      alt: "Genesys landing page on a dark background: “AI Characters Come to Life” with a create-a-character interface.",
      width: 1920,
      height: 1212,
    },
  },
  {
    slug: "new-media-ai",
    name: "New Media AI",
    summary: "A bold, dark landing page for an AI tools suite.",
    description: "Website design and WordPress build for a suite of AI-powered business tools.",
    industry: "AI / SaaS",
    platform: "WordPress",
    services: ["Web Design", "WordPress Development"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://newmediaai.com/",
    cover: {
      src: "/images/work/new-media-ai.webp",
      alt: "New Media AI homepage: “Boost Earnings with AI” over a purple gradient with a product preview.",
      width: 1920,
      height: 2131,
    },
  },
  {
    slug: "live-chat-fairies",
    name: "Live Chat Fairies",
    summary: "A friendly, conversion-focused site for chat operator services.",
    description: "Website design and WordPress development for a live chat operator service provider.",
    industry: "Customer support outsourcing",
    platform: "WordPress",
    services: ["Web Design", "WordPress Development"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://livechatfairies.com/",
    cover: {
      src: "/images/work/live-chat-fairies.webp",
      alt: "Live Chat Fairies homepage: “Profession Chat Operators” with a Book a meeting button.",
      width: 1440,
      height: 919,
    },
  },
  {
    slug: "supporttxt",
    name: "SupportTXT",
    summary: "Community engagement platform with a warm, people-first hero.",
    description: "Website design and WordPress development for a community engagement and messaging platform.",
    industry: "Messaging / Community",
    platform: "WordPress",
    services: ["Web Design", "WordPress Development"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://supporttxt.com/",
    cover: {
      src: "/images/work/supporttxt.webp",
      alt: "SupportTXT homepage: “Empower your community with their own engagement platform” beside a smiling volunteer.",
      width: 1440,
      height: 919,
    },
  },
  {
    slug: "ballertube",
    name: "BallerTube",
    summary: "Sports video and livestream platform — desktop and mobile UI.",
    description: "UI/UX design for a sports and action video platform with livestreams, highlights and channels.",
    industry: "Sports media",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Live website",
    liveUrl: "https://www.ballertube.com/",
    cover: {
      src: "/images/work/ballertube.webp",
      alt: "BallerTube desktop and mobile interface showing breaking news, highlights and video grids.",
      width: 1440,
      height: 1080,
    },
  },
  {
    slug: "trace-design",
    name: "Trace Design",
    summary: "Custom sportswear store for paddling, surfing, MMA and BJJ.",
    description: "Website design and WordPress (Elementor) build for a custom sports apparel brand.",
    industry: "Sports apparel / E-commerce",
    platform: "WordPress · Elementor",
    services: ["Web Design", "WordPress Development"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://trace-design.com/",
    cover: {
      src: "/images/work/trace-design.webp",
      alt: "Trace Design homepage: “Trace for Every Adventure” with the Trace logo.",
      width: 1920,
      height: 1815,
    },
  },

  /* ---------------- Design concepts (Figma / Behance) ---------------- */
  {
    slug: "rebank",
    name: "Rebank",
    summary: "A personal banking landing page with a product-first story.",
    description: "Landing page and app UI concept for a personal banking product, designed in Figma.",
    industry: "Fintech",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/196307891/Bank-Landing-Page",
    cover: {
      src: "/images/work/rebank.webp",
      alt: "Rebank landing page: “Welcome to Personalized Banking” with two phone mockups on a dark background with lime accents.",
      width: 2000,
      height: 1464,
    },
    gallery: [
      {
        src: "/images/work/banking-2.webp",
        alt: "Rebank feature sections: physical debit card stats and companion app highlights.",
        width: 1938,
        height: 2704,
        caption: "Feature sections: card, stats and companion app.",
      },
      {
        src: "/images/work/bank-dark.webp",
        alt: "Full-length Rebank landing page in dark mode.",
        width: 1440,
        height: 6592,
        caption: "Full landing page, dark mode.",
      },
    ],
  },
  {
    slug: "loyaltytxt",
    name: "LoyaltyTXT",
    summary: "Landing page redesign for a broadcast messaging app.",
    description: "Landing page redesign concept for LoyaltyTXT, a broadcasting application for businesses.",
    industry: "Messaging / SaaS",
    platform: "Figma",
    services: ["UI/UX", "Website Redesign", "Landing Page"],
    categories: ["UI/UX", "Landing Pages", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/200921415/Loyalty-TXT-Landing-Page-Redesign",
    cover: {
      src: "/images/work/loyaltytxt.webp",
      alt: "LoyaltyTXT landing page: “Empower your LoyaltyTXT’s broadcasting capabilities” on a warm orange background.",
      width: 1440,
      height: 990,
    },
  },
  {
    slug: "smart-ai",
    name: "Smart AI",
    summary: "Conversational AI landing page in light and dark themes.",
    description: "Landing page concept for a conversational AI business solution, designed in light and dark variants.",
    industry: "AI / SaaS",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/199831011/AI-Landing-Page",
    cover: {
      src: "/images/work/smart-ai.webp",
      alt: "Smart AI dark landing page with a futuristic AI character illustration.",
      width: 1440,
      height: 1140,
    },
    gallery: [
      {
        src: "/images/work/smart-ai-light.webp",
        alt: "Smart AI light landing page with a chat interface preview.",
        width: 1440,
        height: 1080,
        caption: "Light theme variant.",
      },
    ],
  },
  {
    slug: "e-bike",
    name: "ReCycle E-Bikes",
    summary: "Bold typographic landing page for an e-bike brand.",
    description: "Landing page concept for an e-bike brand.",
    industry: "Mobility",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/193952471/E-Bike-Landing-page",
    cover: {
      src: "/images/work/ebike.webp",
      alt: "E-Bikes landing page with oversized red type behind a black e-bike.",
      width: 2400,
      height: 1800,
    },
  },
  {
    slug: "superare-nft",
    name: "Superare NFT",
    summary: "NFT marketplace landing page.",
    description: "Landing page concept for an NFT marketplace.",
    industry: "Web3",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/193950225/NFT-Website",
    cover: {
      src: "/images/work/nft.webp",
      alt: "Superare NFT landing page: “Discover and collect super rare NFTs” with 3D ape characters.",
      width: 2000,
      height: 1464,
    },
  },
  {
    slug: "burger",
    name: "Mind Blowing Bites",
    summary: "Appetite-first landing page for a burger restaurant.",
    description: "Restaurant landing page concept.",
    industry: "Food & beverage",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/193952259/Burger-Website-Landing-Page",
    cover: {
      src: "/images/work/burger.webp",
      alt: "Burger landing page: “Mind Blowing Bites” over a burger with sauce splash on red.",
      width: 2000,
      height: 1464,
    },
  },
  {
    slug: "recycling",
    name: "Recycling Store",
    summary: "Marketplace for recycled products and eco tips.",
    description: "Website design concept for a recycling services and recycled-products store.",
    industry: "Sustainability",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/176021231/Recycling-Web-Design",
    cover: {
      src: "/images/work/recycle.webp",
      alt: "Recycling store homepage: “Reduce, Reuse, Recycle” with product tiles.",
      width: 2400,
      height: 1458,
    },
  },
  {
    slug: "rhu-pozorrubio",
    name: "RHU Pozorrubio",
    summary: "A public health centre website focused on access to services.",
    description: "Website design concept for a rural health unit.",
    industry: "Healthcare / Public sector",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/175520345/Website-Design-Health-System",
    cover: {
      src: "/images/work/rhu.webp",
      alt: "RHU Pozorrubio homepage with the health centre building and quick links for services and appointments.",
      width: 2400,
      height: 1174,
    },
  },
  {
    slug: "cletos-bakeshop",
    name: "Cleto’s Bakeshop",
    summary: "Warm, photo-led website for a local bakery.",
    description: "Website design concept for a bakeshop.",
    industry: "Food & beverage",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/175915861/Bakeshop-Web-Design",
    cover: {
      src: "/images/work/bakeshop.webp",
      alt: "Cleto’s Bakeshop homepage with bread photography and three value cards.",
      width: 2400,
      height: 1697,
    },
  },
  {
    slug: "e-commerce",
    name: "E-commerce Store",
    summary: "Clean product-first storefront.",
    description: "E-commerce website design concept.",
    industry: "Retail / E-commerce",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Design concept",
    behanceUrl: "https://www.behance.net/gallery/176024297/E-Commerce-Web-Design",
    cover: {
      src: "/images/work/ecommerce.webp",
      alt: "E-commerce homepage: “Browse our premium product” beside a shopping cart photo.",
      width: 2400,
      height: 1671,
    },
  },
  {
    slug: "recozy",
    name: "Recozy",
    summary: "Editorial furniture store homepage.",
    description: "Furniture store homepage concept.",
    industry: "Home & furniture",
    platform: "Figma",
    services: ["UI/UX", "Web Design"],
    categories: ["UI/UX", "Web Design"],
    kind: "Design concept",
    cover: {
      src: "/images/work/cozy.webp",
      alt: "Recozy furniture homepage: “The Home of Cozy” in a serif headline beside an interior photo.",
      width: 2400,
      height: 1778,
    },
  },
  {
    slug: "luminaire",
    name: "Luminaire",
    summary: "Electric vehicle landing page with condensed display type.",
    description: "Landing page concept for an electric vehicle brand.",
    industry: "Automotive",
    platform: "Figma",
    services: ["UI/UX", "Landing Page"],
    categories: ["UI/UX", "Landing Pages"],
    kind: "Design concept",
    cover: {
      src: "/images/work/blucar.webp",
      alt: "Luminaire landing page: “The future is electric” in tall blue type above a blue electric car.",
      width: 1575,
      height: 1182,
    },
  },
];

export const projects: Project[] = [...currentWork, ...earlierWork];

/** Current client work (live and in development), in display order. */
export { currentWork };

export const featuredProjects = projects.filter((p) => p.featured);
export const liveProjects = projects.filter((p) => p.kind === "Live website");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Before / after pair shown on the homepage. */
export const beforeAfter = {
  project: "new-media-services",
  title: "New Media Services",
  // [CONFIRM] Both screenshots come from the previous portfolio. Confirm that the
  // light version replaced the dark one and that both are your work before launch.
  before: {
    src: "/images/work/nms-graphics.webp",
    alt: "Earlier New Media Services homepage: dark background, small headline “Business Process Outsourcing Services” and a building photo.",
    width: 1728,
    height: 1116,
  },
  after: {
    src: "/images/projects/nms-desktop.webp",
    alt: "Current New Media Services homepage: light background, large headline “Human and AI Business Process outsourcing solutions”, red Book a Meeting button and team photos.",
    width: 1440,
    height: 900,
  },
  changes: [
    { title: "Clearer message", text: "A generic “BPO services” headline became a specific promise: human + AI outsourcing." },
    { title: "Stronger hierarchy", text: "One large headline, one supporting paragraph, one action — read in that order." },
    { title: "Lighter, more open layout", text: "The dark full-bleed hero gave way to whitespace that lets the brand red do the work." },
    { title: "More obvious CTA", text: "“Contact us” in a corner became a prominent “Book a Meeting” button in the hero." },
    { title: "Proof up front", text: "Product UI and team imagery show what the service actually looks like." },
  ],
};
