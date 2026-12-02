/** Tiny line-drawn UI sketches — decorative, they echo what each service produces. */
export function Sketch({ kind }: { kind: "design" | "build" | "optimize" }) {
  const stroke = "stroke-ink/70";
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" className={`h-24 w-full fill-none ${stroke}`} strokeWidth="1.2">
      <rect x="1" y="1" width="158" height="98" rx="4" className="fill-white" />
      <line x1="1" y1="14" x2="159" y2="14" />
      {kind === "design" && (
        <>
          <rect x="12" y="26" width="64" height="8" rx="1.5" className="fill-ink/80 stroke-none" />
          <rect x="12" y="40" width="52" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="12" y="48" width="58" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="12" y="62" width="30" height="10" rx="5" className="fill-accent stroke-none" />
          <rect x="88" y="24" width="60" height="62" rx="3" strokeDasharray="3 3" />
          <path d="M100 74 L114 56 L124 66 L132 58 L140 74 Z" className="fill-ink/10" />
        </>
      )}
      {kind === "build" && (
        <>
          <rect x="12" y="24" width="136" height="16" rx="2" />
          <rect x="12" y="46" width="64" height="40" rx="2" />
          <rect x="84" y="46" width="64" height="40" rx="2" />
          <path d="M28 66 l-6 -5 l6 -5 M44 56 l6 5 l-6 5 M38 54 l-6 14" className="stroke-accent" strokeWidth="1.6" />
          <rect x="94" y="56" width="44" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="94" y="64" width="34" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="94" y="74" width="20" height="6" rx="3" className="fill-accent stroke-none" />
        </>
      )}
      {kind === "optimize" && (
        <>
          <path d="M30 80 A 30 30 0 0 1 90 80" strokeWidth="6" className="stroke-line" />
          <path d="M30 80 A 30 30 0 0 1 88 72" strokeWidth="6" className="stroke-accent" strokeLinecap="round" />
          <rect x="104" y="30" width="44" height="6" rx="1" className="fill-ink/80 stroke-none" />
          <rect x="104" y="44" width="36" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="104" y="54" width="40" height="4" rx="1" className="fill-ink/25 stroke-none" />
          <rect x="104" y="64" width="28" height="4" rx="1" className="fill-ink/25 stroke-none" />
        </>
      )}
    </svg>
  );
}
