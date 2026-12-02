import type { Metadata, Viewport } from "next";
import { Figtree, Sacramento } from "next/font/google";
import { JsonLd } from "@/components/ui";
import { site, skills, socials } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import "./globals.css";

const script = Sacramento({
  variable: "--font-sacramento",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

/** Main typeface — a rounded, friendly sans with true italics for accent words. */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_US",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [defaultOgImage.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
};

const sameAs = socials.flatMap((s) => (s.href ? [s.href] : []));

/** The person behind the site — helps Google connect the name to this website. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.fullName,
  alternateName: ["Marjon Doping", "Marj"],
  givenName: "Marjon",
  familyName: "Doping",
  jobTitle: "Web Designer and WordPress Developer",
  description: site.description,
  url: site.url,
  email: `mailto:${site.email}`,
  image: `${site.url}/brand/mark-512.png`,
  address: { "@type": "PostalAddress", addressCountry: "PH" },
  nationality: { "@type": "Country", name: "Philippines" },
  worksFor: { "@id": `${site.url}/#business` },
  sameAs,
  knowsAbout: ["Web design", "WordPress development", "UI/UX design", "Webflow", "Search engine optimization", ...skills],
};

/** The business — Marj Creative, a web design studio based in the Philippines. */
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: "Marj Creative Web Design & Development",
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/marj-creative-full.png`,
  image: `${site.url}/og-image.png`,
  email: site.email,
  founder: { "@id": `${site.url}/#person` },
  address: { "@type": "PostalAddress", addressCountry: "PH" },
  areaServed: ["Philippines", "Worldwide"],
  knowsLanguage: ["en"],
  sameAs,
  makesOffer: ["Web design", "WordPress development", "Webflow web design", "Website redesign", "SEO & website optimization"].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  alternateName: ["Marjon Doping", "Marj Creative Web Design"],
  description: site.description,
  publisher: { "@id": `${site.url}/#business` },
  inLanguage: "en",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${script.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
        <JsonLd data={[personSchema, businessSchema, websiteSchema]} />
      </body>
    </html>
  );
}
