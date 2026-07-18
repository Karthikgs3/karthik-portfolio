import { navLinks, site } from "@/data/site";
import Link from "next/link";
import { Container } from "./container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="py-12 flex flex-col items-center">
        <div className="flex flex-col gap-10 md:flex-row md:gap-24">
          <div className="text-center">
            <p className="text-xs font-mono text-muted-dim uppercase tracking-wide">
              Navigation
            </p>

            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-fg transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <p className="text-xs font-mono text-muted-dim uppercase tracking-wide">
              Connect
            </p>

            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted hover:text-fg transition-colors"
                >
                  GitHub
                </a>
              </li>

              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted hover:text-fg transition-colors"
                >
                  LinkedIn
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-muted hover:text-fg transition-colors"
                >
                  Email
                </a>
              </li>

              <li>
                <a
  href="/karthik_resume_2026.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="text-sm text-muted hover:text-fg transition-colors"
>
  Resume
</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border w-full">
          <p className="text-center text-xs text-muted-dim font-mono">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}