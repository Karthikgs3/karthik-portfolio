import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/**
 * Shared heading pattern for content sections below the Hero (About,
 * Projects, Experience, Skills, ...). Mono eyebrow + sans title, matching
 * the type roles established in Phase 1 (Geist Sans for display/body,
 * Geist Mono for meta/eyebrow labels). Centralizing this now so every
 * later section shares one heading rhythm instead of re-inventing it.
 */
export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn(className)}>
      <Reveal>
        <p className="font-mono text-xs text-muted uppercase tracking-widest">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-3 text-3xl md:text-4xl font-medium tracking-tight text-fg">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
