import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  editorProfile,
  projects,
  showreelConfig,
} from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { CinemaVideoPlayer } from "@/components/cinema-video-player";
import { InlineReelCard } from "@/components/inline-reel-card";
import { ProjectCard } from "@/components/project-card";

export default function HomePage() {
  const motionReels = projects.filter(
    (project) => project.category === "Motion Graphics"
  );
  const featuredProjects = projects.filter(
    (project) => project.featured && project.category !== "Motion Graphics"
  );
  const [leadProject, ...secondaryFeatured] = featuredProjects;

  return (
    <div>
      {/* First Screen: Concise Positioning + Immediate Cinematic Reel */}
      <section className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="animate-fade-up lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-stone">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gold"
              />
              <span>{editorProfile.availability}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-[4.25rem]">
              {editorProfile.positioningHeadline}
            </h1>
          </div>

          <div className="animate-fade-up-delay-1 lg:col-span-4 lg:pb-1">
            <p className="text-base leading-relaxed text-stone">
              {editorProfile.positioningLead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" variant="primary">
                <Link href="/contact">
                  Let&apos;s work together
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="secondary">
                <a href="#selected-work">
                  Selected work
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Central Showreel Frame */}
        <div className="animate-fade-up-delay-2 mt-10 sm:mt-12">
          <CinemaVideoPlayer
            src={showreelConfig.videoSrc}
            poster={showreelConfig.posterSrc}
            posterAlt={showreelConfig.posterAlt}
            captionsSrc={showreelConfig.captionsSrc}
            title={showreelConfig.title}
            subtitle={showreelConfig.subtitle}
            durationLabel={showreelConfig.durationLabel}
            transcript={showreelConfig.transcript}
          />
        </div>
      </section>

      {/* Selected Work Showcase */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="mx-auto mt-24 max-w-[1320px] px-5 sm:mt-32 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col gap-4 border-b border-ivory/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">
              Curated Sequence
            </p>
            <h2
              id="selected-work-heading"
              className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ivory sm:text-5xl"
            >
              Selected Work
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 self-start text-sm text-stone transition-colors hover:text-gold sm:self-auto"
          >
            <span>Explore full archive ({projects.length})</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {leadProject ? (
          <div className="mt-10 sm:mt-12">
            <ProjectCard project={leadProject} featuredLead priority />
          </div>
        ) : null}

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:gap-x-10 lg:gap-y-16">
          {secondaryFeatured.map((project, index) => (
            <div
              key={project.slug}
              className={index === 2 ? "md:col-span-2" : ""}
            >
              <ProjectCard
                project={project}
                featuredLead={index === 2}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Motion Graphics Sample Reels (9:16 Vertical Cuts) */}
      {motionReels.length > 0 ? (
        <section
          aria-labelledby="motion-reels-heading"
          className="mx-auto mt-24 max-w-[1320px] px-5 sm:mt-32 sm:px-8 lg:px-12"
        >
          <div className="flex flex-col gap-4 border-b border-ivory/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                Vertical 9:16 Cuts · EditDNA Paced
              </p>
              <h2
                id="motion-reels-heading"
                className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-ivory sm:text-5xl"
              >
                Motion Graphics Reels
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 self-start text-sm text-stone transition-colors hover:text-gold sm:self-auto"
            >
              <span>Watch all reels in Work</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {motionReels.map((reel) => (
              <InlineReelCard key={reel.slug} reel={reel} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Point of View / Editorial Craft Section */}
      <section
        aria-labelledby="craft-heading"
        className="mx-auto mt-24 max-w-[1320px] px-5 sm:mt-32 sm:px-8 lg:px-12"
      >
        <div className="rounded-3xl border border-ivory/[0.09] bg-charcoal px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.18em] text-gold">
                Editorial Point of View
              </p>
              <h2
                id="craft-heading"
                className="mt-4 font-serif text-3xl font-normal leading-[1.18] tracking-[-0.02em] text-ivory sm:text-4xl"
              >
                &ldquo;{editorProfile.editorialStatement}&rdquo;
              </h2>

              <div className="mt-8">
                <Button asChild variant="secondary">
                  <Link href="/about">
                    About &amp; editing philosophy
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1 lg:gap-8 lg:pl-8">
              {editorProfile.philosophy.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-ivory/[0.09] pt-5 first:border-t-0 first:pt-0 sm:border-t-0 sm:border-l sm:pl-5 sm:pt-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6 lg:first:border-t-0 lg:first:pt-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-gold">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl font-normal text-ivory">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
