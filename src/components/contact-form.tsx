"use client";

import * as React from "react";
import { Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { editorProfile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const projectTypes = [
  "Narrative Film",
  "Documentary",
  "Commercial / Brand",
  "Music Film",
  "Trailer / Cutdown",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubmissionReceipt {
  referenceId: string;
  name: string;
  email: string;
  projectType: string;
  timeline: string;
  message: string;
  deliveredRemotely: boolean;
}

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [projectType, setProjectType] = React.useState<string>("Narrative Film");
  const [timeline, setTimeline] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [receipt, setReceipt] = React.useState<SubmissionReceipt | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedTimeline = timeline.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage(
        "Please include a short project brief (at least 10 characters)."
      );
      return;
    }

    setIsSubmitting(true);

    const formEndpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT;
    let deliveredRemotely = false;

    try {
      if (formEndpoint) {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            projectType,
            timeline: trimmedTimeline,
            message: trimmedMessage,
          }),
        });

        if (!response.ok) {
          setErrorMessage(
            "Unable to deliver your message automatically right now. Please use the direct email link below."
          );
          return;
        }
        deliveredRemotely = true;
      }

      const referenceId = `INQ-${Math.random()
        .toString(36)
        .slice(2, 7)
        .toUpperCase()}`;

      setReceipt({
        referenceId,
        name: trimmedName,
        email: trimmedEmail,
        projectType,
        timeline: trimmedTimeline,
        message: trimmedMessage,
        deliveredRemotely,
      });
      setName("");
      setEmail("");
      setTimeline("");
      setMessage("");
    } catch {
      setErrorMessage(
        "A network issue interrupted your message. Please try again or email directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (receipt) {
    const mailtoSubject = encodeURIComponent(
      `[${receipt.projectType}] Project Inquiry — ${receipt.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${receipt.name}\nEmail: ${receipt.email}\nProject Type: ${receipt.projectType}${
        receipt.timeline ? `\nTimeline: ${receipt.timeline}` : ""
      }\n\nBrief:\n${receipt.message}`
    );
    const mailtoHref = `mailto:${editorProfile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-gold/40 bg-charcoal p-7 sm:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.16em] text-gold">
          Inquiry Prepared · Ref {receipt.referenceId}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal text-ivory">
          Thank you, {receipt.name}.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
          {receipt.deliveredRemotely ? (
            <>
              Your {receipt.projectType.toLowerCase()} inquiry has been sent.
              Expect a personal reply to{" "}
              <span className="text-ivory">{receipt.email}</span> within one to
              two business days.
            </>
          ) : (
            <>
              Your {receipt.projectType.toLowerCase()} brief is ready. Because
              this static site does not have an email backend connected yet,
              open it in your email app below to send directly to{" "}
              <span className="text-ivory">{editorProfile.email}</span>.
            </>
          )}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {!receipt.deliveredRemotely ? (
            <Button asChild variant="primary">
              <a href={mailtoHref}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open in email app
              </a>
            </Button>
          ) : null}
          <Button
            type="button"
            variant="secondary"
            onClick={() => setReceipt(null)}
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="rounded-2xl border border-ivory/[0.09] bg-charcoal p-6 sm:p-9"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <Label htmlFor="inquiry-name">Your name</Label>
          <Input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Alex Rivera"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="inquiry-email">Email address</Label>
          <Input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="alex@studio.example"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-xs font-medium uppercase tracking-[0.14em] text-stone">
          Project type
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((type) => {
            const selected = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                aria-pressed={selected}
                className={cn(
                  "min-h-10 rounded-full border px-4 py-2 text-xs tracking-[0.04em] transition-colors cursor-pointer",
                  selected
                    ? "border-gold bg-gold text-obsidian font-medium"
                    : "border-ivory/12 bg-obsidian/70 text-stone hover:border-ivory/30 hover:text-ivory"
                )}
              >
                {type}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 space-y-2.5">
        <Label htmlFor="inquiry-timeline">Target schedule (optional)</Label>
        <Input
          id="inquiry-timeline"
          name="timeline"
          type="text"
          placeholder="e.g. Assembly in May, picture lock mid-June"
          value={timeline}
          onChange={(e) => setTimeline(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-2.5">
        <Label htmlFor="inquiry-message">Project brief</Label>
        <Textarea
          id="inquiry-message"
          name="message"
          required
          placeholder="Share a brief outline of the piece, expected runtime, current production stage, or any reference links."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-gold/45 bg-gold/10 px-4 py-3 text-sm text-ivory"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-stone">
          Prefer direct email? Reach out at{" "}
          <a
            href={`mailto:${editorProfile.email}`}
            className="text-ivory underline decoration-gold/60 underline-offset-4 hover:text-gold"
          >
            {editorProfile.email}
          </a>
          .
        </p>

        <Button
          type="submit"
          size="lg"
          variant="primary"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Preparing inquiry…
            </>
          ) : (
            <>
              Send inquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => void handleCopy()}
        aria-label={copied ? "Email address copied" : `Copy ${email} to clipboard`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy email
          </>
        )}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${email} copied to clipboard.` : ""}
      </span>
    </div>
  );
}
