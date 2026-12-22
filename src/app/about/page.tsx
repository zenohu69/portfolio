import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { editorProfile } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Editing philosophy, selected experience, specialties, and post-production workflow.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      {/* Human Introduction + Portrait */}
      <section className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="animate-fade-up lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            About &amp; Craft
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-ivory sm:text-6xl">
            Quiet rooms, honest assemblies, and a deep respect for time.
          </h1>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-stone sm:text-[1.0625rem]">
            {editorProfile.aboutIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="primary">
              <Link href="/contact">
                Let&apos;s work together
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/work">Browse selected work</Link>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up-delay-1 lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ivory/[0.1] bg-charcoal shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
            <Image
              src={assetPath(editorProfile.portrait.src)}
              alt={editorProfile.portrait.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs tracking-[0.06em] text-stone">
            {editorProfile.name} · {editorProfile.location}
          </p>
        </div>
      </section>

      {/* Editing Philosophy */}
      <section
        aria-labelledby="philosophy-heading"
        className="mt-24 border-t border-ivory/[0.08] pt-14 sm:mt-28 sm:pt-16"
      >
        <p className="text-xs uppercase tracking-[0.18em] text-gold">
          Editing Philosophy
        </p>
        <h2
          id="philosophy-heading"
          className="mt-2 font-serif text-3xl font-normal text-ivory sm:text-4xl"
        >
          Three principles in the suite
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {editorProfile.philosophy.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-ivory/[0.09] bg-charcoal p-7"
            >
              <span className="font-mono text-xs text-gold">{item.number}</span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-ivory">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Experience Ledger */}
      <section
        aria-labelledby="credits-heading"
        className="mt-24 border-t border-ivory/[0.08] pt-14 sm:mt-28 sm:pt-16"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">
              Selected Credits (Sample Structure)
            </p>
            <h2
              id="credits-heading"
              className="mt-2 font-serif text-3xl font-normal text-ivory sm:text-4xl"
            >
              Recent Productions
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-stone">
            Sample credit ledger populated for layout clarity. Replace entries
            with verified credits in{" "}
            <code className="text-ivory/90">src/data/portfolio.ts</code>.
          </p>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ivory/15 text-[11px] uppercase tracking-[0.16em] text-stone">
                <th className="py-3.5 pr-4 font-normal">Year</th>
                <th className="py-3.5 pr-4 font-normal">Project</th>
                <th className="py-3.5 pr-4 font-normal">Format</th>
                <th className="py-3.5 pr-4 font-normal">Role</th>
                <th className="py-3.5 font-normal text-right">Production</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory/[0.08]">
              {editorProfile.selectedExperience.map((entry) => (
                <tr
                  key={`${entry.year}-${entry.project}`}
                  className="transition-colors hover:bg-charcoal/70"
                >
                  <td className="py-4 pr-4 font-mono text-xs text-stone">
                    {entry.year}
                  </td>
                  <td className="py-4 pr-4 font-serif text-lg text-ivory">
                    {entry.project}
                  </td>
                  <td className="py-4 pr-4 text-xs uppercase tracking-[0.12em] text-gold">
                    {entry.category}
                  </td>
                  <td className="py-4 pr-4 text-ivory/90">{entry.role}</td>
                  <td className="py-4 text-right text-stone">
                    {entry.production}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Focused Tools & Specialties */}
      <section
        aria-labelledby="tools-heading"
        className="mt-24 grid gap-8 border-t border-ivory/[0.08] pt-14 md:grid-cols-2 sm:mt-28 sm:pt-16"
      >
        <div className="rounded-2xl border border-ivory/[0.09] bg-charcoal p-7 sm:p-9">
          <h2
            id="tools-heading"
            className="text-xs uppercase tracking-[0.18em] text-gold"
          >
            Specialties
          </h2>
          <ul className="mt-5 space-y-3 text-base text-ivory">
            {editorProfile.specialties.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-b border-ivory/[0.07] pb-3 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ivory/[0.09] bg-charcoal p-7 sm:p-9">
          <h2 className="text-xs uppercase tracking-[0.18em] text-gold">
            Suite &amp; Tools
          </h2>
          <ul className="mt-5 space-y-3 text-base text-ivory">
            {editorProfile.tools.map((tool) => (
              <li
                key={tool}
                className="flex items-center gap-3 border-b border-ivory/[0.07] pb-3 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-ivory/40"
                />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
