import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1320px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
        404 · Frame Missing
      </p>
      <h1 className="mt-4 font-serif text-4xl font-normal text-ivory sm:text-6xl">
        This reel could not be found.
      </h1>
      <p className="mt-4 max-w-md text-base text-stone">
        The project or page you requested has moved or is no longer in the
        sequence.
      </p>
      <Button asChild variant="primary" size="lg" className="mt-8">
        <Link href="/work">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Selected Work
        </Link>
      </Button>
    </section>
  );
}
