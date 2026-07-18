import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { FeaturedProjectCard } from "@/components/projects/project-card";
import { CompactProjectCard } from "@/components/projects/compact-project-card";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="work" className="border-t border-border">
      <SectionHeading eyebrow="Work" title="Featured work." />

      <div className="mt-14 flex flex-col gap-24">
        {featured.map((project) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {/*
        Other Projects — compact cards for every non-featured entry in
        data/projects.ts. Adding a project with featured: false renders
        here automatically; no component change needed. Hidden entirely
        when there are none, rather than showing an empty subsection.
      */}
      {rest.length > 0 && (
        <div className="mt-24">
          <Reveal>
            <p className="font-mono text-xs text-muted uppercase tracking-widest">
              Other Projects
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((project) => (
              <CompactProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
