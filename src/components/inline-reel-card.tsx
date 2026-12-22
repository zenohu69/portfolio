"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

interface InlineReelCardProps {
  reel: Project;
}

export function InlineReelCard({ reel }: InlineReelCardProps) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);

  if (!reel.video) return null;

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-ivory/[0.09] bg-charcoal transition-colors duration-300 group-hover:border-gold/50">
        <video
          ref={videoRef}
          className="h-full w-full cursor-pointer object-cover"
          poster={assetPath(reel.video.poster)}
          preload="none"
          playsInline
          loop
          muted={isMuted}
          aria-label={`${reel.title} — ${reel.thumbnail.alt}`}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={() => void togglePlay()}
        >
          <source src={assetPath(reel.video.src)} type="video/mp4" />
          <track
            kind="captions"
            src={assetPath(reel.video.captionsSrc)}
            srcLang="en"
            label="English captions"
          />
        </video>

        {!isPlaying ? (
          <div
            aria-hidden="true"
            className="cinema-vignette pointer-events-none absolute inset-0"
          />
        ) : null}

        {/* Center Play button when paused */}
        {!isPlaying ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={`Play ${reel.title}`}
              className="pointer-events-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/70 bg-obsidian/75 text-gold backdrop-blur-md transition-transform duration-300 hover:scale-105 hover:bg-gold hover:text-obsidian active:scale-95 cursor-pointer"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {/* Top-right compact playback controls when playing */}
        <div className="absolute right-3 top-3 flex items-center gap-2">
          {isPlaying ? (
            <>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
                aria-pressed={!isMuted}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/80 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => void togglePlay()}
                aria-label={`Pause ${reel.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-obsidian/80 text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-obsidian cursor-pointer"
              >
                <Pause className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <span className="rounded-full border border-ivory/15 bg-obsidian/75 px-3 py-1 font-mono text-[11px] tracking-[0.08em] text-ivory/90 backdrop-blur-md">
              {reel.runtime} · MP4
            </span>
          )}
        </div>

        {/* Bottom gradient caption when paused */}
        {!isPlaying ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
              {reel.role} · 9:16
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-normal text-ivory">
              {reel.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ivory/80">
              {reel.subtitle}
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
        <button
          type="button"
          onClick={() => void togglePlay()}
          className="text-xs font-medium tracking-[0.06em] uppercase text-gold transition-colors hover:text-ivory cursor-pointer"
        >
          {isPlaying ? "Pause reel" : "Play reel"}
        </button>

        <Link
          href={`/work/${reel.slug}`}
          className="inline-flex items-center gap-1 text-xs text-stone transition-colors hover:text-gold"
        >
          <span>Case study</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
