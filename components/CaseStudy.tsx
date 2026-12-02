import type { Shot } from "@/content/projects";
import { Screenshot } from "./ui";

const isFullPage = (s: Shot) => s.height > s.width * 2.6;
const isPhone = (s: Shot) => !isFullPage(s) && s.height > s.width * 1.8;

function Caption({ shot }: { shot: Shot }) {
  return shot.caption ? <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption> : null;
}

/**
 * Case-study gallery. Full-length pages scroll inside a frame, phone
 * screenshots render at phone size, everything else at full width.
 */
export function CaseStudyGallery({ shots }: { shots: Shot[] }) {
  const full = shots.filter(isFullPage);
  const rest = shots.filter((s) => !isFullPage(s));

  const renderShot = (shot: Shot) =>
    isPhone(shot) ? (
      <figure key={shot.src}>
        <div className="flex justify-center rounded-md bg-[#ECECE8] px-6 py-10">
          <div className="w-full max-w-[17rem] overflow-hidden rounded-[1.75rem] border-[6px] border-ink">
            <Screenshot shot={shot} sizes="272px" className="!rounded-none !border-0" />
          </div>
        </div>
        <Caption shot={shot} />
      </figure>
    ) : (
      <figure key={shot.src}>
        <Screenshot shot={shot} sizes="(min-width: 768px) 42vw, 100vw" />
        <Caption shot={shot} />
      </figure>
    );

  if (!full.length) return <div className="grid gap-10 md:grid-cols-2 md:gap-8">{rest.map(renderShot)}</div>;

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-8">
      {full.map((shot) => (
        <figure key={shot.src} className="md:col-span-7">
          <div
            tabIndex={0}
            role="region"
            aria-label={`${shot.caption ?? shot.alt} (scrollable)`}
            className="max-h-[52rem] overflow-y-auto rounded-md border border-line"
          >
            <Screenshot shot={shot} sizes="(min-width: 768px) 58vw, 100vw" className="!rounded-none !border-0" />
          </div>
          <Caption shot={shot} />
        </figure>
      ))}
      <div className="grid content-start gap-10 md:col-span-5">{rest.map(renderShot)}</div>
    </div>
  );
}
