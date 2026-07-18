import { Reveal } from "@/components/motion/reveal";
import { TechIcon } from "./tech-icon";
import { skillGroups } from "@/data/skills";

/**
 * Technical Skills — a subsection appended to the end of About, not a
 * standalone section (no Section/SectionHeading wrapper, no separate id).
 * Every tile carries equal visual weight: logo + name only, no
 * proficiency indicators, no ordering by skill level.
 */
export function SkillsGrid() {
  return (
    <div className="mt-20 pt-12 border-t border-border">
      <Reveal>
        <h3 className="text-xl md:text-2xl font-medium tracking-tight text-fg">
          Tech Stack
        </h3>
      </Reveal>

      <div className="mt-10 flex flex-col gap-10">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={0.05 + i * 0.03}>
            <p className="font-mono text-xs text-muted uppercase tracking-widest">
              {group.category}
            </p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center gap-2.5 py-2 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <TechIcon skill={skill} />
                  <span className="font-mono text-xs text-muted text-center transition-colors group-hover:text-fg">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
