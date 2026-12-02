"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { callHref, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BasketDrawer } from "./BasketDrawer";
import { Wordmark } from "./Wordmark";

/** Black navbar: wordmark left, centred links, orange CTA right. Gains a frosted-glass blur on scroll. */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || pathname !== "/" ? "glass-bar" : "bg-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-orange focus:px-4 focus:py-3 focus:text-ink">
        Skip to content
      </a>
      <nav aria-label="Primary" className="wrap flex h-[72px] items-center justify-between gap-6">
        <Wordmark />
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("mono flex min-h-11 items-center border-b-2 text-[0.72rem] text-white transition-colors hover:text-orange", active ? "border-orange" : "border-transparent")}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <BasketDrawer />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              Request a Quote <ArrowRight data-arrow />
            </Link>
          </Button>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" aria-label="Open menu" className="grid size-11 place-items-center rounded-[3px] border border-white/30 text-white lg:hidden">
                <Menu className="size-5" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/70" />
              <Dialog.Content aria-describedby={undefined} className="glass fixed inset-2 z-[70] flex flex-col rounded-[6px] bg-ink/80 p-6 text-white">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="mono text-mist">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="Close menu" className="grid size-11 place-items-center rounded-[3px] border border-white/30">
                      <X className="size-5" />
                    </button>
                  </Dialog.Close>
                </div>
                <ul className="mt-10 border-t border-white/15">
                  {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((l, i) => (
                    <li key={l.href} className="border-b border-white/15">
                      <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-16 items-baseline gap-4 py-3 text-4xl font-normal tracking-[-0.03em] hover:text-orange">
                        <span className="mono text-orange">0{i + 1}</span>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto grid gap-3">
                  <Button asChild size="lg">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Request a Quote <ArrowRight data-arrow />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline-light">
                    <a href={callHref} onClick={() => setOpen(false)}>
                      <Phone /> Call Us
                    </a>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
