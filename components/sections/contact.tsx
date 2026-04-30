import { ArrowUpRight, Code2, Mail } from "lucide-react";

import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { profile } from "@/lib/data";

const links = [
  {
    label: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: `github.com/${profile.githubHandle}`,
    href: profile.github,
    icon: Code2,
    external: true,
  },
];

export function ContactSection() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      heading={"Let\u2019s connect."}
      description="Open to internships, beginner-friendly collaborations, and conversations about growing as a developer."
    >
      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer noopener" : undefined}
                className="group border-border bg-background/40 hover:border-foreground/20 hover:bg-muted/40 flex items-center justify-between gap-4 rounded-lg border p-4 text-sm transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <span className="border-border bg-muted/50 grid h-9 w-9 place-items-center rounded-md border">
                    <link.icon className="text-muted-foreground h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-foreground font-medium">{link.label}</span>
                </span>
                <ArrowUpRight
                  className="text-muted-foreground group-hover:text-foreground h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
