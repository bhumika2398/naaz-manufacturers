"use client";

import { motion, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useScene3d } from "@/components/three/use3d";
import { Button } from "@/components/ui/Button";
import { MetalGears } from "@/components/ui/MetalArt";
import { ProductArt } from "@/components/ui/ProductArt";
import { CATEGORIES } from "@/data/categories";
import { HERO } from "@/lib/constants";
import { HERO_IMAGE } from "@/lib/media";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const HeroGears = dynamic(() => import("@/components/three/HeroGears"), { ssr: false });

/**
 * Cinematic black hero. Left: mono eyebrow + rule, light-weight headline, paragraph, orange button
 * with an underlined secondary link, and a three-column stat row with vertical dividers.
 * Right: dark brushed-metal gears with orange rim light bleeding off the edge — a still 3D scene
 * on desktop (one 1.2s intro, hover tilt, nothing else), the same artwork as a static image elsewhere.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const on3d = useScene3d();
  const up = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-edge bg-linear-to-b from-ink to-surface text-white">
      {/* Artwork: real photo if supplied, else 3D (desktop) or static metal image */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[64%]">
        {HERO_IMAGE ? (
          <Image src={HERO_IMAGE} alt="" fill priority sizes="64vw" className="photo-dark object-cover" />
        ) : on3d ? (
          <HeroGears />
        ) : (
          <MetalGears className="opacity-80 lg:opacity-100" />
        )}
      </div>
      {/* Fade so the text column stays readable */}
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-transparent lg:via-ink/40 lg:to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-ink to-transparent" />

      <div className="wrap flex min-h-[min(88svh,720px)] flex-col justify-center pt-28 pb-10 lg:pb-14">
        <div className="max-w-[640px]">
          <motion.p {...up(0)} className="mono mb-6 flex items-center gap-5 text-mist">
            {HERO.eyebrow}
            <span aria-hidden className="h-px w-20 bg-edge" />
          </motion.p>

          <h1 id="hero-title" className="text-display font-light">
            <span className="sr-only">{HERO.title.join(" ")}</span>
            {HERO.title.map((line, i) => (
              <span key={line} aria-hidden className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className={cn("block", i === HERO.title.length - 1 && "text-orange")}
                  initial={{ y: reduce ? "0%" : "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...up(0.45)} className="mt-5 max-w-[44ch] text-lg font-light text-mist">
            {HERO.support}
          </motion.p>

          <motion.div {...up(0.55)} className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button asChild size="lg">
              <Link href="/contact">
                Request a Quote <ArrowRight data-arrow />
              </Link>
            </Button>
            <span aria-hidden className="hidden h-8 w-px bg-edge sm:block" />
            <Link href="/products" className="group inline-flex min-h-11 items-center gap-2 border-b border-white/70 pb-0.5 text-sm font-medium transition-colors hover:border-orange hover:text-orange">
              View Products <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>

          <motion.dl {...up(0.7)} aria-label="In brief" className="mt-10 grid max-w-[620px] grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-0">
            {HERO.facts.map((f, i) => (
              <div key={f.caption} className={cn("sm:px-6", i === 0 ? "sm:pl-0" : "sm:border-l sm:border-edge")}>
                <dd className="text-lg leading-tight font-light">{f.value}</dd>
                <dt className="mono mt-3 text-[0.65rem] text-mist">{f.caption}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* White category card (links to each product category) */}
        <motion.nav
          {...up(0.85)}
          aria-label="Product categories"
          className="mt-10 rounded-[14px] bg-white p-3 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] sm:p-4 lg:absolute lg:right-[clamp(20px,4vw,56px)] lg:bottom-8 lg:mt-0 lg:w-[460px]"
        >
          <ul className="grid grid-cols-4 gap-2 sm:gap-3">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="group flex flex-col items-center gap-2 rounded-[8px] p-1.5 text-center transition-colors hover:bg-snow">
                  <span className="block aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-snow">
                    <ProductArt kind={c.art} className="bg-snow" />
                  </span>
                  <span className="text-[0.68rem] leading-tight font-semibold sm:text-xs">{c.title.split(" & ")[0]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </section>
  );
}
