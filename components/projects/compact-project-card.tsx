"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { fadeInUp, microHoverY } from "@/components/motion/variants";
import type { Project } from "@/data/projects";

/**
 * Compact card for non-featured projects. Deliberately minimal — title,
 * one-line summary, stack, and only the links that actually exist.
 * Same border/surface/mono-chip language as the featured card and the
 * About fact panel, just at a smaller scale, so it reads as the same
 * design system rather than a different component style.
 */
export function CompactProjectCard({ project }: { project: Project }) {
  const shouldReduceMotion = useReducedMotion();
  const hasLinks = project.github || project.live;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      whileHover={shouldReduceMotion ? undefined : microHoverY}
      transition={{ type: "tween", duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col rounded-lg border border-border bg-surface/60 backdrop-blur-sm p-6 transition-colors hover:border-signal/40"
    >
      <h4 className="text-lg font-medium tracking-tight text-fg">
        {project.title}
      </h4>
      <p className="mt-2 text-sm text-muted leading-relaxed">
        {project.summary}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      {hasLinks && (
        <div className="mt-5 flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-fg hover:text-signal transition-colors"
            >
              <Code2 size={14} />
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
              Visit demo
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
