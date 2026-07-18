import { ArrowUpRight, Download, Mail } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { site, resumeUrl } from "@/data/site";

export function Contact() {
  return (
    <Section id="contact" className="border-t border-border">
      <SectionHeading eyebrow="Contact" title="Let's Connect." />

      <Reveal delay={0.1}>
   <p className="mt-6 max-w-lg text-base md:text-lg text-muted leading-relaxed">
  {site.openToWork
    ? "I'm currently open to Software Engineer opportunities and always happy to connect about engineering, AI, or interesting projects. The best way to reach me is via email or LinkedIn."
    : "I'm always happy to connect about engineering, AI, or interesting projects. The best way to reach me is via email or LinkedIn."}
</p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-bg bg-fg hover:bg-fg/90 transition-colors"
          >
            <Mail size={15} />
            {site.email}
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg hover:border-signal/50 hover:text-signal transition-colors"
          >
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg hover:border-signal/50 hover:text-signal transition-colors"
          >
            GitHub
            <ArrowUpRight size={15} />
          </a>
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-fg hover:border-signal/50 hover:text-signal transition-colors"
            >
              <Download size={15} />
              Résumé
            </a>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
