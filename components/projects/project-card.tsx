import { Reveal } from "@/components/motion/reveal";
import type { Project } from "@/data/projects";
import { ArrowUpRight, Code2 } from "lucide-react";
import { ProjectVisual } from "./project-visual";

export function FeaturedProjectCard({ project }: { project: Project }) {
  const hasLinks = project.github || project.live;

  return (
    <Reveal>
      <article className="grid gap-8 md:grid-cols-2 md:gap-12 md:items-center">
        <ProjectVisual className="aspect-[4/3] md:aspect-square" />

        <div>
          <p className="font-mono text-xs text-muted uppercase tracking-widest">
            Featured project
          </p>
          <h3 className="mt-3 text-2xl md:text-3xl font-medium tracking-tight text-fg">
            {project.title}
          </h3>
          <p className="mt-3 text-muted leading-relaxed">
            {project.description && (
  <p>{project.description}</p>
)}
          </p>

          <ul className="mt-5 flex flex-col gap-2">
            {project.features?.map((feature) => (
              <li
                key={feature}
                className="flex gap-2.5 text-sm text-muted leading-relaxed"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                {feature}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          {hasLinks && (
            <div className="mt-6 flex gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-fg hover:text-signal transition-colors"
                >
                  <Code2 size={15} />
                  Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-fg hover:text-signal transition-colors"
                >
                  Live demo
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
