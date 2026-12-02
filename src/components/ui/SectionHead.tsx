import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow (mono, uppercase, orange, with a 1px rule extending right) → headline → lede.
 * `tone="dark"`: light-weight large headline on black. `tone="light"`: bold compact headline.
 * `accent` words render orange (last line by default on dark).
 */
export function SectionHead({
  number,
  eyebrow,
  title,
  lede,
  id,
  className,
  tone = "light",
  as: Tag = "h2",
  accentLast = false,
}: {
  number?: string;
  eyebrow: string;
  title: readonly string[];
  lede?: ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark" | "onOrange";
  as?: "h1" | "h2";
  accentLast?: boolean;
}) {
  const dark = tone === "dark";
  const onOrange = tone === "onOrange";
  return (
    <header className={cn("w-full", className)}>
      <p className={cn("mono mb-4 flex items-center gap-4", dark ? "text-orange" : onOrange ? "text-ink" : "text-orange-text")}>
        {number && <span>{number}</span>}
        <span className={dark ? "text-mist" : onOrange ? "text-ink" : "text-orange-text"}>{eyebrow}</span>
        <span aria-hidden className={cn("h-px flex-1", dark ? "bg-edge" : onOrange ? "bg-ink/30" : "bg-line")} />
      </p>
      <Tag
        id={id}
        className={cn(
          "max-w-[18ch]",
          dark || onOrange ? "text-h2d font-light" : "text-h2 font-semibold",
          Tag === "h1" && "text-display max-w-none",
        )}
      >
        {title.map((line, i) => (
          <span key={line} className={cn("block", accentLast && i === title.length - 1 && (dark ? "text-orange" : "text-orange-text"))}>
            {line}
          </span>
        ))}
      </Tag>
      {lede && <p className={cn("mt-4 max-w-[56ch]", dark ? "text-mist" : onOrange ? "text-ink/80" : "text-muted")}>{lede}</p>}
    </header>
  );
}
