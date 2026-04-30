import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import fs from "node:fs";
import path from "node:path";

import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { projects, type Project } from "@/lib/data";

function findCover(slug: string): string | null {
  // Only allow simple slug characters; defends against any future dynamic input.
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const dir = path.join(process.cwd(), "public", "projects");
  try {
    if (!fs.existsSync(dir)) return null;
  } catch {
    return null;
  }
  const exts = [".png", ".jpg", ".jpeg", ".webp", ".avif"];
  for (const ext of exts) {
    const file = path.join(dir, `${slug}${ext}`);
    try {
      if (fs.existsSync(file)) return `/projects/${slug}${ext}`;
    } catch {
      // ignore and try the next extension
    }
  }
  return null;
}

function ProjectCard({ project }: { project: Project }) {
  const cover = findCover(project.slug);
  return (
    <article className="group border-border bg-background/40 hover:border-foreground/20 flex h-full flex-col overflow-hidden rounded-lg border transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="border-border/60 bg-muted relative aspect-[16/10] overflow-hidden border-b">
        {cover ? (
          <Image
            src={cover}
            alt={`${project.title} cover`}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,hsl(var(--muted))_0%,hsl(var(--background))_100%)]">
            <span className="text-muted-foreground/70 font-mono text-2xl font-semibold tracking-tight">
              {project.title}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-1">
          <p className="text-muted-foreground font-mono text-[10px] tracking-[0.18em] uppercase">
            {project.type} &middot; {project.role}
          </p>
          <h3 className="text-base font-medium tracking-tight">{project.title}</h3>
        </div>
        <dl className="text-foreground/80 space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground text-xs tracking-wide uppercase">Problem</dt>
            <dd className="mt-0.5 leading-relaxed">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-xs tracking-wide uppercase">Outcome</dt>
            <dd className="mt-0.5 leading-relaxed">{project.outcome}</dd>
          </div>
        </dl>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="border-border/60 bg-muted/40 text-foreground/75 rounded-md border px-2 py-0.5 text-[11px] font-medium"
            >
              {s}
            </li>
          ))}
        </ul>
        {(project.repo || project.live) && (
          <div className="flex items-center gap-3 pt-2 text-xs">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="text-foreground/80 hover:text-foreground inline-flex items-center gap-1 transition-colors"
              >
                Live <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="text-foreground/80 hover:text-foreground inline-flex items-center gap-1 transition-colors"
              >
                Code <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      heading="Projects"
      description="A mix of academic builds and personal practice. Each one is a step toward shipping production-ready apps."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
