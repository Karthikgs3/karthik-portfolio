import { Reveal } from "@/components/motion/reveal";
import type { Experience } from "@/data/experience";

export function ExperienceItem({
  experience,
  isLast = false,
}: {
  experience: Experience;
  isLast?: boolean;
}) {
  return (
    <Reveal className="relative pl-8">
      {/* timeline marker */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-2 w-2 rounded-full bg-signal"
      />
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[3px] top-4 -bottom-10 w-px bg-border"
        />
      )}

      <div className="rounded-lg border border-border bg-surface/60 backdrop-blur-sm p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-medium tracking-tight text-fg">
            {experience.role}
          </h3>
          {experience.duration && (
            <span className="font-mono text-xs text-muted">
              {experience.duration}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-muted">{experience.company}</p>

        <p className="mt-4 text-sm text-muted leading-relaxed">
          {experience.summary}
        </p>

        {experience.achievements && experience.achievements.length > 0 && (
          <ul className="mt-4 flex flex-col gap-2">
            {experience.achievements.map((achievement) => (
              <li
                key={achievement}
                className="flex gap-2.5 text-sm text-muted leading-relaxed"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                {achievement}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Reveal>
  );
}
