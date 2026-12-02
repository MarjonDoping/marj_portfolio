import { intro } from "@/content/intro";
import { ToolIcon, toolNames } from "./ToolIcons";

/** Short bio, reused on the About page. */
export const bio = [intro.whoIAm, intro.approach, intro.help, intro.location];

/** Tools grid — design tool style tiles with brand marks. */
export function ToolsGrid() {
  return (
    <ul className="grid grid-cols-4 border-t border-l border-line sm:grid-cols-8">
      {toolNames.map((t) => (
        <li key={t} className="flex aspect-square flex-col items-center justify-center gap-3 border-r border-b border-line bg-white p-3">
          <ToolIcon name={t} className="size-7 text-ink/80" />
          <span className="mono text-center text-[0.625rem] text-muted">{t}</span>
        </li>
      ))}
    </ul>
  );
}
