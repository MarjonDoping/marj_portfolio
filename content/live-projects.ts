/**
 * Current live client websites.
 *
 * - Platforms were verified from each site's markup (WordPress/Elementor
 *   generator tags; DHCB is a React app).
 * - Screenshots and thumbnails were captured from the live sites on
 *   2026-10-08 (desktop 1440px, mobile 390px).
 * - Case-study text describes what is on each live site. Add the real brief
 *   and any business results you're allowed to share where marked.
 * - PageSpeed scores come from content/pagespeed.json (see `pagespeedKey`).
 */
import type { Project, Shot } from "./projects";

const fullHeights: Record<string, number> = { dhcb: 4500, burlington: 4500 };

/** Standard image set produced by the capture script for each live site. */
function shots(key: string, name: string) {
  const cover: Shot = {
    src: `/images/projects/${key}-cover.webp`,
    alt: `${name} website shown on desktop and mobile.`,
    width: 2000,
    height: 1400,
  };
  const gallery: Shot[] = [
    {
      src: `/images/projects/${key}-full.webp`,
      alt: `Full-length ${name} homepage on desktop.`,
      width: 1200,
      height: fullHeights[key] ?? 5250,
      caption: "Homepage, desktop — scroll to see the full page.",
    },
    {
      src: `/images/projects/${key}-desktop.webp`,
      alt: `${name} homepage hero on a 1440px desktop screen.`,
      width: 1440,
      height: 900,
      caption: "First screen on desktop.",
    },
    {
      src: `/images/projects/${key}-mobile.webp`,
      alt: `${name} homepage on a mobile phone.`,
      width: 780,
      height: 1688,
      caption: "First screen on mobile.",
    },
  ];
  return { cover, gallery };
}

const businessResult = { value: "[ADD CLIENT RESULT]", label: "Leads, enquiries or bookings since launch" };

