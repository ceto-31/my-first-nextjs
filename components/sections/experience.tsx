import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { experiences } from "@/lib/data";

export function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Experience" heading="Academic and project-based growth.">
      <ol className="border-border/70 relative space-y-8 border-l pl-6">
        {experiences.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <li className="relative">
              <span
                aria-hidden
                className="border-border bg-background absolute top-1.5 -left-[29px] grid h-3 w-3 place-items-center rounded-full border"
              >
                <span className="bg-foreground h-1.5 w-1.5 rounded-full" />
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-foreground text-base font-medium">{item.title}</h3>
                <span className="text-muted-foreground font-mono text-xs tracking-wide uppercase">
                  {item.period}
                </span>
              </div>
              <p className="text-muted-foreground mt-0.5 text-sm">{item.organization}</p>
              <p className="text-foreground/80 mt-3 text-sm leading-relaxed">{item.description}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
