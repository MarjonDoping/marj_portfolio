import type { ReactNode } from "react";

/** Wraps the last `n` words of a heading in the italic blue accent. */
export function accentLast(text: string, n = 2): ReactNode {
  const words = text.split(" ");
  if (words.length <= n) return <em>{text}</em>;
  return (
    <>
      {words.slice(0, -n).join(" ")} <em>{words.slice(-n).join(" ")}</em>
    </>
  );
}

/** Centered page header used on every inner page — cream fading into sky. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-[linear-gradient(180deg,#faf7f1_0%,#f5f1e8_45%,#e4eef8_100%)]">
      <div className="container-x pt-14 pb-16 text-center md:pt-20 md:pb-24">
        <p className="label rise">{eyebrow}</p>
        <h1 id="page-title" className="text-display mx-auto mt-4 max-w-[22ch] rise [--i:1]">
          {title}
        </h1>
        {intro && <div className="text-lead mx-auto mt-5 max-w-[42rem] rise [--i:2]">{intro}</div>}
        {children && <div className="mt-8 flex flex-wrap justify-center gap-3 rise [--i:3]">{children}</div>}
      </div>
    </section>
  );
}
