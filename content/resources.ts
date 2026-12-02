/**
 * Digital products and articles.
 *
 * Products are placeholders until they exist: set `status: "available"`,
 * a real `price` and a `href` (Gumroad, Lemon Squeezy, etc.) to launch one.
 */

export type Product = {
  slug: string;
  name: string;
  description: string;
  format: string;
  price: string;
  status: "available" | "coming-soon";
  href?: string;
  /** Visual tone of the generated cover */
  tone: "paper" | "ink" | "stone";
};

export const products: Product[] = [
  {
    slug: "website-design-checklist",
    name: "Website Design Checklist",
    description: "Everything I check before, during and after designing a website — in one printable list.",
    format: "Checklist · PDF + Notion",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "ink",
  },
  {
    slug: "cro-checklist",
    name: "CRO Checklist",
    description: "A practical audit for finding what's stopping visitors from enquiring, booking or buying.",
    format: "Checklist · PDF",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "stone",
  },
  {
    slug: "website-planning-guide",
    name: "Website Planning Guide",
    description: "Plan pages, content and goals before you hire a designer — and save time and budget.",
    format: "Guide · PDF",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "paper",
  },
  {
    slug: "landing-page-template",
    name: "Landing Page Template",
    description: "A conversion-focused landing page structure in Figma, ready to adapt.",
    format: "Template · Figma",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "paper",
  },
  {
    slug: "elementor-templates",
    name: "Elementor Templates",
    description: "Clean, responsive section templates for WordPress + Elementor.",
    format: "Template · Elementor",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "ink",
  },
  {
    slug: "website-audit-template",
    name: "Website Audit Template",
    description: "A repeatable structure for reviewing UX, content, speed and conversion.",
    format: "Template · Notion / Sheets",
    price: "[ADD PRICE]",
    status: "coming-soon",
    tone: "stone",
  },
];

export const topics = ["Web Design", "WordPress", "Webflow", "UI/UX", "CRO", "Freelancing", "Website Strategy"];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  readingTime: string;
  /** ISO date. Only set once the article is published. */
  published?: string;
  /** Markdown-like body: paragraphs, "## " headings and "- " list items. */
  body?: string;
};

export const articles: Article[] = [
  {
    slug: "things-i-check-before-designing-a-website",
    title: "10 Things I Check Before Designing a Website",
    excerpt: "The questions I answer before opening Figma — and why they matter more than colours and fonts.",
    topic: "Website Strategy",
    readingTime: "5 min read",
    published: "2026-10-08",
    body: `Most website problems aren't design problems. They're decisions that were never made before the design started. Before I open Figma, I work through the same checklist with every client.

## 1. What should a visitor do?
Every website needs one main action — call, book, enquire, buy. If there are five equally important actions, there isn't one.

## 2. Who is the visitor?
A homeowner on a phone at 9 pm and a procurement manager on a desktop need very different websites, even in the same industry.

## 3. Where do visitors come from?
Google Ads, Upwork, referrals, social and organic search all arrive with different expectations. Landing pages should match the intent of the click.

## 4. What do visitors need to believe before they act?
Usually some mix of: you understand my problem, you've done this before, other people trust you, and the next step is easy.

## 5. What proof exists?
Projects, reviews, testimonials, logos, numbers. I list everything real before designing — and never invent what isn't there.

## 6. What content already exists?
Good existing content is valuable. I reorganise and rewrite it before replacing it.

## 7. What platform makes sense?
WordPress, Webflow or something else — the right choice depends on who will update the site and how often.

## 8. What does mobile need to do?
Mobile isn't a smaller desktop. Phone numbers, forms and key information need to be easier to reach on a phone, not harder.

## 9. What's slowing the current site down?
Heavy images, unused plugins and too many scripts cost both rankings and patience.

## 10. How will we know it worked?
Agree on what success looks like — enquiries, bookings, sign-ups — before launch, so there's something real to measure afterwards.

## The short version
Answer these questions first and the design gets simpler, faster and far more effective. If you'd like help working through them for your website, get in touch.`,
  },
  {
    slug: "wordpress-vs-webflow",
    title: "WordPress vs Webflow",
    excerpt: "How to choose the right platform for your business website.",
    topic: "WordPress",
    readingTime: "",
  },
  {
    slug: "website-problems-that-cost-leads",
    title: "7 Website Problems That Can Cost You Leads",
    excerpt: "Common issues that quietly stop visitors from getting in touch.",
    topic: "CRO",
    readingTime: "",
  },
  {
    slug: "website-redesign-checklist",
    title: "Website Redesign Checklist",
    excerpt: "What to keep, what to change and what to measure in a redesign.",
    topic: "Web Design",
    readingTime: "",
  },
  {
    slug: "how-to-improve-a-landing-page",
    title: "How to Improve a Landing Page",
    excerpt: "Small, practical changes that make a landing page easier to act on.",
    topic: "CRO",
    readingTime: "",
  },
];

export const publishedArticles = articles.filter((a) => a.published && a.body);
export const getArticle = (slug: string) => publishedArticles.find((a) => a.slug === slug);
