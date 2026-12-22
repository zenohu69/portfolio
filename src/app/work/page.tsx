import type { Metadata } from "next";
import { projects } from "@/data/portfolio";
import { WorkGalleryClient } from "@/components/work-gallery-client";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Curated archive of narrative shorts, observational documentaries, commercial films, and music performances.",
};

export default function WorkPage() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      <div className="max-w-3xl animate-fade-up">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">
          Curated Archive · Sample Portfolio
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-ivory sm:text-6xl">
          Selected Work
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone">
          Each piece below is a clearly identified sample case study arranged by
          format—highlighting editorial role, pacing notes, collaborators, and
          frame studies.
        </p>
      </div>

      <div className="mt-10 sm:mt-12">
        <WorkGalleryClient projects={projects} />
      </div>
    </section>
  );
}
