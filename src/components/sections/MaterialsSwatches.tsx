import { SectionHead } from "@/components/ui/SectionHead";
import { FINISHES, MATERIALS } from "@/data/materials";

/** Materials & finishes: flat swatch blocks in a hard grid. */
export function MaterialsSwatches({ number = "04" }: { number?: string }) {
  return (
    <section aria-labelledby="mat-heading" className="section-y border-b border-ink bg-snow">
      <div className="wrap">
        <SectionHead id="mat-heading" number={number} eyebrow="Materials & finishes" title={["Stock first.", "Then finish."]} lede="Common examples — ask if you need something specific." />
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <ul className="grid grid-cols-2 border border-ink bg-white shadow-card sm:grid-cols-3 lg:col-span-8">
            {MATERIALS.map((m) => (
              <li key={m.name} className="border-ink p-0 not-last:border-b max-sm:odd:border-r sm:not-nth-[3n]:border-r">
                <span aria-hidden className="block h-20 border-b border-ink" style={{ background: m.tone }} />
                <span className="block p-3">
                  <span className="block font-sans font-semibold">{m.name}</span>
                  <span className="block text-sm text-muted">{m.use}</span>
                </span>
              </li>
            ))}
          </ul>
          <ul className="border border-ink bg-white lg:col-span-4">
            {FINISHES.map((f) => (
              <li key={f.id} className="flex items-center gap-4 border-ink p-4 not-last:border-b">
                <span aria-hidden className="size-12 shrink-0 border border-ink" style={{ background: f.color }} />
                <span>
                  <span className="block font-sans text-xl font-semibold">{f.name}</span>
                  <span className="block text-sm text-muted">{f.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
