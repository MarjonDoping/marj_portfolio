/**
 * Global site settings.
 *
 * Anything wrapped in [BRACKETS] is a placeholder for information that
 * isn't available yet. Never replace a placeholder with a guess —
 * only with a verified value.
 */

export const site = {
  name: "Marj Creative",
  fullName: "Marjon V. Doping",
  role: "Web Designer & WordPress Developer · Based in the Philippines",
  /**
   * The site's public address — used for canonical URLs, the sitemap and
   * social previews. Set NEXT_PUBLIC_SITE_URL to switch domains (e.g. once
   * marjondoping.com is live again) without touching code.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://marjondoping.vercel.app").replace(/\/$/, ""),
  title: "Web Designer Philippines | Marjon Doping – Marj Creative",
  description:
    "Marjon Doping is a web designer and WordPress developer in the Philippines, building custom, fast, SEO-ready websites for businesses worldwide.",
  email: "marjondoping@gmail.com",
  /**
   * Google Search Console HTML-tag verification code (the value of
   * content="…" from Search Console). Leave empty if you verify via DNS.
   */
  googleVerification: "",
  cvUrl: "https://drive.google.com/file/d/1RTl9jsVsniRZ4b7AuSGZRPbhX80iBpbQ/view?usp=drive_link",

  /** Formspree endpoints carried over from the previous site. */
  forms: {
    contact: "https://formspree.io/f/xleqynpd",
    newsletter: "https://formspree.io/f/mjvnqavn",
  },
} as const;

export type Social = { label: string; href: string | null };

/** href: null renders the label with an [ADD URL] placeholder. */
export const socials: Social[] = [
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01899bf26888ea00e9" },
  { label: "LinkedIn", href: null }, // [ADD LINKEDIN URL]
  { label: "Behance", href: "https://www.behance.net/marjondoping" },
];

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
] as const;

/** The three CTAs used site-wide. Do not add new labels. */
export const cta = {
  primary: { label: "Start a Project", href: "/contact" },
  secondary: { label: "View My Work", href: "/work" },
  review: { label: "Get a Website Review", href: "/contact?type=review" },
} as const;

export const yearsExperience = "3+";

/** Total live websites delivered (provided by Marj). */
export const websitesDone = "80+";

export const upwork = {
  url: "https://www.upwork.com/freelancers/~01899bf26888ea00e9",
  /** From the Upwork profile’s job history (“Upwork jobs (6)”). */
  jobs: 6,
};

export const skills = [
  "Web design",
  "UI/UX design",
  "Responsive design",
  "Wireframing & prototyping",
  "WordPress development",
  "Elementor",
  "Webflow",
  "Landing pages",
  "SEO",
  "Email design",
  "Graphic design",
  "Project coordination",
];

export const tools = ["Figma", "WordPress", "Elementor", "Webflow", "React.js", "Mailchimp", "Behance"];
