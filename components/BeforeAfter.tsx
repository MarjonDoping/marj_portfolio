import type { Shot } from "@/content/projects";
import { Screenshot } from "./ui";

type Props = {
  before: Shot;
  after: Shot;
  changes: { title: string; text: string }[];
};

/**
 * Before → After comparison with an explanation of what changed.
 * Side by side on desktop, stacked on mobile. No JS.
 */
export function BeforeAfter({ before, after, changes }: Props) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="grid gap-6 sm:grid-cols-[2fr_3fr] sm:items-start lg:col-span-8">
        <figure className="reveal">
          <figcaption className="label-plain mb-3 flex items-center gap-2">
            <span aria-hidden="true" className="size-2 rounded-full border border-muted" />
            Before
          </figcaption>
          <div className="relative aspect-[4/3]">
            <Screenshot shot={before} fill sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 100vw" className="absolute inset-0 opacity-90" />
          </div>
        </figure>
        <figure className="reveal">
          <figcaption className="label mb-3">After</figcaption>
          <div className="relative aspect-[4/3]">
            <Screenshot shot={after} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 100vw" className="absolute inset-0" />
          </div>
        </figure>
      </div>

      <div className="lg:col-span-4">
        <h3 className="text-h4">What changed?</h3>
        <ol className="mt-6 border-t border-line">
          {changes.map((c, i) => (
            <li key={c.title} className="grid grid-cols-[2rem_1fr] gap-x-2 border-b border-line py-4 reveal">
              <span className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
