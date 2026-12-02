import pagespeed from "@/content/pagespeed.json";

type Scores = {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcp: number;
  fcp: number;
  tbt: number;
  cls: number;
  speedIndex: number;
  runs: number;
};

const sites = pagespeed.sites as Record<string, { mobile?: Scores; desktop?: Scores }>;

export const getPageSpeed = (key?: string) => (key ? sites[key] : undefined);
export const pagespeedMeta = { measuredOn: pagespeed.measuredOn, tool: pagespeed.tool };

/** PageSpeed / Lighthouse bands: 90–100 good, 50–89 needs improvement, 0–49 poor. */
function band(score: number) {
  if (score >= 90) return { label: "Good", stroke: "stroke-[#0c7a43]", text: "text-[#0c7a43]" };
  if (score >= 50) return { label: "Needs work", stroke: "stroke-[#b84a00]", text: "text-[#b84a00]" };
  return { label: "Poor", stroke: "stroke-[#c0262d]", text: "text-[#c0262d]" };
}

function Gauge({ label, score }: { label: string; score: number }) {
  const b = band(score);
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative size-16">
        <svg viewBox="0 0 64 64" className="size-16 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r={r} fill="none" strokeWidth="5" className="stroke-line" />
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${(score / 100) * c} ${c}`}
            className={b.stroke}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center text-lg font-medium tabular-nums ${b.text}`}>
          {score}
        </span>
      </div>
      <p className="mt-2 text-sm">{label}</p>
      <p className="sr-only">
        {label}: {score} out of 100 ({b.label})
      </p>
    </div>
  );
}

/** Core Web Vitals lab thresholds (good / needs improvement). */
const vitals = [
  { key: "lcp", label: "Largest Contentful Paint", unit: "s", good: 2.5, poor: 4 },
  { key: "tbt", label: "Total Blocking Time", unit: "ms", good: 200, poor: 600 },
  { key: "cls", label: "Cumulative Layout Shift", unit: "", good: 0.1, poor: 0.25 },
] as const;

function Strategy({ title, s }: { title: string; s: Scores }) {
  return (
    <div className="border-t border-ink pt-5">
      <h3 className="label-plain">{title}</h3>
      <div className="mt-6 grid grid-cols-4 gap-2">
        <Gauge label="Performance" score={s.performance} />
        <Gauge label="Accessibility" score={s.accessibility} />
        <Gauge label="Best Practices" score={s.bestPractices} />
        <Gauge label="SEO" score={s.seo} />
      </div>
      <dl className="mt-8 border-t border-line text-[0.9375rem]">
        {vitals.map((v) => {
          const value = s[v.key];
          const status = value <= v.good ? "Good" : value <= v.poor ? "Needs work" : "Poor";
          return (
            <div key={v.key} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <dt className="text-muted">{v.label}</dt>
              <dd className="tabular-nums">
                {value}
                {v.unit && ` ${v.unit}`} <span className="text-sm text-muted">· {status}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/** Measured Lighthouse (PageSpeed) scores for a live site, mobile + desktop. */
export function PageSpeedScores({ siteKey }: { siteKey: string }) {
  const data = sites[siteKey];
  if (!data?.mobile && !data?.desktop) return null;
  return (
    <div>
      <div className="grid gap-10 md:grid-cols-2 md:gap-8">
        {data.mobile && <Strategy title="Mobile" s={data.mobile} />}
        {data.desktop && <Strategy title="Desktop" s={data.desktop} />}
      </div>
      <p className="mt-6 max-w-[44rem] text-sm text-muted">
        Measured with {pagespeed.tool} — the engine behind Google PageSpeed Insights — on the live homepage on{" "}
        {new Date(`${pagespeed.measuredOn}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.
        Lab results; live sites keep changing after launch.
      </p>
    </div>
  );
}
