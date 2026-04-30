import { GraduationCap } from "lucide-react";

import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { education } from "@/lib/data";

export function EducationSection() {
  return (
    <Section id="education" eyebrow="Education" heading="Learning background">
      <Reveal>
        <div className="border-border bg-background/40 rounded-lg border p-6">
          <div className="flex items-start gap-3">
            <span
              aria-hidden
              className="border-border bg-muted/50 grid h-9 w-9 place-items-center rounded-md border"
            >
              <GraduationCap className="text-muted-foreground h-4 w-4" />
            </span>
            <div>
              <h3 className="text-base font-medium">{education.school}</h3>
              <p className="text-muted-foreground text-sm">{education.program}</p>
            </div>
          </div>
          <div className="text-foreground/80 mt-5 space-y-3 text-sm leading-relaxed">
            {education.details.map((d) => (
              <p key={d.slice(0, 32)}>{d}</p>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
