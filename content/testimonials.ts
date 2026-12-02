/**
 * Testimonials carried over verbatim from the previous portfolio
 * (only spelling and punctuation tidied). Do not add testimonials that
 * weren't given by a real person.
 *
 * Avatars are intentionally not used: the previous site mixed expired
 * LinkedIn images with stock photos, which would misrepresent the people
 * quoted. Initials are shown instead. Add real, approved photos via `avatar`.
 */

export type Testimonial = {
  /** Short pull-quote taken word for word from the quote itself. */
  headline: string;
  quote: string;
  name: string;
  role: string;
  projectType: string;
  avatar?: string;
  /** Where the review was left (Upwork reviews are verified client feedback). */
  source?: "Upwork";
  /** Star rating shown on the source platform. */
  rating?: number;
  /** Month the job ended, e.g. "Oct 2026". */
  date?: string;
};

/**
 * Verified client reviews from Upwork (copied word for word from the profile’s
 * job history). Client names aren’t shown on Upwork, so the job title is used.
 */
export const upworkReviews: Testimonial[] = [
  {
    headline: "The quality of the work felt well above the typical freelance experience",
    quote:
      "Marjon did an excellent job on our Figma pages. Quick, responsive, and nailed the look and feel on the first pass. Revisions were handled immediately. The quality of the work felt well above the typical freelance experience, and the communication made everything smooth. I’d absolutely hire again and recommend them without hesitation.",
    name: "Upwork client",
    role: "Design 3 Interior Pages on Figma",
    projectType: "Figma design",
    source: "Upwork",
    rating: 5,
    date: "Dec 2025",
  },
  {
    headline: "A very talented web designer",
    quote: "A very talented web designer who follows instructions very well and does amazing work!",
    name: "Upwork client",
    role: "WordPress Site Builder & Speed Specialist",
    projectType: "WordPress",
    source: "Upwork",
    rating: 5,
    date: "Nov 2025",
  },
  {
    headline: "Quick communication and overall easy to work with",
    quote: "It was a pleasure working with Marjon. Quick communication and overall easy to work with!",
    name: "Upwork client",
    role: "Website branding Project | Figma",
    projectType: "Website branding",
    source: "Upwork",
    rating: 5,
    date: "Oct 2026",
  },
];

/** Colleague and collaborator testimonials from the previous portfolio. */
const collaboratorTestimonials: Testimonial[] = [
  {
    headline: "Balances aesthetics with functionality",
    quote:
      "As a web designer, Marj has an innate ability to balance aesthetics with functionality. She has a keen eye for design and a deep understanding of user experience, resulting in websites that not only look great but also perform exceptionally well.",
    name: "Ryan J.",
    role: "Head Programmer, Cletos",
    projectType: "Web design",
  },
  {
    headline: "An absolute pleasure to work with",
    quote:
      "Working with Marj as a web designer was an absolute pleasure. Her ability to translate complex ideas into captivating visual representations is truly remarkable. She brings a unique flair to every project she undertakes.",
    name: "Angeline Seveses",
    role: "Web Designer, NMS",
    projectType: "Web design",
  },
  {
    headline: "An unmatched eye for detail and creativity",
    quote:
      "As a web designer, Marj has an unmatched eye for detail and creativity. Her designs are not only visually stunning but also highly functional, creating seamless user experiences.",
    name: "Adelynne Malubay",
    role: "Web Designer, NMS",
    projectType: "Web design · UX",
  },
  {
    headline: "A rare talent for turning concepts into visual masterpieces",
    quote:
      "As a graphic designer, Marj has a rare talent for turning concepts into visual masterpieces. Her ability to capture the essence of our brand and convey it through stunning graphics has greatly enhanced our marketing efforts.",
    name: "Sheena Costales",
    role: "WordPress Developer, Baguio",
    projectType: "Graphic design",
  },
  {
    headline: "A noticeable impact on our online presence",
    quote:
      "Thanks to your SEO skills, our website’s visibility and organic traffic have significantly increased. Her strategic approach to optimization and attention to detail have made a noticeable impact on our online presence.",
    name: "Gilliane MKTG",
    role: "SEO Marketing Manager",
    projectType: "SEO",
  },
  {
    headline: "A highly skilled and reliable SEO expert",
    quote:
      "I’ve had the pleasure of collaborating with Marj on several projects, and each time she has proven herself to be a highly skilled and reliable SEO expert. Her in-depth knowledge of search engine algorithms and dedication to staying updated on industry trends make her a valuable asset to any team.",
    name: "Celine Terrado",
    role: "Designer, AI",
    projectType: "SEO · Collaboration",
  },
];

/** All testimonials — verified Upwork client reviews first. */
export const testimonials: Testimonial[] = [...upworkReviews, ...collaboratorTestimonials];