export const liveProjects: Project[] = [
  {
    slug: "gl-auto",
    name: "G&L Auto",
    summary: "A fast, honest auto repair website — 99 desktop performance and perfect SEO.",
    description:
      "Website design and development for G&L Auto, a family auto repair, towing, recycling and used parts business serving Navan, Orleans and Ottawa East since 1973.",
    industry: "Auto repair & recycling",
    platform: "Astro",
    services: ["Web Design", "UI/UX", "Web Development", "CRO", "SEO"],
    categories: ["Web Design", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://glauto.ca/",
    featured: true,
    pagespeedKey: "glauto",
    ...shots("glauto", "G&L Auto"),
    caseStudy: {
      overview:
        "G&L Auto has repaired vehicles on Navan Road since 1973, and also offers collision repair, towing, vehicle appraisals, auto recycling and used parts. Customers are local drivers who want a trustworthy shop and a clear price.",
      challenge:
        "Auto repair is a low-trust purchase: people worry about surprise bills and being upsold. The site also had to cover a wide range of services — from oil changes to scrap cars — without becoming confusing.",
      strategy: [
        "Put a “Request Service” form directly in the hero, next to the phone number.",
        "Lead with local proof: 60+ five-star Google reviews and “serving Navan, Orleans & Ottawa East since 1973”.",
        "Address the biggest fear head-on with a “Know the rate before you book” section.",
        "Split services into two clear groups: repairs, and collision, towing, recycling and parts.",
        "Explain the visit step by step and answer common questions in a detailed FAQ.",
      ],
      structure:
        "Hero with service request form → Google reviews → transparent rates → repair services → collision, towing, recycling and parts → 50+ years story → new vs recycled parts → FAQ → what happens when you bring your vehicle in.",
      visual:
        "Deep navy and a warm yellow call to action, real shop photography and large, readable type — confident and local rather than corporate.",
      development:
        "Built with Astro as a static, lightweight site — which is why it scores 99 for desktop performance and 100 for accessibility, best practices and SEO.",
      results: [businessResult],
    },
  },
  {
    slug: "impact-cleaning",
    name: "Impact Cleaning Services",
    summary: "A national commercial cleaning brand, organised around what each visitor needs.",
    description:
      "Website design and WordPress (Elementor) development for one of Canada’s longest-running commercial cleaning companies, serving Ontario, Alberta and British Columbia.",
    industry: "Commercial cleaning",
    platform: "WordPress · Elementor",
    services: ["Web Design", "UI/UX", "WordPress Development", "CRO"],
    categories: ["Web Design", "WordPress", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://impact.ca/",
    featured: true,
    pagespeedKey: "impact",
    ...shots("impact", "Impact Cleaning Services"),
    caseStudy: {
      overview:
        "Impact has provided commercial and janitorial cleaning since 1954, for offices, industrial sites and property portfolios across Canada. The website speaks to property and facility managers who need a dependable long-term partner.",
      challenge:
        "Commercial cleaning buyers arrive with very different needs — a dirty building, a facility upgrade, extra workplace support, or a specialist service — and a long history can easily turn into a wall of text. The site needed to sort visitors quickly and make getting a quote effortless.",
      strategy: [
        "Lead with a clear promise — “Your Partner For A Cleaner Workplace” — backed by the Impact Cleaning Guarantee.",
        "Add four intent-based entry points (“I need a cleaner property”, “Move my facility forward”, “We need workplace support”, “Searching for a specialist”) so visitors self-select.",
        "Keep “Get a Quote” and the phone number in the header on every page.",
        "Put proof early: client testimonials and trusted-by logos right after the hero.",
        "Give urgent buyers their own path: emergency cleaning, on-site in 2 hours, 24/7.",
      ],
      structure:
        "Hero and guarantee → intent paths → testimonials → data-driven approach → core services (commercial, office, janitorial, power washing, carpet, window, industrial) → emergency response → 70-year story → free on-site quote form → FAQ → locations across Ontario, Alberta and British Columbia.",
      visual:
        "A confident navy and red palette from the brand, real team photography instead of stock, and clean white sections that make a content-rich page easy to scan.",
      development:
        "Built in WordPress with Elementor, with location pages for each province and region to support local search.",
      results: [businessResult],
    },
  },
  {
    slug: "clean-space",
    name: "Clean Space",
    summary: "Commercial cleaning across Florida, with the quote form right in the hero.",
    description:
      "Website design and WordPress (Elementor) development for a commercial cleaning company serving Miami, Fort Lauderdale, West Palm Beach, Tampa and Orlando.",
    industry: "Commercial cleaning",
    platform: "WordPress · Elementor",
    services: ["Web Design", "WordPress Development", "CRO", "Landing Pages"],
    categories: ["Web Design", "WordPress", "Landing Pages"],
    kind: "Live website",
    liveUrl: "https://cleanspaceonline.com/",
    featured: true,
    pagespeedKey: "cleanspace",
    ...shots("cleanspace", "Clean Space"),
    caseStudy: {
      overview:
        "Clean Space provides janitorial and commercial cleaning for offices, hotels, retail and events across South and Central Florida. The site's job is simple: turn business owners and facility managers into quote requests.",
      challenge:
        "Cleaning companies compete on trust and responsiveness. A visitor comparing vendors needs to see, within seconds, that this one is reliable, covers their city, and is easy to contact.",
      strategy: [
        "Place a short “Request a Commercial Cleaning Quote” form directly in the hero.",
        "Support the headline with three reasons to act: 24/7 services, satisfaction guarantee, no long-term contracts.",
        "Show a real Google review beside the main call to action.",
        "Keep the phone number visible in the header and repeat “Get a Quote” after every major section.",
        "Answer objections before they come up with a dedicated FAQ.",
      ],
      structure:
        "Hero with form → who we clean for → how custom cleaning programs work → Clean Space in action (photo gallery) → trust points (insured, trained, flexible, guaranteed) → services → service area → reviews → FAQ → final call to action.",
      visual:
        "A dark charcoal and bright yellow palette that stands out in a category full of blue and green, with on-the-job photography of real crews.",
      development:
        "Built in WordPress with Elementor, with separate pages for services, industries and locations, plus a careers section for hiring.",
      results: [businessResult],
    },
  },
  {
    slug: "new-media-services",
    name: "New Media Services",
    summary: "A clearer, lighter website for a human + AI outsourcing company.",
    description:
      "Website design and WordPress (Elementor) development for an outsourcing company offering multilingual support, content moderation, human-in-the-loop AI and virtual assistant services.",
    industry: "Business process outsourcing",
    platform: "WordPress · Elementor",
    services: ["Web Design", "UI/UX", "WordPress Development"],
    categories: ["Web Design", "WordPress", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://newmediaservices.com.au/",
    featured: true,
    pagespeedKey: "nms",
    ...shots("nms", "New Media Services"),
    caseStudy: {
      overview:
        "New Media Services provides outsourced business services that combine human teams with AI: multilingual customer support, content moderation, human-in-the-loop (HITL) validation and virtual assistants. The website needed to explain a broad offer to business buyers quickly.",
      challenge:
        "Outsourcing is a crowded, trust-driven category, and “human + AI” is an abstract idea. The site had to make that idea concrete in the first screen and stand apart from generic BPO websites.",
      strategy: [
        "Lead with one plain-language positioning line: Human and AI business process outsourcing.",
        "Use a light, open layout so the brand red can carry the calls to action.",
        "Show real people early to make an abstract service tangible.",
        "Give every section one clear next step: Book a Meeting.",
        "Explain each service with concrete details — availability, pricing models, shared or dedicated agents.",
      ],
      structure:
        "Positioning hero → services overview → service deep-dives (multilingual support, HITL, content moderation, virtual assistants) → the NMS advantage → case studies → client testimonials → latest insights → final call to action.",
      visual:
        "A white base with a warm red-to-coral gradient, a large headline that separates the promise from the detail, and team photography in place of stock illustration.",
      development:
        "Built in WordPress with Elementor so the team can add case studies, service pages and blog posts without a developer.",
      results: [businessResult],
    },
  },
  {
    slug: "burlington-food-hall",
    name: "Burlington Food Hall",
    summary: "Good food, great people, one place — a food hall website that feels like a night out.",
    description:
      "Website design and WordPress (Elementor) development for a downtown Burlington food hall with multiple vendors, a bar, live events and a commissary kitchen.",
    industry: "Food & hospitality",
    platform: "WordPress · Elementor",
    services: ["Web Design", "UI/UX", "WordPress Development"],
    categories: ["Web Design", "WordPress", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://burlingtonfoodhall.com/homepage/",
    featured: true,
    pagespeedKey: "burlington",
    ...shots("burlington", "Burlington Food Hall"),
    caseStudy: {
      overview:
        "Burlington Food Hall brings several independent vendors — including The Burger Depot, Company Shops Bar, Miso, Kapadokia, Don Cabe and Sweet Spot — together under one roof in downtown Burlington, with events, live music and a commissary kitchen for food entrepreneurs.",
      challenge:
        "A food hall has several audiences at once: hungry visitors deciding where to eat, people looking for something to do on Friday night, and food businesses looking for kitchen space. Each vendor also needs its own spotlight.",
      strategy: [
        "Lead with the feeling, not the facility: “Good Food. Great People. One Place.”",
        "Give every vendor a card with its own menu link, so the hall reads as a collection of destinations.",
        "Promote events (like Live Music Friday Night) as a reason to visit again.",
        "Give the commissary kitchen its own section for the business audience.",
        "Finish with practical visit information and directions.",
      ],
      structure:
        "Hero with “Explore our vendors” and “Plan your visit” → vendor grid with menus → events → commissary kitchen → visit and directions. Each vendor has its own page in the navigation.",
      visual:
        "Deep green and warm cream with an editorial serif headline and a script accent, paired with big, appetising food photography.",
      development:
        "Built in WordPress with Elementor, with an events calendar and individual vendor pages the team can update.",
      results: [businessResult],
    },
  },
  {
    slug: "1-day-junk",
    name: "1 Day Junk",
    summary: "A junk removal site built to win quotes in Hamilton — fast, local and upfront.",
    description:
      "Website design and WordPress (Elementor) development for 1 Day Junk, a full-service junk removal company in Hamilton serving homes and businesses across Southern Ontario.",
    industry: "Junk removal",
    platform: "WordPress · Elementor",
    services: ["Web Design", "WordPress Development", "CRO", "Landing Pages"],
    categories: ["Web Design", "WordPress", "Landing Pages"],
    kind: "In development",
    liveUrl: "https://1dayjunk.brinkunlimited.website/",
    ...shots("onedayjunk", "1 Day Junk"),
    caseStudy: {
      overview:
        "1 Day Junk is a locally owned junk removal company in Hamilton, hauling furniture, appliances and full-property cleanouts for homes and businesses. This project is currently in development on a staging site.",
      challenge:
        "Junk removal is an urgent, price-sensitive search. Visitors compare a few companies quickly, so the site has to prove reliability, make pricing feel safe and get them to call or request a quote within seconds.",
      strategy: [
        "Lead with a bold, memorable promise: “Watch Junk Problems Vanish.”",
        "Place Google rating and jobs completed beside the call to action.",
        "Use a price-match banner and “honest, upfront pricing” to remove the biggest objection.",
        "Offer two equal paths everywhere: call now, or get a free quote.",
        "Create a dedicated page for each service and area (appliance removal, basement cleanouts, construction waste and more) for local search.",
      ],
      structure:
        "Hero with rating and dual CTAs → key benefits → local company story → videos and customer stories → residential and commercial services → service area → 3-step process → reviews → FAQ → quote form.",
      visual:
        "High-energy red and yellow from the truck livery on a black base, real fleet photography and heavy headlines that read well on a phone.",
      development:
        "Built in WordPress with Elementor, with reusable service and location templates so new pages can be launched quickly.",
      results: [businessResult],
    },
  },
  {
    slug: "dutch-dragons",
    name: "Dutch Dragons",
    summary: "A Dutch investor network and podcast — one site for founders and investors.",
    description:
      "Website design and WordPress (Elementor) development for Dutch Dragons, a Dutch investor network and podcast where entrepreneurs pitch and listeners can invest alongside the Dragons.",
    industry: "Investment / Media",
    platform: "WordPress · Elementor",
    services: ["Web Design", "UI/UX", "WordPress Development", "Landing Pages"],
    categories: ["Web Design", "WordPress", "UI/UX", "Landing Pages"],
    kind: "Live website",
    liveUrl: "https://www.dutchdragons.nl/",
        pagespeedKey: "dutchdragons",
    ...shots("dutchdragons", "Dutch Dragons"),
    caseStudy: {
      overview:
        "Dutch Dragons combines a podcast with a network of investors. Three experienced entrepreneurs interview leading Dutch founders, and listeners can co-invest in selected companies. The site is in Dutch and serves two very different audiences.",
      challenge:
        "Entrepreneurs want to pitch; investors want to see opportunities and proof. The homepage had to serve both without diluting either message — and keep the current investment opportunity front and centre.",
      strategy: [
        "Make the live opportunity the hero: “Wij investeren €1 miljoen in Future Fulfilment! En jij kunt mee-investeren.”",
        "Use two clear, persistent actions in the header: “Investeer mee” (invest) and “Pitch je bedrijf” (pitch your company).",
        "Explain the model in a short “Hoe het werkt” (how it works) section.",
        "Use a previous success story (Aquablu) and listener reviews as proof.",
        "Bring the podcast in as the trust-building top of the funnel.",
      ],
      structure:
        "Current investment hero with partner logos → podcast introduction → how it works → origin story and track record → podcast episodes → listener reviews → investor sign-up.",
      visual:
        "An editorial serif headline, soft purple-to-orange gradients from the brand, and portrait photography of the Dragons and featured founders.",
      development:
        "Built in WordPress with Elementor, with forms for investors and entrepreneurs and a blog for opportunities and episodes.",
      results: [businessResult],
    },
  },
  {
    slug: "dhcb",
    name: "DHCB",
    summary: "“Crack the P&L. Automate the rest.” — a sharp, dark site for an operations partner.",
    description:
      "Website design for DHCB, a company that embeds operational intelligence into businesses to free up skilled teams and automate manual work, with a partner programme and portal.",
    industry: "Business operations / AI automation",
    platform: "React (Vite + Chakra UI)", // [CONFIRM] your role on this project (design, build, or both)
    services: ["Web Design", "UI/UX"],
    categories: ["Web Design", "UI/UX"],
    kind: "Live website",
    liveUrl: "https://dhcb.io/",
    pagespeedKey: "dhcb",
    ...shots("dhcb", "DHCB"),
    caseStudy: {
      overview:
        "DHCB works with businesses to find where money and time leak out of the P&L, then automates the work that doesn't need people. It also runs a partner programme with its own portal.",
      challenge:
        "Operations and automation services can sound vague. The site needed one memorable idea, a premium feel that matches the audience of founders and operators, and a clear route for both clients and partners.",
      strategy: [
        "Say it in six words: “Crack the P&L. Automate the rest.”",
        "Back the headline with concrete claims from the business: reduce costs by up to 70%, automate as much as 80% of manual work.",
        "Separate the two audiences: “Let's Talk” for clients, “Become a Partner” for partners.",
        "Use partner testimonials and an FAQ to answer the obvious questions.",
      ],
      structure:
        "Hero → who gets the most out of DHCB → partner testimonials → FAQ → contact. Separate Stories, Team and Partner pages.",
      visual:
        "A near-black canvas with a single electric-green accent, thin line graphics and generous spacing — restrained and premium.",
      development: "Built as a fast single-page React application with a component library.",
      results: [businessResult],
    },
  },
  {
    slug: "dm-tilt-n-load",
    name: "D&M Tilt ’n Load",
    summary: "An Ottawa transport website built around one action: call now.",
    description:
      "Website design and WordPress (Elementor) development for an Ottawa–Gatineau transport company specialising in heavy equipment, construction materials and oversized loads.",
    industry: "Transport & logistics",
    platform: "WordPress · Elementor",
    services: ["Web Design", "WordPress Development", "CRO"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://dmtiltnload.ca/",
    pagespeedKey: "dm",
    ...shots("dm", "D&M Tilt ’n Load"),
    caseStudy: {
      overview:
        "D&M Tilt ’n Load has moved heavy equipment, construction materials and oversized loads across Ottawa–Gatineau since 2001. Many of its customers are contractors who need a truck quickly.",
      challenge:
        "In transport and towing, the website's job is to get the phone ringing. Every extra scroll or unclear button is a lost job to a competitor — especially on a phone at a job site.",
      strategy: [
        "Put the phone number in the top bar, the header button and the hero.",
        "Show Google reviews right next to the main call to action.",
        "Summarise Services, Get a Quote and Contact in a three-column strip below the hero.",
        "List the reasons to choose D&M plainly: local since 2001, construction specialists, 24/7 emergency response, licensed and insured.",
        "Build a page for each transport service and a section for each service area to support local search.",
      ],
      structure:
        "Top bar → header with call button → hero with reviews and CTA → quick links → about → services → why choose us → service areas (Downtown Ottawa, Kanata, Nepean, Orleans, Gloucester, Hull, Aylmer) → emergency call to action.",
      visual:
        "Bold headings, real fleet photography and a strong red reserved for action areas, so the eye always lands on the phone number.",
      development:
        "Built in WordPress with Elementor, with separate service pages (heavy equipment, construction materials, oversized loads, forklift, skid steer, excavator, crane and boom transport) and tap-to-call on mobile.",
      results: [businessResult],
    },
  },
  {
    slug: "canadian-towing-ottawa",
    name: "Canadian Towing Ottawa",
    summary: "Clear prices, reviews and a call button — towing made simple.",
    description:
      "Website design and WordPress development for an Ottawa towing company offering 24/7 towing, roadside assistance and recovery.",
    industry: "Towing & roadside assistance",
    platform: "WordPress",
    services: ["Web Design", "WordPress Development", "CRO"],
    categories: ["Web Design", "WordPress"],
    kind: "Live website",
    liveUrl: "https://canadiantowingottawa.com/",
    pagespeedKey: "towing",
    ...shots("towing", "Canadian Towing Ottawa"),
    caseStudy: {
      overview:
        "Canadian Towing Ottawa provides 24/7 towing, roadside assistance, recovery and specialty towing across Ottawa. Visitors are usually stressed, on a phone, and comparing a few companies quickly.",
      challenge:
        "People who need a tow want three answers immediately: can you come now, how much will it cost, and can I trust you? The site had to answer all three before the first scroll.",
      strategy: [
        "Show prices up front: towing from $120, unlocking and boosts from $80.",
        "Make the call button the most prominent element on every screen, with a sticky call bar on mobile.",
        "Lead with customer reviews and Google rating to build trust instantly.",
        "Promise what matters: 24/7 service, reliable equipment, clear communication.",
      ],
      structure:
        "Hero with rating and call button → immediate assistance → services → customer reviews → 24/7 and pricing highlights → service areas → reviews across the web → contact.",
      visual:
        "Red, white and black from the brand, real truck photography and big, legible type that works outdoors on a phone.",
      development:
        "Built in WordPress, with a dedicated page for each service (roadside assistance, battery boosts, out-of-gas, RV, off-road recovery, salvage and heavy towing).",
      results: [businessResult],
    },
  },
];
