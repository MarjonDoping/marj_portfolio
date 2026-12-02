import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Shot } from "@/content/projects";

/** True for "[ADD …]" style placeholder values. */
export const isPlaceholder = (value: string) => value.trim().startsWith("[");

/** Renders a value, or a clearly-styled placeholder if it isn't real data yet. */
export function Value({ value, className }: { value: string; className?: string }) {
  if (isPlaceholder(value)) return <span className="placeholder">{value}</span>;
  return <span className={className}>{value}</span>;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`arrow inline-block ${className}`}>
      →
    </span>
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
  onDark?: boolean;
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", onDark, arrow, className = "", children, ...props }: ButtonProps) {
  return (
    <Link
      className={`btn btn-${variant} ${onDark ? "btn-on-dark" : ""} ${className}`}
      {...props}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function ArrowLink({ className = "", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={`link-arrow ${className}`} {...props}>
      {children}
      <Arrow />
    </Link>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link-arrow ${className}`}>
      {children}
      <span aria-hidden="true" className="arrow inline-block">
        ↗
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Label + heading + optional intro, used at the top of most sections. */
export function SectionIntro({
  label,
  title,
  titleMuted,
  intro,
  center,
  as: Heading = "h2",
  id,
  className = "",
  children,
}: {
  label?: string;
  title: ReactNode;
  /** Second, muted part of a two-tone heading */
  titleMuted?: ReactNode;
  intro?: ReactNode;
  /** Centered layout for statement sections */
  center?: boolean;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`grid gap-y-4 ${center ? "mx-auto max-w-[46rem] justify-items-center text-center" : "md:grid-cols-12 md:gap-x-8"} ${className}`}
    >
      {label && <p className={`label reveal ${center ? "" : "md:col-span-12"}`}>{label}</p>}
      <Heading
        id={id}
        className={`${Heading === "h1" ? "text-display" : "text-h2"} reveal ${center ? "" : "md:col-span-9 lg:col-span-8"}`}
      >
        {title}
        {titleMuted && (
          <>
            {" "}
            <em>{titleMuted}</em>
          </>
        )}
      </Heading>
      {intro && (
        <div className={`text-lead text-muted reveal ${center ? "" : "max-w-[38rem] md:col-span-7 lg:col-span-6"}`}>{intro}</div>
      )}
      {children && <div className={`reveal ${center ? "" : "md:col-span-12"}`}>{children}</div>}
    </div>
  );
}

/** A screenshot in a light frame, rendered with next/image (AVIF/WebP, lazy by default). */
export function Screenshot({
  shot,
  sizes,
  priority,
  className = "",
  imgClassName = "",
  fill,
}: {
  shot: Shot;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Crop to the parent's aspect ratio (top-aligned) instead of natural size. */
  fill?: boolean;
}) {
  return (
    <div className={`shot ${className}`}>
      {fill ? (
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName || "object-top"}`}
        />
      ) : (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          className={`h-auto w-full ${imgClassName}`}
        />
      )}
    </div>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-line ${className}`} />;
}

/** Renders structured data. `<` is escaped to prevent script injection. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Page section with consistent spacing; tone "white" uses the lighter cream for rhythm. */
export function Section({
  id,
  labelledBy,
  tone = "paper",
  className = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: "paper" | "white";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={tone === "white" ? "bg-cream" : ""}>
      <div className={`container-x section ${className}`}>{children}</div>
    </section>
  );
}
