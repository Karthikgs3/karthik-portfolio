import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { SkillsGrid } from "@/components/skills/skills-grid";
import { aboutFacts, aboutParagraphs } from "@/data/about";

export function About() {
  return (
    <Section id="about" className="border-t border-border">
      <SectionHeading eyebrow="About" title="A little more context." />

      <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        {/* Narrative */}
        <div className="flex flex-col gap-5">
          {aboutParagraphs.map((paragraph, i) => (
            <Reveal key={paragraph.slice(0, 24)} delay={0.1 + i * 0.05}>
              <p className="text-base md:text-lg text-muted leading-relaxed max-w-2xl">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Fact panel — mono, spec-sheet style, echoes the hero proof strip */}
        <Reveal delay={0.2}>
          <dl className="flex flex-col divide-y divide-border rounded-lg border border-border bg-surface/60">
            {aboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <dt className="font-mono text-xs text-muted uppercase tracking-wide">
                  {fact.label}
                </dt>
                <dd className="text-sm text-fg text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <SkillsGrid />
    </Section>
  );
}
