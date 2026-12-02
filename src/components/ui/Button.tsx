import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Buttons: small radius, uppercase 13px / 600 with tracking. Hover changes colour and nudges the
 * arrow icon (`group` + `data-arrow`); nothing else moves. Min height 48px.
 */
export const buttonVariants = cva(
  "group inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-[3px] border px-6 text-[0.8125rem] font-semibold tracking-[0.05em] uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg[data-arrow]]:transition-transform [&_svg[data-arrow]]:duration-300 hover:[&_svg[data-arrow]]:translate-x-1",
  {
    variants: {
      variant: {
        /** Solid orange (black text 7.1:1) */
        primary: "border-orange bg-orange text-ink hover:border-orange-hover hover:bg-orange-hover",
        /** Black solid (on light / on orange) */
        ink: "border-ink bg-ink text-white hover:bg-surface",
        /** Outline on light sections */
        outline: "border-ink/70 bg-transparent text-ink hover:bg-ink hover:text-white",
        /** Outline on dark sections */
        "outline-light": "border-white/40 bg-transparent text-white hover:bg-white hover:text-ink",
      },
      size: { sm: "min-h-11 px-4", md: "", lg: "min-h-14 px-7" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
