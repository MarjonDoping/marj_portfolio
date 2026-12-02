"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Case studies", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "FAQs", href: "/#faq" },
];

/** Version 2 header: cream, sticky, soft shadow once scrolled, navy pill CTA. */
export function V2Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-[#faf7f1]/95 shadow-[0_8px_24px_-18px_rgb(10_42_74/0.5)] backdrop-blur-md" : "bg-[#faf7f1]"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label="Marj Creative — home" className="flex-none">
          <Image src="/brand/marj-creative.png" alt="Marj Creative" width={966} height={117} priority className="h-[18px] w-auto sm:h-6 md:h-7" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-5 text-[0.9375rem] font-medium whitespace-nowrap text-[#0b2a4a] lg:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[#1666d8]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-4">
          <Link href="/contact?type=review" className="hidden text-sm font-medium text-[#0b2a4a] hover:text-[#1666d8] lg:inline">
            Get a website review
          </Link>
          <Link href="/contact" className="v2-btn !min-h-10 !px-3.5 !text-[0.8125rem] whitespace-nowrap sm:!px-5 sm:!text-sm">
            Start a Project
          </Link>
          <button
            type="button"
            className="flex size-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="v2-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-[#0b2a4a] transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-[#0b2a4a] transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
      <nav id="v2-menu" aria-label="Mobile" hidden={!open} className="border-t border-line md:hidden">
        <ul className="container-x grid py-3 text-lg font-medium text-[#0b2a4a]">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-3">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
