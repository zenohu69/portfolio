"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { editorProfile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-obsidian"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-ivory/[0.08] bg-obsidian/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-3 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-gold"
            aria-label={`${editorProfile.name} — Home`}
          >
            <span className="font-serif text-xl tracking-[-0.015em] text-ivory transition-colors duration-300 group-hover:text-gold sm:text-[1.35rem]">
              {editorProfile.name}
            </span>
            <span className="hidden text-xs uppercase tracking-[0.16em] text-stone sm:inline">
              {editorProfile.title}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/work" && pathname.startsWith("/work/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm tracking-[0.02em] transition-colors duration-200",
                    isActive
                      ? "text-gold"
                      : "text-stone hover:text-ivory"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                    />
                  ) : null}
                </Link>
              );
            })}

            <Button asChild size="sm" variant="primary" className="ml-2">
              <Link href="/contact">
                Let&apos;s work together
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Button asChild size="sm" variant="primary" className="h-9 px-3.5 text-xs">
              <Link href="/contact">Inquire</Link>
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/12 bg-charcoal text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div
            id="mobile-navigation-panel"
            className="border-t border-ivory/[0.08] bg-obsidian px-5 pb-7 pt-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between rounded-xl px-3 font-serif text-2xl transition-colors",
                  pathname === "/" ? "text-gold" : "text-ivory hover:text-gold"
                )}
              >
                Home
              </Link>
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/work" && pathname.startsWith("/work/"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-xl px-3 font-serif text-2xl transition-colors",
                      isActive ? "text-gold" : "text-ivory hover:text-gold"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-ivory/10 pt-5">
              <p className="text-xs uppercase tracking-[0.14em] text-stone">
                {editorProfile.availability}
              </p>
              <Button asChild size="lg" variant="primary" className="mt-4 w-full">
                <Link href="/contact">
                  Let&apos;s work together
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
