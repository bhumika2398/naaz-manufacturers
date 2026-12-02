import Link from "next/link";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Letter-spaced uppercase wordmark: NAAZ MANUFACTURERS (reference-style single line, with a small mark). */
export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label={`${SITE.name} — home`} className={cn("flex min-h-11 items-center gap-3", tone === "light" ? "text-white" : "text-ink")}>
      <span aria-hidden className="relative grid size-8 place-items-center rounded-[3px] border border-current">
        <span className="barcode-stripes h-3.5 w-4" />
        <span className="absolute -right-0.5 -bottom-0.5 size-2 bg-orange" />
      </span>
      <span className="text-[0.85rem] font-semibold tracking-[0.22em] uppercase">
        Naaz <span className="font-light opacity-80">Manufacturers</span>
      </span>
    </Link>
  );
}
