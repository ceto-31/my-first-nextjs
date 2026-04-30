import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { profile } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-border/60 relative overflow-hidden border-b"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_60%_at_50%_0%,hsl(var(--muted))_0%,transparent_70%)]"
      />
      <div className="mx-auto grid max-w-5xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-16 md:py-28">
        <Reveal className="space-y-6">
          <div className="border-border bg-muted/40 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </div>
          <h1
            id="hero-heading"
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="text-muted-foreground max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            {profile.title} at {profile.school}. I am developing the skills to build complete web
            applications &mdash; from clear interfaces to reliable backend foundations.
          </p>
          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4" aria-hidden />
            {profile.location}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <a href={profile.resume} download>
                <Download className="mr-2 h-4 w-4" aria-hidden />
                Download CV
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#projects">
                View projects
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center md:justify-end">
          <div className="border-border bg-muted ring-border/40 relative aspect-square w-full max-w-[320px] overflow-hidden rounded-full border shadow-sm ring-1">
            <Image
              src="/ProfilePink.png"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover object-[20%_top]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
