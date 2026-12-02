import { isPlaceholder } from "./ui";

/**
 * Large number + label. Placeholder values ("[ADD …]") render as a
 * dashed tag instead of a big number, so unverified stats never look real.
 */
export function Metric({ value, label }: { value: string; label: string }) {
  const pending = isPlaceholder(value);
  return (
    <div className="flex flex-col justify-between gap-6 border-t border-ink pt-5 md:min-h-[14rem]">
      {pending ? (
        <p className="pt-2">
          <span className="placeholder">{value}</span>
        </p>
      ) : (
        <p className="text-[clamp(3.5rem,2.5rem+4vw,6.5rem)] leading-none font-medium tracking-[-0.045em]">
          {value.replace(/\+$/, "")}
          {value.endsWith("+") && <span className="text-accent">+</span>}
        </p>
      )}
      <p className="max-w-[16rem] text-muted">{label}</p>
    </div>
  );
}
