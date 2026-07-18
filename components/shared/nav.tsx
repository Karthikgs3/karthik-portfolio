"use client";

import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "./container";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg/80 backdrop-blur-xl border-b border-border shadow-[0_1px_0_rgba(255,255,255,0.04)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <Container as="nav" className="h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-medium tracking-tight transition-colors"
        >
          <span className="font-mono text-fg">KGS</span>
          <span className="text-muted transition-colors group-hover:text-signal">
            .dev
          </span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-muted hover:text-fg transition-colors duration-200"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={site.social.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-mono text-muted border border-border rounded-full px-4 py-1.5 hover:text-fg hover:border-signal/60 transition-colors"
          >
            GitHub ↗
          </a>

          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-mono text-muted border border-border rounded-full px-4 py-1.5 hover:text-fg hover:border-signal/60 transition-colors"
          >
            LinkedIn ↗
          </a>

          <a
  href="/karthik_resume_2026.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="text-sm font-mono text-muted border border-border rounded-full px-4 py-1.5 hover:text-fg hover:border-signal/60 transition-colors"
>
  Resume 
</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-fg p-2 -mr-2"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-bg border-b border-border"
          >
            <ul className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-base text-muted hover:text-fg transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li>
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-2.5 text-base text-muted hover:text-fg transition-colors"
                >
                  GitHub ↗
                </a>
              </li>

              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block py-2.5 text-base text-muted hover:text-fg transition-colors"
                >
                  LinkedIn ↗
                </a>

                <a
  href="/karthik_resume_2026.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="block py-2.5 text-base text-muted hover:text-fg transition-colors"
>
  Resume 
</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}