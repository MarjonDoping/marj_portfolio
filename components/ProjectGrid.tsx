"use client";

import { useState } from "react";
import type { Category, Project } from "@/content/projects";
import { ProjectTile } from "./ProjectCard";

const order: Category[] = ["Web Design", "WordPress", "Webflow", "UI/UX", "Landing Pages"];

/**
 * Filterable project grid. Only categories that have projects are shown,
 * so a filter never leads to an empty state.
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | Category>("All");
  const filters = ["All" as const, ...order.filter((c) => projects.some((p) => p.categories.includes(c)))];
  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className="group min-h-11 rounded-full bg-white px-4 text-[0.9375rem] font-medium text-navy shadow-[0_1px_2px_rgb(10_42_74/0.08)] transition-colors hover:bg-pale aria-pressed:bg-navy-900 aria-pressed:text-white"
          >
            {f}
            <span className="ml-1.5 text-xs text-muted group-aria-pressed:text-white/85">
              {f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectTile project={project} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" headingLevel="h3" />
          </li>
        ))}
      </ul>
    </div>
  );
}
