import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { summary } from "@/lib/data";

export function AboutSection() {
  return (
    <Section id="about" eyebrow="About" heading="A student building toward a full-stack future.">
      <Reveal className="text-muted-foreground space-y-5 text-base leading-relaxed sm:text-lg">
        {summary.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
      </Reveal>
    </Section>
  );
}
