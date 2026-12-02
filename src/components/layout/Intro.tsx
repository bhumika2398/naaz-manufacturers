"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/lib/motion";

const KEY = "naaz-intro-seen";
const PLAY_MS = 3200;

/**
 * Landing screen. Shown once per browser session (or any time with `?intro` in the URL).
 * Sequence: mono counter 000→100 with an orange progress line → "NAAZ" slides up letter by letter,
 * "MANUFACTURERS" and the tagline fade in → an orange curtain wipes upward to reveal the site.
 * Click, press Enter/Esc, or use the Enter button to skip. Skipped for reduced motion.
 * The real page HTML is rendered underneath, so SEO is unaffected.
 */
export function Intro() {
  const [phase, setPhase] = useState<"play" | "wipe" | "done">("play");
  const [count, setCount] = useState(0);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    setPhase("wipe");
    window.setTimeout(() => setPhase("done"), 1300);
  };

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const forced = new URLSearchParams(window.location.search).has("intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ((seen && !forced) || reduce) {
      finished.current = true;
      const id = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(id);
    }
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / PLAY_MS);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);
    const onKey = (e: KeyboardEvent) => (e.key === "Escape" || e.key === "Enter") && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (phase !== "play") document.documentElement.style.overflow = "";
  }, [phase]);

  return (
    <>
      <noscript>
        <style>{".naaz-intro{display:none!important}"}</style>
      </noscript>
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            aria-hidden
            className="naaz-intro fixed inset-0 z-[100] overflow-hidden"
            initial={false}
            animate={phase === "wipe" ? { y: "-100%" } : { y: "0%" }}
            transition={{ duration: 0.8, delay: phase === "wipe" ? 0.5 : 0, ease: EASE }}
          >
            <div className="absolute inset-0 bg-ink text-white">
              <div aria-hidden className="grid-texture absolute inset-0" />
              <div aria-hidden className="orange-glow absolute top-1/2 left-1/2 aspect-square w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-60" />
              <div className="relative flex h-full flex-col items-center justify-center px-6">
                <div className="overflow-hidden pb-3">
                  <div className="flex text-[clamp(4.5rem,19vw,14rem)] leading-[0.9] font-light tracking-[-0.05em]">
                    {"NAAZ".split("").map((ch, i) => (
                      <motion.span key={i} initial={{ y: "115%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.35 + i * 0.09, ease: EASE }}>
                        {ch}
                      </motion.span>
                    ))}
                    <motion.span className="text-orange" initial={{ y: "115%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, delay: 0.75, ease: EASE }}>
                      .
                    </motion.span>
                  </div>
                </div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 1.2 }} className="mono mt-3 tracking-[0.5em] text-mist">
                  Manufacturers
                </motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 1.6 }} className="mono mt-8 text-orange">
                  Labels · Barcodes · Packaging
                </motion.p>
                <motion.button
                  type="button"
                  onClick={finish}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 2.0 }}
                  className="mono mt-10 min-h-11 cursor-pointer border border-white/30 px-6 text-white transition-colors hover:border-orange hover:text-orange"
                >
                  Enter site →
                </motion.button>
              </div>
              <p className="mono absolute bottom-8 left-[clamp(20px,4vw,56px)]">{String(count).padStart(3, "0")}</p>
              <p className="mono absolute right-[clamp(20px,4vw,56px)] bottom-8 text-mist">Press Enter to skip</p>
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-edge">
                <div className="h-full bg-orange" style={{ width: `${count}%` }} />
              </div>
            </div>
            <motion.div
              className="absolute inset-0 bg-orange"
              initial={{ y: "100%" }}
              animate={phase === "wipe" ? { y: "0%" } : { y: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
