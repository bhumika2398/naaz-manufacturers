"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { DURATION, EASE } from "@/lib/motion";

/** Subtle once-only reveal: fade + 12px rise. Never repeats, never loops. */
export function Reveal({ delay = 0, children, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: DURATION.base, delay, ease: EASE }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
