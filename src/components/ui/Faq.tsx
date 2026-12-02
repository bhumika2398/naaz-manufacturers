import { ChevronDown } from "lucide-react";

/** Thick-top-rule FAQ list built on native <details> (keyboard accessible, no JS). */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t border-ink">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown aria-hidden className="size-5 shrink-0 text-orange-text transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-[62ch] pb-5 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
