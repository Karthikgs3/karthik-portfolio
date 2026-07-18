import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceItem } from "@/components/experience/experience-item";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" className="border-t border-border">
      <SectionHeading
        eyebrow="Experience"
        title="Professional Experience"
      />

      <div className="mt-14 flex flex-col gap-10 max-w-2xl">
        {experiences.map((experience, i) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            isLast={i === experiences.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}
