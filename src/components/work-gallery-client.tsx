"use client";

import * as React from "react";
import type { Project, ProjectCategory } from "@/data/portfolio";
import { projectCategories } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/lib/utils";

interface WorkGalleryClientProps {
  projects: Project[];
}

export function WorkGalleryClient({ projects }: WorkGalleryClientProps) {
  const [activeCategory, setActiveCategory] = React.useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects = React.useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const project of projects) {
      map[project.category] = (map[project.category] ?? 0) + 1;
    }
    return map;
  }, [projects]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter selected work by project type"
        className="flex flex-wrap items-center gap-2 border-y border-ivory/[0.08] py-4"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer",
                isActive
                  ? "border-gold bg-gold text-obsidian font-medium"
                  : "border-ivory/12 bg-charcoal text-stone hover:border-ivory/30 hover:text-ivory"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-[11px] tabular-nums",
                  isActive ? "text-obsidian/75" : "text-stone/70"
                )}
              >
                {counts[category] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"} in{" "}
        {activeCategory}.
      </p>

      <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
        {filteredProjects.map((project, index) => (
          <div
            key={project.slug}
            className={cn(
              activeCategory === "All" && index === 0 ? "md:col-span-2" : ""
            )}
          >
            <ProjectCard
              project={project}
              featuredLead={activeCategory === "All" && index === 0}
              priority={index < 2}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
