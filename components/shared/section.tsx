import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Container } from "./container";

/**
 * Standard vertical rhythm for homepage sections. Keeps py-* consistent
 * across Hero/About/Projects/Experience/etc. instead of each section
 * inventing its own spacing scale.
 */
export function Section({
  children,
  className,
  containerClassName,
  id,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-24 md:py-32", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
