"use client";

import * as React from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Download, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { navLinks, profile } from "@/lib/data";
import { useActiveSection } from "@/lib/use-active-section";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection(sectionIds);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors",
        scrolled
          ? "border-border/60 bg-background/80 supports-[backdrop-filter]:bg-background/60 border-b backdrop-blur"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
          aria-label={`${profile.name} home`}
        >
          <span className="border-border bg-muted/50 grid h-7 w-7 place-items-center rounded-md border text-[11px] font-semibold">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative rounded-md px-3 py-1.5 text-sm transition-colors",
                      "text-muted-foreground hover:text-foreground",
                      isActive && "text-foreground",
                    )}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden
                        className="bg-foreground absolute inset-x-3 -bottom-px h-px"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <a href={profile.resume} download>
              <Download className="mr-1.5 h-4 w-4" aria-hidden />
              CV
            </a>
          </Button>
          <ThemeToggle />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="bg-background/70 data-[state=open]:animate-in data-[state=open]:fade-in fixed inset-0 z-50 backdrop-blur-sm" />
              <Dialog.Content
                className="border-border bg-background fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col gap-2 border-l p-6 shadow-lg focus:outline-none"
                aria-describedby={undefined}
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-sm font-semibold">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button size="icon" variant="ghost" aria-label="Close menu">
                      <X className="h-5 w-5" aria-hidden />
                    </Button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="mt-4">
                  <ul className="flex flex-col">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="text-foreground hover:bg-muted block rounded-md px-2 py-3 text-base"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-auto pt-6">
                  <Button asChild className="w-full" variant="outline">
                    <a href={profile.resume} download onClick={() => setOpen(false)}>
                      <Download className="mr-2 h-4 w-4" aria-hidden />
                      Download CV
                    </a>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
