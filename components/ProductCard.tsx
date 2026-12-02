import Link from "next/link";
import type { Article, Product } from "@/content/resources";
import { Arrow, Value } from "./ui";

const tones = {
  paper: "bg-white text-ink",
  ink: "bg-ink text-white",
  stone: "bg-[#ECECE8] text-ink",
} as const;

/**
 * Typographic product cover — a designed preview, not a fake mockup.
 * Swap for a real preview image when the product exists.
 */
function ProductCover({ product }: { product: Product }) {
  return (
    <div className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-md border border-line p-6 ${tones[product.tone]}`}>
      <p className="flex items-center gap-2 text-xs tracking-[0.08em] uppercase">
        <span aria-hidden="true" className="size-2 bg-accent" />
        <span className="opacity-70">{product.format.split("·")[0].trim()}</span>
      </p>
      <div>
        <p className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-[1.05] font-medium tracking-[-0.03em]">{product.name}</p>
        <div aria-hidden="true" className="mt-6 grid gap-1.5 opacity-40">
          {["w-[80%]", "w-[64%]", "w-[72%]"].map((w) => (
            <span key={w} className="flex items-center gap-2">
              <span className="size-2.5 rounded-[2px] border border-current" />
              <span className={`h-px bg-current ${w}`} />
            </span>
          ))}
        </div>
      </div>
      <p className="text-xs opacity-70">Marjon Doping</p>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const available = product.status === "available" && product.href;
  return (
    <article className="group reveal">
      <ProductCover product={product} />
      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="text-h4">{product.name}</h3>
        <p className="flex-none pt-1 text-sm">
          {available ? <Value value={product.price} /> : <span className="text-muted">Coming soon</span>}
        </p>
      </div>
      <p className="mt-2 text-[0.9375rem] text-muted">{product.description}</p>
      <p className="mt-3 text-sm">{product.format}</p>
      {available ? (
        <a href={product.href} className="link-arrow mt-5" target="_blank" rel="noopener noreferrer">
          Get the {product.name.toLowerCase()} <Arrow />
        </a>
      ) : (
        <Link href="/resources#updates" className="link-arrow mt-5">
          Notify me <Arrow />
          <span className="sr-only"> when {product.name} is available</span>
        </Link>
      )}
    </article>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  const live = Boolean(article.published && article.body);
  const inner = (
    <>
      <p className="label-plain">{article.topic}</p>
      <h3 className="text-h4 mt-3 transition-colors group-hover:text-accent-ink">{article.title}</h3>
      <p className="mt-2 text-[0.9375rem] text-muted">{article.excerpt}</p>
      <p className="mt-4 text-sm">
        {live ? (
          <>
            {article.readingTime} <Arrow />
          </>
        ) : (
          <span className="text-muted">Coming soon</span>
        )}
      </p>
    </>
  );
  return (
    <article className="border-t border-line py-6 reveal">
      {live ? (
        <Link href={`/resources/${article.slug}`} className="group block">
          {inner}
        </Link>
      ) : (
        <div>{inner}</div>
      )}
    </article>
  );
}
