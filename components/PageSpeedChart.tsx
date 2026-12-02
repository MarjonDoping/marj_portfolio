"use client";

import Link from "next/link";
import { useState } from "react";

type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number };
export type SpeedRow = { slug: string; name: string; desktop: Scores; mobile: Scores };
type Mode = "desktop" | "mobile";

const ease = "ease-[cubic-bezier(0.32,0.72,0,1)]";
const ticks = [0, 50, 90, 100];

/** Hairline, solid, recessive gridlines at the PageSpeed thresholds. */
function Gridlines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-10 left-0">
      {ticks.map((t) => (
        <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: `${t}%` }} />
      ))}
    </div>
  );
}

/**
 * Horizontal bar chart of measured Lighthouse performance per client site.
 * Single series → no legend; value labels at the bar tips; hover/focus
 * tooltip shows all four category scores; a table view carries every value.
 */
export function PageSpeedChart({ rows, caption }: { rows: SpeedRow[]; caption: string }) {
  const [mode, setMode] = useState<Mode>("desktop");
  const [hover, setHover] = useState<string | null>(null);
  const sorted = [...rows].sort((a, b) => b[mode].performance - a[mode].performance);

  return (
    <figure className="rounded-md border border-line bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
        <figcaption>
          <span className="font-medium">Performance score by client site</span>
          <span className="mono ml-3 text-muted">Lighthouse · 0–100</span>
        </figcaption>
        <div role="radiogroup" aria-label="Device" className="flex rounded-full border border-line p-0.5">
          {(["desktop", "mobile"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className="min-h-9 rounded-full px-4 text-sm capitalize transition-colors aria-checked:bg-ink aria-checked:text-white"
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-6 pb-4">
        {/* Plot: label column + bar track */}
        <div className="relative grid grid-cols-[minmax(7rem,11rem)_1fr] gap-x-4">
          {sorted.map((r) => {
            const s = r[mode];
            const active = hover === r.slug;
            return (
              <div key={r.slug} className="contents">
                <Link
                  href={`/work/${r.slug}`}
                  className="flex min-h-11 items-center truncate py-1 text-sm hover:text-accent-ink"
                  onMouseEnter={() => setHover(r.slug)}
                  onMouseLeave={() => setHover(null)}
                >
                  {r.name}
                </Link>
                <div
                  tabIndex={0}
                  aria-label={`${r.name}: performance ${s.performance}, accessibility ${s.accessibility}, best practices ${s.bestPractices}, SEO ${s.seo}`}
                  onMouseEnter={() => setHover(r.slug)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(r.slug)}
                  onBlur={() => setHover(null)}
                  className="relative flex min-h-11 items-center pr-10 outline-none"
                >
                  <Gridlines />
                  <div className="relative h-4 w-full">
                    <div
                      className={`absolute inset-y-0 left-0 rounded-r-[4px] bg-accent-strong transition-[width,opacity] duration-700 ${ease} ${
                        hover && !active ? "opacity-40" : "opacity-100"
                      }`}
                      style={{ width: `${s.performance}%` }}
                    />
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 pl-2 text-sm font-medium tabular-nums transition-[left] duration-700 ${ease}`}
                      style={{ left: `${s.performance}%` }}
                    >
                      {s.performance}
                    </span>
                  </div>
                  {active && (
                    <div
                      role="tooltip"
                      className="absolute top-full z-20 mt-1 w-56 rounded-md border border-line bg-white p-3 text-sm shadow-[0_12px_30px_-12px_rgb(17_17_17/0.3)]"
                      style={{ left: `min(${s.performance}%, calc(100% - 14rem))` }}
                    >
                      <p className="font-medium">{r.name}</p>
                      <p className="mono mt-0.5 text-[0.625rem] text-muted">{mode}</p>
                      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                        <dt className="text-muted">Performance</dt>
                        <dd className="text-right tabular-nums">{s.performance}</dd>
                        <dt className="text-muted">Accessibility</dt>
                        <dd className="text-right tabular-nums">{s.accessibility}</dd>
                        <dt className="text-muted">Best practices</dt>
                        <dd className="text-right tabular-nums">{s.bestPractices}</dd>
                        <dt className="text-muted">SEO</dt>
                        <dd className="text-right tabular-nums">{s.seo}</dd>
                      </dl>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Axis */}
          <div aria-hidden="true" />
          <div aria-hidden="true" className="relative mr-10 h-6">
            {ticks.map((t) => (
              <span key={t} className="mono absolute top-1.5 -translate-x-1/2 text-[0.625rem] text-muted" style={{ left: `${t}%` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
        <p className="mono text-[0.625rem] text-muted">{caption}</p>
        <details className="group text-sm">
          <summary className="cursor-pointer underline decoration-line underline-offset-4 hover:decoration-accent">View as table</summary>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm tabular-nums">
              <thead className="mono text-[0.625rem] text-muted">
                <tr>
                  <th className="py-2 pr-3 font-normal">Site</th>
                  <th className="py-2 pr-3 font-normal">Perf · desktop</th>
                  <th className="py-2 pr-3 font-normal">Perf · mobile</th>
                  <th className="py-2 pr-3 font-normal">Accessibility</th>
                  <th className="py-2 pr-3 font-normal">Best practices</th>
                  <th className="py-2 font-normal">SEO</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.slug} className="border-t border-line">
                    <td className="py-2 pr-3">{r.name}</td>
                    <td className="py-2 pr-3">{r.desktop.performance}</td>
                    <td className="py-2 pr-3">{r.mobile.performance}</td>
                    <td className="py-2 pr-3">{r.desktop.accessibility}</td>
                    <td className="py-2 pr-3">{r.desktop.bestPractices}</td>
                    <td className="py-2">{r.desktop.seo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </figure>
  );
}
