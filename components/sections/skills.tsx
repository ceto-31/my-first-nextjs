import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { skillGroups } from "@/lib/data";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      heading="Tools and technologies I work with."
      description="Grouped by how I use them in projects today and what I am actively learning next."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05}>
            <div className="group border-border bg-background/40 hover:border-foreground/20 hover:bg-muted/30 h-full rounded-lg border p-5 transition-colors">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium">
                <group.icon
                  className="text-muted-foreground group-hover:text-foreground h-4 w-4 transition-colors"
                  aria-hidden
                />
                {group.title}
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-border/60 bg-muted/40 text-foreground/80 rounded-md border px-2 py-1 text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
