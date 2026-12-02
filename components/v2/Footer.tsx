import Image from "next/image";
import Link from "next/link";
import { landingPages } from "@/content/landing-pages";
import { site, socials } from "@/content/site";

const year = new Date().getFullYear();

/** Version 2 footer: navy gradient with a giant wordmark. */
export function V2Footer() {
  return (
    <footer className="on-dark v2-navy-band text-white/80">
      <div className="container-x pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Image src="/brand/marj-creative-full-white.png" alt="Marj Creative — Web Design & Development, Philippines" width={880} height={186} className="h-auto w-full max-w-[24rem]" />
            <p className="mt-6 max-w-[24rem] text-white/75">
              Custom web design and WordPress development — modern, high-performing websites for businesses worldwide.
            </p>
            <a href={`mailto:${site.email}`} className="mt-6 inline-block font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-[#9ad3f5]">
              {site.email}
            </a>
          </div>
          <FooterCol title="Company" className="lg:col-span-2 lg:col-start-7">
            <FooterLink href="/#work">Case studies</FooterLink>
            <FooterLink href="/about">About Marj</FooterLink>
            <FooterLink href="/#process">Process</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterCol>
          <FooterCol title="Services" className="lg:col-span-2">
            {landingPages.map((p) => (
              <FooterLink key={p.slug} href={`/${p.slug}`}>
                {p.eyebrow}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Elsewhere" className="lg:col-span-2">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href!} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            <li>
              <a href={site.cvUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Download CV
              </a>
            </li>
          </FooterCol>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-white/65 md:flex-row md:justify-between">
          <p>
            © {year} {site.name} · {site.fullName} · Based in the Philippines, working worldwide.
          </p>
          <p className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-semibold !text-white">{title}</h2>
      <ul className="mt-4 grid gap-2.5 text-[0.9375rem]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="hover:text-white">
        {children}
      </Link>
    </li>
  );
}
