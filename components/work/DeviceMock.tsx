import Image from "next/image";
import type { Project, Shot } from "@/content/projects";

export const findShot = (p: Project, kind: "desktop" | "mobile" | "full"): Shot | undefined =>
  p.gallery?.find((g) => g.src.endsWith(`-${kind}.webp`));

/**
 * A project shown as a desktop browser + phone on the soft blue panel used
 * across the site. Falls back to the cover image in a browser frame.
 */
export function DeviceMock({
  project,
  priority,
  className = "",
  sizes = "(min-width: 1024px) 45vw, 92vw",
}: {
  project: Project;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const desktop = findShot(project, "desktop") ?? project.cover;
  const mobile = findShot(project, "mobile");
  const coverOnly = !findShot(project, "desktop");

  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#e4eef8_0%,#b9d6f1_60%,#8dbbe6_100%)] ${className}`}>
      <div className="relative aspect-[16/11]">
        <div
          className={`absolute overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-24px_rgb(11_35_64/0.55)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 ${
            mobile ? "top-[10%] left-[6%] w-[76%]" : "top-[9%] left-[8%] w-[84%]"
          }`}
        >
          <div aria-hidden="true" className="flex gap-1.5 border-b border-line bg-[#f4f6f8] px-3 py-2">
            <span className="size-2 rounded-full bg-[#d5dbe3]" />
            <span className="size-2 rounded-full bg-[#d5dbe3]" />
            <span className="size-2 rounded-full bg-[#d5dbe3]" />
          </div>
          <div className={`relative ${coverOnly ? "aspect-[16/10.4]" : "aspect-[16/10]"}`}>
            <Image src={desktop.src} alt={desktop.alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
          </div>
        </div>
        {mobile && (
          <div className="absolute right-[6%] bottom-[7%] w-[21%] overflow-hidden rounded-[1.2rem] border-[5px] border-navy-900 bg-navy-900 shadow-[0_30px_60px_-20px_rgb(11_35_64/0.65)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-2">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[0.8rem]">
              <Image src={mobile.src} alt={mobile.alt} fill sizes="(min-width: 1024px) 10vw, 20vw" className="object-cover object-top" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
