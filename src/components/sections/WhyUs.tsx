import { Clock, MapPin, Puzzle, Rows3 } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";

/** Truthful points only — no stats. */
const POINTS = [
  { icon: MapPin, title: "Local to Bengaluru", body: "A supplier in your own city — easy to reach and easy to reorder from." },
  { icon: Rows3, title: "Small & large runs", body: "A few rolls for a new shop or regular supply for a warehouse." },
  { icon: Clock, title: "Quick quotes", body: "Send your size, quantity and printer model; we reply with a quote." },
  { icon: Puzzle, title: "The right match", body: "Advice on which label, ribbon and printer work together." },
] as const;

/** 07 — off-white; four points separated by thin vertical dividers with small orange outline icons. */
export function WhyUs({ number = "07" }: { number?: string }) {
  return (
    <section aria-labelledby="why-heading" className="section-y bg-white">
      <div className="wrap">
        <SectionHead id="why-heading" number={number} eyebrow="Why Naaz" title={["Straight answers,", "reliable supply"]} lede="Four honest reasons to work with us." />
        <ul className="mt-9 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {POINTS.map((p, i) => (
            <li key={p.title} className={i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}>
              <span className="grid size-11 place-items-center rounded-full border border-orange/40 text-orange-text">
                <p.icon className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em]">{p.title}</h3>
              <p className="mt-2 max-w-[28ch] text-[0.95rem] text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
