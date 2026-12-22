"use client";

import * as React from "react";
import {
  Captions,
  ChevronDown,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { assetPath } from "@/lib/paths";
import { cn } from "@/lib/utils";

interface CinemaVideoPlayerProps {
  src: string;
  poster: string;
  posterAlt: string;
  captionsSrc: string;
  title: string;
  subtitle?: string;
  durationLabel: string;
  transcript: string[];
  aspectRatio?: "landscape" | "portrait";
  className?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function CinemaVideoPlayer({
  src,
  poster,
  posterAlt,
  captionsSrc,
  title,
  subtitle,
  durationLabel,
  transcript,
  aspectRatio = "landscape",
  className,
}: CinemaVideoPlayerProps) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [captionsEnabled, setCaptionsEnabled] = React.useState(true);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showTranscript, setShowTranscript] = React.useState(false);

  const togglePlay = React.useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      setIsLoading(true);
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      } finally {
        setIsLoading(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = React.useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  const toggleCaptions = React.useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.textTracks || video.textTracks.length === 0) return;
    const nextState = !captionsEnabled;
    video.textTracks[0].mode = nextState ? "showing" : "hidden";
    setCaptionsEnabled(nextState);
  }, [captionsEnabled]);

  const handleSeek = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const video = videoRef.current;
      if (!video) return;
      const nextTime = Number(event.target.value);
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    []
  );

  const handleFullscreen = React.useCallback(() => {
    const target = containerRef.current ?? videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (target.requestFullscreen) {
      void target.requestFullscreen();
    }
  }, []);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !video.textTracks || video.textTracks.length === 0) return;
    video.textTracks[0].mode = captionsEnabled ? "showing" : "hidden";
  }, [captionsEnabled]);

  const progressMax = duration > 0 ? duration : 18;
  const progressPercent = Math.min(100, (currentTime / progressMax) * 100);

  return (
    <div className={cn("w-full", className)}>
      <div
        ref={containerRef}
        className={cn(
          "group relative overflow-hidden rounded-2xl border border-ivory/[0.1] bg-charcoal shadow-[0_30px_90px_rgba(0,0,0,0.65)]",
          aspectRatio === "portrait" ? "mx-auto max-w-[420px]" : ""
        )}
      >
        <div
          className={cn(
            "relative w-full bg-obsidian",
            aspectRatio === "portrait" ? "aspect-[9/16]" : "aspect-video"
          )}
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={assetPath(poster)}
            preload="none"
            playsInline
            muted={isMuted}
            aria-label={`${title} — ${posterAlt}`}
            onLoadedMetadata={(e) => {
              const media = e.currentTarget;
              setDuration(media.duration || 0);
              if (media.textTracks && media.textTracks.length > 0) {
                media.textTracks[0].mode = captionsEnabled ? "showing" : "hidden";
              }
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onWaiting={() => setIsLoading(true)}
            onCanPlay={() => setIsLoading(false)}
            onClick={() => void togglePlay()}
          >
            <source src={assetPath(src)} type="video/mp4" />
            <track
              kind="captions"
              src={assetPath(captionsSrc)}
              srcLang="en"
              label="English captions"
              default
            />
          </video>

          {/* Subtle gradient for legibility when paused */}
          {!isPlaying ? (
            <div
              aria-hidden="true"
              className="cinema-vignette pointer-events-none absolute inset-0 transition-opacity duration-500"
            />
          ) : null}

          {/* Center play affordance when paused */}
          {!isPlaying ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <button
                type="button"
                onClick={() => void togglePlay()}
                aria-label={`Play ${title}`}
                className="pointer-events-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-obsidian/75 text-gold backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-gold hover:text-obsidian active:scale-95 sm:h-20 sm:w-20"
              >
                <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
              </button>
              <div className="mt-4 max-w-md">
                <p className="font-serif text-lg text-ivory sm:text-xl">{title}</p>
                {subtitle ? (
                  <p className="mt-1 text-xs tracking-[0.06em] text-ivory/75 sm:text-sm">
                    {subtitle}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Bottom accessible playback bar */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/95 via-obsidian/70 to-transparent px-3 pb-3 pt-10 sm:px-5 sm:pb-4">
            <div className="mb-2.5 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={progressMax}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek timeline position"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ivory/20 accent-gold"
                style={{
                  background: `linear-gradient(to right, var(--gold) ${progressPercent}%, rgba(244,241,234,0.2) ${progressPercent}%)`,
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ivory">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => void togglePlay()}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  aria-pressed={!isMuted}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                <span className="ml-1 font-mono text-[11px] tracking-[0.06em] text-stone tabular-nums">
                  {formatTime(currentTime)} /{" "}
                  {duration > 0 ? formatTime(duration) : durationLabel}
                </span>

                {isLoading ? (
                  <span className="ml-2 text-[11px] text-gold" role="status">
                    Buffering…
                  </span>
                ) : null}
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={toggleCaptions}
                  aria-label={captionsEnabled ? "Hide captions" : "Show captions"}
                  aria-pressed={captionsEnabled}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors",
                    captionsEnabled
                      ? "border-gold/60 bg-gold/15 text-gold"
                      : "border-ivory/15 bg-obsidian/70 text-stone hover:text-ivory"
                  )}
                >
                  <Captions className="h-3.5 w-3.5" aria-hidden="true" />
                  CC
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Toggle fullscreen video"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible reel caption bar + expandable transcript */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-stone">
        <p>
          Muted by default for comfortable viewing · Captions &amp; keyboard
          controls enabled
        </p>
        <button
          type="button"
          onClick={() => setShowTranscript((prev) => !prev)}
          aria-expanded={showTranscript}
          aria-controls="reel-transcript-panel"
          className="inline-flex items-center gap-1.5 rounded-full border border-ivory/10 bg-charcoal px-3 py-1.5 text-xs text-ivory transition-colors hover:border-gold/50 hover:text-gold"
        >
          <span>{showTranscript ? "Hide transcript" : "Read sequence notes & transcript"}</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              showTranscript && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      {showTranscript ? (
        <div
          id="reel-transcript-panel"
          className="mt-3 rounded-xl border border-ivory/10 bg-charcoal p-5 text-sm leading-relaxed text-stone"
        >
          <p className="text-xs uppercase tracking-[0.14em] text-gold">
            Sequence Transcript
          </p>
          <ol className="mt-3 space-y-2">
            {transcript.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
