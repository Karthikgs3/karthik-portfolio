/**
 * Technical skills, sourced only from the resume's Skills section.
 *
 * Practice/methodology entries from the resume (RESTful APIs, JWT Auth,
 * CI/CD pipelines, Agile Methodologies/SDLC) are intentionally excluded
 * here — this is a logo grid, and none of those have an official brand
 * mark to render truthfully. They're still represented as prose
 * elsewhere (About), just not faked as a logo tile.
 *
 * iconSlug -> bundled simple-icons key (no network dependency).
 * iconUrl  -> devicon CDN fallback, used only where simple-icons has no
 * mark at all (Java, AWS — both excluded from simple-icons, likely for
 * trademark reasons).
 */

export type Skill = {
  name: string;
  iconSlug?: string;
  iconUrl?: string;
};

export type SkillGroup = {
  category: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      {
        name: "Java",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      { name: "C", iconSlug: "siC" },
      { name: "C++", iconSlug: "siCplusplus" },
      { name: "Python", iconSlug: "siPython" },
      { name: "JavaScript", iconSlug: "siJavascript" },
      { name: "TypeScript", iconSlug: "siTypescript" },
      { name: "HTML", iconSlug: "siHtml5" },
      { name: "CSS", iconSlug: "siCss" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React", iconSlug: "siReact" },
      { name: "Node.js", iconSlug: "siNodedotjs" },
      { name: "Next.js", iconSlug: "siNextdotjs" },
      { name: "Express.js", iconSlug: "siExpress" },
      { name: "FastAPI", iconSlug: "siFastapi" },
      { name: "Tailwind CSS", iconSlug: "siTailwindcss" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", iconSlug: "siMysql" },
      { name: "PostgreSQL", iconSlug: "siPostgresql" },
      { name: "MongoDB", iconSlug: "siMongodb" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      {
        name: "AWS",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      },
      { name: "Vercel", iconSlug: "siVercel" },
      { name: "Railway", iconSlug: "siRailway" },
      { name: "Docker", iconSlug: "siDocker" },
      { name: "Kubernetes", iconSlug: "siKubernetes" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", iconSlug: "siGit" },
      { name: "Linux", iconSlug: "siLinux" },
    ],
  },
];
