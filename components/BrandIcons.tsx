/** Upwork logo mark (Simple Icons, CC0) in Upwork green. */
export function UpworkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="#14A800">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

/** Google “G” in its four brand colours — marks the PageSpeed score as Google’s. */
export function GoogleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

/** Award: two laurel branches (public/brand/laurel-branch.svg) framing a value. */
export function LaurelAward({ value, label, size = "md", className = "" }: { value: string; label: string; size?: "md" | "sm"; className?: string }) {
  const sm = size === "sm";
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <div className={`flex items-center ${sm ? "gap-1" : "gap-1.5"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- small decorative SVG */}
        <img src="/brand/laurel-branch.svg" alt="" aria-hidden="true" width={190} height={400} className={`${sm ? "h-9" : "h-14"} w-auto`} />
        <span className={`${sm ? "text-[1.5rem]" : "text-[2.125rem]"} leading-none font-semibold tracking-tight text-navy`}>{value}</span>
        {/* eslint-disable-next-line @next/next/no-img-element -- small decorative SVG */}
        <img src="/brand/laurel-branch.svg" alt="" aria-hidden="true" width={190} height={400} className={`${sm ? "h-9" : "h-14"} w-auto -scale-x-100`} />
      </div>
      <span className={`${sm ? "mt-1 text-[0.625rem]" : "mt-2 text-[0.6875rem]"} leading-tight font-semibold tracking-[0.12em] text-navy uppercase`}>{label}</span>
    </div>
  );
}
