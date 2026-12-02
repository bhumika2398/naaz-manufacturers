import { ArrowRight, Factory, PencilRuler, Truck, Upload } from "lucide-react";

const STEPS = [
  { icon: Upload, title: "Requirement", body: "Send your size, quantity and artwork, or tell us your printer model." },
  { icon: PencilRuler, title: "Design & sample", body: "We confirm material, finish and layout, and share a sample or proof." },
  { icon: Factory, title: "Production", body: "Your labels, rolls or boxes are printed and finished to the agreed spec." },
  { icon: Truck, title: "Delivery", body: "Packed and sent to you, with a call or WhatsApp update." },
] as const;

/** 03 — dark process strip: four numbered steps with arrows. */
export function ProcessStrip({ number = "03" }: { number?: string }) {
  return (
    <section aria-labelledby="process-heading" className="border-y border-edge bg-surface text-white">
      <div className="wrap grid gap-10 py-9 lg:grid-cols-12 lg:py-10">
        <div className="lg:col-span-2">
          <p className="mono flex items-center gap-4 text-orange">
            {number}
            <span id="process-heading">How we work</span>
          </p>
        </div>
        <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-10 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-orange/50 text-orange">
                <s.icon className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="mono text-mist">0{i + 1}</p>
                <h3 className="mt-1 text-base font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-1.5 text-sm text-mist">{s.body}</p>
              </div>
              {i < STEPS.length - 1 && <ArrowRight aria-hidden className="absolute top-3 -right-5 hidden size-4 text-edge lg:block" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
