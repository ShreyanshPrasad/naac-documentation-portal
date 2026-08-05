import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The app's type scale, implemented as components rather than left as
 * ad-hoc Tailwind classes. Every heading/paragraph in the app should use
 * one of these — never hand-write `text-2xl font-semibold` inline for a
 * heading, since that's how a type scale silently drifts over time.
 *
 * Scale (Tailwind classes → usage):
 *   H1  text-3xl/4xl font-bold      — page titles
 *   H2  text-2xl font-semibold      — section titles
 *   H3  text-xl font-semibold       — card/subsection titles
 *   H4  text-lg font-medium         — minor headings
 *   Lead text-lg text-muted-foreground — intro paragraphs
 *   P   text-sm leading-relaxed      — body copy
 *   Muted text-sm text-muted-foreground — secondary/meta text
 *   Small text-xs                    — captions, timestamps, counts
 *   InlineCode font-mono text-xs     — file names, paths, code
 */

interface TextProps {
  children: ReactNode;
  className?: string;
  /** Render as a different element while keeping the same visual style. */
  as?: ElementType;
}

export function H1({ children, className, as: Comp = "h1" }: TextProps) {
  return (
    <Comp
      className={cn(
        "text-3xl font-bold tracking-tight sm:text-4xl",
        className,
      )}
    >
      {children}
    </Comp>
  );
}

export function H2({ children, className, as: Comp = "h2" }: TextProps) {
  return (
    <Comp className={cn("text-2xl font-semibold tracking-tight", className)}>
      {children}
    </Comp>
  );
}

export function H3({ children, className, as: Comp = "h3" }: TextProps) {
  return (
    <Comp className={cn("text-xl font-semibold tracking-tight", className)}>
      {children}
    </Comp>
  );
}

export function H4({ children, className, as: Comp = "h4" }: TextProps) {
  return (
    <Comp className={cn("text-lg font-medium tracking-tight", className)}>
      {children}
    </Comp>
  );
}

export function Lead({ children, className, as: Comp = "p" }: TextProps) {
  return (
    <Comp className={cn("text-lg text-muted-foreground", className)}>
      {children}
    </Comp>
  );
}

export function P({ children, className, as: Comp = "p" }: TextProps) {
  return (
    <Comp className={cn("text-sm leading-relaxed", className)}>{children}</Comp>
  );
}

export function Muted({ children, className, as: Comp = "p" }: TextProps) {
  return (
    <Comp className={cn("text-sm text-muted-foreground", className)}>
      {children}
    </Comp>
  );
}

export function Small({ children, className, as: Comp = "span" }: TextProps) {
  return <Comp className={cn("text-xs", className)}>{children}</Comp>;
}

export function InlineCode({ children, className }: TextProps) {
  return (
    <code
      className={cn(
        "rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground",
        className,
      )}
    >
      {children}
    </code>
  );
}
