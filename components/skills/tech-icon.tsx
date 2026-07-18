import * as simpleIcons from "simple-icons";
import type { Skill } from "@/data/skills";

type SimpleIcon = { path: string; title: string };

/**
 * Renders a skill's logo. Bundled simple-icons paths are drawn with
 * currentColor (monochrome, matches the portfolio's restrained palette —
 * no per-brand colors, no icon backgrounds). The two entries with no
 * official mark in simple-icons (Java, AWS) fall back to a devicon CDN
 * image instead, since both of those are full-color source art rather
 * than a currentColor path.
 */
export function TechIcon({ skill }: { skill: Skill }) {
  if (skill.iconUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- external SVG, no next/image optimization needed for these two devicon fallbacks
      <img
        src={skill.iconUrl}
        alt=""
        aria-hidden="true"
        className="h-7 w-7 object-contain"
        loading="lazy"
      />
    );
  }

  if (skill.iconSlug) {
    const icon = (simpleIcons as unknown as Record<string, SimpleIcon>)[
      skill.iconSlug
    ];
    if (icon) {
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 text-muted transition-colors group-hover:text-fg"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={icon.path} />
        </svg>
      );
    }
  }

  return null;
}
