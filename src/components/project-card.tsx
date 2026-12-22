import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featuredLead?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  featuredLead = false,
  priority = false,
}: ProjectCardProps) {
  return (
    <article className="group">
      <Link
        href={`/work/${project.slug}`}
        className="block rounded-2xl transition-transform duration-200 active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        aria-label={`View case study: ${project.title} (${project.category}, ${project.year})`}
      >
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-2xl border border-ivory/[0.09] bg-charcoal transition-colors duration-300 group-hover:border-gold/45",
            featuredLead ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[16/10]"
          )}
        >
          <Image
            src={assetPath(project.thumbnail.src)}
            alt={project.thumbnail.alt}
            fill
            priority={priority}
            sizes={
              featuredLead
                ? "(max-width: 768px) 100vw, (max-width: 1320px) 92vw, 1224px"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-35"
          />

          <div className="pointer-events-none absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/70 text-ivory opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:border-gold/70 group-hover:text-gold group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs uppercase tracking-[0.15em] text-stone">
              <span className="text-gold">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.runtime}</span>
            </div>
            <h3
              className={cn(
                "mt-2 font-serif font-normal tracking-[-0.015em] text-ivory transition-colors duration-300 group-hover:text-gold",
                featuredLead ? "text-2xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"
              )}
            >
              {project.title}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-stone">
              {project.subtitle}
            </p>
          </div>

          <p className="shrink-0 text-xs tracking-[0.04em] text-stone sm:text-right">
            {project.role}
          </p>
        </div>
      </Link>
    </article>
  );
}
