import { Plus } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { CAPABILITIES } from "@/data/process";

/** Packaging capabilities as a thick-rule accordion on black (native <details>, no JS). */
export function CapabilitiesAccordion({ number = "01" }: { number?: string }) {
  return (
    <section aria-labelledby="caps-heading" className="section-y border-b border-ink bg-snow text-ink">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead id="caps-heading" number={number} eyebrow="Capabilities" title={["Print. Foil.", "Punch. Fold."]} lede="Custom boxes made to size, for small and large runs." />
        </div>
        <div className="border-t border-white lg:col-span-7">
          {CAPABILITIES.map((c, i) => (
            <details key={c.id} className="group border-b border-white" open={i === 0}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="mono w-8">0{i + 1}</span>
                <span className="flex-1 font-sans text-2xl font-semibold md:text-3xl">{c.title}</span>
                <span className="grid size-11 place-items-center border border-white transition-colors group-open:bg-orange group-open:text-ink">
                  <Plus aria-hidden className="size-5 transition-transform group-open:rotate-45" />
                </span>
              </summary>
              <div className="grid gap-3 pb-6 pl-13 md:grid-cols-[1fr_auto] md:gap-6">
                <p className="max-w-[52ch] text-muted">{c.body}</p>
                <p className="mono self-end text-muted">{c.spec}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
