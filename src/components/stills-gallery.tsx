"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { ProjectGalleryStill } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface StillsGalleryProps {
  projectTitle: string;
  stills: ProjectGalleryStill[];
}

export function StillsGallery({ projectTitle, stills }: StillsGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);

  const selectedStill =
    selectedIndex !== null ? stills[selectedIndex] ?? null : null;

  const goPrevious = React.useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + stills.length) % stills.length
    );
  }, [stills.length]);

  const goNext = React.useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % stills.length
    );
  }, [stills.length]);

  React.useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrevious();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, goNext, goPrevious]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {stills.map((still, index) => {
          const isCinemaWide = still.aspect === "cinema" || index === 0;
          return (
            <figure
              key={`${still.src}-${index}`}
              className={cn(isCinemaWide ? "md:col-span-2" : "")}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Inspect frame ${index + 1} from ${projectTitle} in full view`}
                className="group relative block w-full overflow-hidden rounded-2xl border border-ivory/[0.09] bg-charcoal text-left transition-colors duration-300 hover:border-gold/50 cursor-pointer"
              >
                <div
                  className={cn(
                    "relative w-full",
                    isCinemaWide ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
                  )}
                >
                  <Image
                    src={assetPath(still.src)}
                    alt={still.alt}
                    fill
                    sizes={
                      isCinemaWide
                        ? "(max-width: 768px) 100vw, 1224px"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/75 text-ivory opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs leading-relaxed text-stone">
                <span>{still.caption}</span>
                <span className="shrink-0 font-mono text-[11px] text-stone/70">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(stills.length).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent>
          {selectedStill ? (
            <div>
              <div className="pr-12">
                <DialogTitle>{projectTitle}</DialogTitle>
                <DialogDescription className="mt-1">
                  {selectedStill.caption}
                </DialogDescription>
              </div>

              <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-xl border border-ivory/10 bg-obsidian">
                <Image
                  src={assetPath(selectedStill.src)}
                  alt={selectedStill.alt}
                  fill
                  sizes="(max-width: 1120px) 94vw, 1080px"
                  className="object-cover"
                />
              </div>

              {stills.length > 1 ? (
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-stone">
                    Frame {String((selectedIndex ?? 0) + 1).padStart(2, "0")} of{" "}
                    {String(stills.length).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrevious}
                      aria-label="Previous still"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next still"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
