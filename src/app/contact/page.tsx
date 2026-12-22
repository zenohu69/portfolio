import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { editorProfile } from "@/data/portfolio";
import { ContactForm, CopyEmailButton } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Inquire about narrative, documentary, commercial, or music film editing availability.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1320px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left: Welcoming Direct Contact Details */}
        <div className="animate-fade-up lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            {editorProfile.availability}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-ivory sm:text-6xl">
            Let&apos;s work together.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone">
            Whether you are locking a schedule before production or looking for
            a fresh pair of eyes on an assembly, send a note with your timeline
            and format.
          </p>

          <div className="mt-10 rounded-2xl border border-ivory/[0.09] bg-charcoal p-6 sm:p-7">
            <p className="text-xs uppercase tracking-[0.16em] text-stone">
              Direct Email
            </p>
            <a
              href={`mailto:${editorProfile.email}`}
              className="mt-2 inline-flex items-center gap-2 font-serif text-2xl text-ivory transition-colors hover:text-gold"
            >
              <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
              {editorProfile.email}
            </a>

            <div className="mt-4">
              <CopyEmailButton email={editorProfile.email} />
            </div>

            <div className="mt-7 border-t border-ivory/[0.08] pt-6">
              <p className="text-xs uppercase tracking-[0.16em] text-stone">
                Sample Channels
              </p>
              <ul className="mt-4 space-y-3">
                {editorProfile.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between text-sm text-ivory/90 transition-colors hover:text-gold"
                    >
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-stone group-hover:text-gold">
                        {social.handle}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Structured Inquiry Form */}
        <div className="animate-fade-up-delay-1 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
