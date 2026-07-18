import { cn } from "@/lib/utils";
import type { ReactNode, ElementType } from "react";

/**
 * Single source of truth for the page's horizontal rhythm.
 * Every section (Nav, Footer, Hero, About, Projects, ...) should
 * compose through this rather than repeating max-w/px values, so the
 * layout grid can be tuned in one place.
 */
export function Container({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-6xl px-6", className)}>
      {children}
    </Tag>
  );
}
