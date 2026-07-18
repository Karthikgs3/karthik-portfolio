"use client";

import { heroReveal, staggerContainer } from "@/components/motion/variants";
import { Container } from "@/components/shared/container";
import { StatusLine } from "@/components/shared/status-line";
import { heroProof, site } from "@/data/site";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-28">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate="show"
          variants={staggerContainer(0.12, 0.1)}
        >
          {/* Eyebrow */}
          <motion.p
            variants={heroReveal}
            className="flex items-center gap-2 font-mono text-xs text-muted uppercase tracking-widest"
          >
            {site.openToWork && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
            )}
            {site.openToWork
              ? "Open to Software Engineer opportunities"
              : "Software Engineer"}{" "}
            — {site.location}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={heroReveal}
            className="mt-6 text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-fg"
          >
            {site.name}
          </motion.h1>

          {/* Headline */}
          <motion.p
            variants={heroReveal}
            className="mt-3 text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-muted leading-tight"
          >
            Software Engineer.{" "}
            <span className="signal-gradient-text">
              Building scalable web applications, AI-powered products, and
              modern backend systems.
            </span>
          </motion.p>

          {/* Description */}
          <motion.p
            variants={heroReveal}
            className="mt-6 max-w-2xl text-base md:text-lg text-muted leading-relaxed"
          >
            I design and build scalable software from frontend to deployment,
            specializing in modern web applications, AI-powered products, and
            robust backend systems. Passionate about solving real-world
            problems through clean architecture, performance, and thoughtful
            user experiences.
          </motion.p>

          {/* Proof */}
          <motion.ul
            variants={heroReveal}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {heroProof.map((item, i) => (
              <li key={item.label} className="flex items-center gap-6">
                <div className="flex items-baseline gap-1.5 font-mono">
                  <span className="text-sm text-fg">{item.label}</span>
                  <span className="text-xs text-muted-dim">
                    {item.detail}
                  </span>
                </div>

                {i < heroProof.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-3 w-px bg-border"
                  />
                )}
              </li>
            ))}
          </motion.ul>

          {/* CTA */}
          <motion.div
            variants={heroReveal}
            className="mt-10 flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/#work"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-bg bg-fg hover:bg-fg/90 transition-colors"
            >
              Explore My Work
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg hover:border-signal/50 hover:text-signal transition-colors"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          variants={heroReveal}
          initial={shouldReduceMotion ? undefined : "hidden"}
          animate="show"
          className="mt-20"
        >
          <div className="h-12">
            <StatusLine className="w-full h-full" />
          </div>

          <div className="mt-3 flex items-center gap-1.5 font-mono text-xs text-muted-dim">
            <ArrowDown size={12} />
            Explore my work
          </div>
        </motion.div>
      </Container>
    </section>
  );
}