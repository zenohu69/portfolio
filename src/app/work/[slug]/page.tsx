import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { Button } from "@/components/ui/button";
import { CinemaVideoPlayer } from "@/components/cinema-video-player";
import { StillsGallery } from "@/components/stills-gallery";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.subtitle,
      images: [
        {
          url: assetPath(project.heroStill.src),
          width: 1408,
          height: 768,
          alt: project.heroStill.alt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12">
      {/* Back navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Selected Work
        </Link>

        {project.isSample ? (
          <span className="rounded-full border border-ivory/12 bg-charcoal px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-stone">
            Sample Case Study
          </span>
        ) : null}
      </div>

      {/* Editorial Header */}
      <header className="mt-8 max-w-4xl animate-fade-up">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-stone">
          <span className="text-gold">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.runtime}</span>
        </div>

        <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-[4.25rem]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone">
          {project.subtitle}
        </p>
      </header>

      {/* Hero Still or Embedded Sequence Player */}
      <div className="animate-fade-up-delay-1 mt-10">
        {project.video ? (
          <CinemaVideoPlayer
            src={project.video.src}
            poster={project.video.poster}
            posterAlt={project.heroStill.alt}
            captionsSrc={project.video.captionsSrc}
            title={`${project.title} — ${project.video.durationLabel}`}
            subtitle={`${project.role} · ${project.format}`}
            durationLabel={project.video.durationLabel}
            transcript={project.video.transcript}
            aspectRatio={project.video.aspectRatio}
          />
        ) : (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-ivory/[0.1] bg-charcoal shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:aspect-[21/10]">
            <Image
              src={assetPath(project.heroStill.src)}
              alt={project.heroStill.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1320px) 92vw, 1224px"
              className="object-cover"
            />
          </div>
        )}
      </div>

      {/* Metadata Strip */}
      <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-ivory/[0.08] py-7 sm:grid-cols-4">
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-stone">
            Role
          </dt>
          <dd className="mt-1.5 text-sm text-ivory">{project.role}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-stone">
            Project Type
          </dt>
          <dd className="mt-1.5 text-sm text-ivory">{project.category}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-stone">
            Runtime
          </dt>
          <dd className="mt-1.5 text-sm text-ivory">{project.runtime}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-[0.16em] text-stone">
            Format
          </dt>
          <dd className="mt-1.5 text-sm text-ivory">{project.format}</dd>
        </div>
      </dl>

      {/* Scannable Case Study Narrative + Collaborators */}
      <div className="mt-14 grid gap-14 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section aria-labelledby="context-heading">
            <h2
              id="context-heading"
              className="text-xs uppercase tracking-[0.18em] text-gold"
            >
              Project Context
            </h2>
            <p className="mt-4 font-serif text-2xl font-normal leading-[1.45] text-ivory sm:text-[1.65rem]">
              {project.context}
            </p>
            <p className="mt-5 text-base leading-relaxed text-stone">
              {project.editorialApproach}
            </p>
          </section>

          <section aria-labelledby="process-heading">
            <h2
              id="process-heading"
              className="text-xs uppercase tracking-[0.18em] text-gold"
            >
              Process Notes
            </h2>
            <div className="mt-6 space-y-4">
              {project.processNotes.map((note) => (
                <div
                  key={note.phase}
                  className="rounded-2xl border border-ivory/[0.08] bg-charcoal p-6 sm:p-7"
                >
                  <p className="font-mono text-xs tracking-[0.08em] text-gold">
                    {note.phase}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-ivory">
                    {note.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-ivory/[0.09] bg-charcoal p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-xs uppercase tracking-[0.18em] text-gold">
              Collaborators
            </h2>
            <p className="mt-2 text-xs text-stone">
              Sample credit slots — replace with verified production credits.
            </p>

            <dl className="mt-6 divide-y divide-ivory/[0.08]">
              {project.collaborators.map((collaborator) => (
                <div
                  key={`${collaborator.role}-${collaborator.name}`}
                  className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <dt className="text-xs uppercase tracking-[0.12em] text-stone">
                    {collaborator.role}
                  </dt>
                  <dd className="text-right text-sm text-ivory">
                    {collaborator.name}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-ivory/[0.08] pt-6">
              <p className="font-serif text-xl text-ivory">
                Planning a piece with a similar rhythm?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Share your schedule or rough cut stage to check suite
                availability.
              </p>
              <Button asChild variant="primary" className="mt-5 w-full">
                <Link href="/contact">
                  Let&apos;s work together
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Selected Frame Studies */}
      <section
        aria-labelledby="stills-heading"
        className="mt-20 border-t border-ivory/[0.08] pt-14 sm:mt-24 sm:pt-16"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">
              Frame Studies
            </p>
            <h2
              id="stills-heading"
              className="mt-2 font-serif text-3xl font-normal text-ivory sm:text-4xl"
            >
              Selected Stills
            </h2>
          </div>
          <p className="text-xs text-stone">
            Select any frame to inspect full-bleed (Esc or arrow keys supported).
          </p>
        </div>

        <StillsGallery projectTitle={project.title} stills={project.gallery} />
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent projects"
        className="mt-20 grid gap-4 border-t border-ivory/[0.08] pt-10 sm:grid-cols-2"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="group rounded-2xl border border-ivory/[0.08] bg-charcoal p-6 transition-colors hover:border-gold/45"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-stone">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous Project
          </span>
          <p className="mt-2 font-serif text-2xl text-ivory transition-colors group-hover:text-gold">
            {previous.title}
          </p>
          <p className="mt-1 text-xs text-stone">
            {previous.category} · {previous.year}
          </p>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group rounded-2xl border border-ivory/[0.08] bg-charcoal p-6 text-left transition-colors hover:border-gold/45 sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-stone sm:justify-end">
            Next Project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="mt-2 font-serif text-2xl text-ivory transition-colors group-hover:text-gold">
            {next.title}
          </p>
          <p className="mt-1 text-xs text-stone">
            {next.category} · {next.year}
          </p>
        </Link>
      </nav>
    </article>
  );
}
