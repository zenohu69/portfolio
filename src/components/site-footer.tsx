import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { editorProfile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ivory/[0.08] bg-obsidian sm:mt-32">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">
              {editorProfile.availability}
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ivory sm:text-5xl">
              Have a film, documentary, or campaign in assembly?
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-stone">
              Send a brief note with your timeline, format, or rough cut stage.
              Every inquiry receives a direct response.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
            <Button asChild size="lg" variant="primary">
              <Link href="/contact">
                Let&apos;s work together
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${editorProfile.email}`}>{editorProfile.email}</a>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-ivory/[0.08] pt-10 text-sm sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-lg text-ivory">{editorProfile.name}</p>
            <p className="mt-1 text-stone">
              {editorProfile.title} · {editorProfile.location}
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-stone/85">
              {editorProfile.sampleNotice}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-stone">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-ivory/90">
              <li>
                <Link href="/" className="transition-colors hover:text-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition-colors hover:text-gold">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-gold">
                  About &amp; Craft
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-gold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.16em] text-stone">
              Sample Channels
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-ivory/90">
              {editorProfile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-gold"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-stone" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
