"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cta } from "@/content/site";

/**
 * Mobile-only sticky CTA. Appears once the hero has scrolled away and hides
 * again when the final CTA section is reached. Uses IntersectionObserver only.
 */
export function MobileCTA({ heroId = "hero", endId = "final-cta" }: { heroId?: string; endId?: string }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [endReached, setEndReached] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    const end = document.getElementById(endId);
    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting));
      o.observe(hero);
      observers.push(o);
    }
    if (end) {
      const o = new IntersectionObserver(([e]) => setEndReached(e.isIntersecting || e.boundingClientRect.top < 0));
      o.observe(end);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, [heroId, endId]);

  const show = !heroVisible && !endReached;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link href={cta.primary.href} tabIndex={show ? 0 : -1} className="btn btn-primary w-full">
        {cta.primary.label} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
