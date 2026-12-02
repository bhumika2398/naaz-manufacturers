"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useScene3d } from "@/components/three/use3d";
import { ProductArt } from "@/components/ui/ProductArt";
import { SectionHead } from "@/components/ui/SectionHead";
import { BOX_PROCESS } from "@/data/process";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BoxFoldScene = dynamic(() => import("@/components/three/BoxFoldScene"), { ssr: false });

/**
 * Packaging process (light section). On desktop the section pins and scrolling scrubs a 3D board
 * (on a dark stage) through print → foil → die-cut → fold; it stops when you stop. Elsewhere: a
 * static step list with an illustration.
 */
export function PackagingSteps({ number = "04" }: { number?: string }) {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const invalidate = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const on3d = useScene3d();

  useGSAP(
    () => {
      if (!on3d) return;
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          invalidate.current();
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          setActive(Math.min(BOX_PROCESS.length - 1, Math.floor(self.progress * BOX_PROCESS.length)));
        },
      });
      return () => st.kill();
    },
    { scope: section, dependencies: [on3d] },
  );

  return (
    <section ref={section} aria-labelledby="pack-heading" className="bg-white lg:h-svh">
      <div className="wrap section-y grid h-full items-center gap-8 lg:grid-cols-12 lg:py-0">
        <div className="lg:col-span-5">
          <SectionHead id="pack-heading" number={number} eyebrow="Packaging process" title={["From flat sheet", "to finished box."]} lede={on3d ? "Keep scrolling: print, foil, die-cut, fold." : "Print, foil, die-cut and fold — five steps from artwork to a box ready to pack."} />
          <ol className="mt-6 border-t border-ink">
            {BOX_PROCESS.map((s, i) => (
              <li key={s.id} className={cn("grid grid-cols-[3rem_1fr] border-b border-line py-3 transition-opacity duration-300", on3d && i !== active && "opacity-40")}>
                <span className="mono pt-1 text-orange-text">{s.number}</span>
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.01em]">{s.title}</h3>
                  <p className={cn("mt-0.5 text-[0.9rem] text-muted", on3d && i !== active && "sr-only")}>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
          {on3d && (
            <div aria-hidden className="mt-5">
              <div className="mono mb-2 flex justify-between text-muted">
                <span>Step {BOX_PROCESS[active].number} / 05</span>
                <span>{BOX_PROCESS[active].title}</span>
              </div>
              <div className="h-1 rounded-full bg-line">
                <div ref={bar} className="h-full origin-left scale-x-0 rounded-full bg-orange" />
              </div>
            </div>
          )}
        </div>

        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-linear-to-b from-ink to-surface shadow-[0_30px_70px_-30px_rgba(11,14,20,0.6)] lg:aspect-auto lg:h-[70vh]">
            <div aria-hidden className="orange-glow absolute top-1/2 left-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 opacity-50" />
            {on3d ? <BoxFoldScene progressRef={progress} invalidateRef={invalidate} /> : <ProductArt tone="dark" kind="die" title="Die-cut box illustration" className="bg-transparent" />}
          </div>
        </div>
      </div>
    </section>
  );
}
