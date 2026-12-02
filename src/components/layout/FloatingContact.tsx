import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { callHref, whatsappLink } from "@/lib/constants";

/**
 * Always-visible contact buttons.
 * - Mobile: a full-width bar at the bottom with Call + WhatsApp (thumb reach, ≥ 48px tall).
 * - Tablet / laptop / desktop: two round buttons stacked at the bottom-right corner.
 */
export function FloatingContact() {
  const wa = whatsappLink();
  return (
    <>
      {/* Mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-edge bg-edge pb-[env(safe-area-inset-bottom)] md:hidden">
        <a href={callHref} className="flex min-h-14 items-center justify-center gap-2 bg-ink text-[0.8125rem] font-semibold tracking-[0.05em] text-white uppercase">
          <Phone className="size-4 text-orange" aria-hidden /> Call Now
        </a>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 bg-[#25D366] text-[0.8125rem] font-semibold tracking-[0.05em] text-ink uppercase">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        ) : (
          <Link href="/contact" className="flex min-h-14 items-center justify-center bg-orange text-[0.8125rem] font-semibold tracking-[0.05em] text-ink uppercase">
            Get a Quote
          </Link>
        )}
      </div>

      {/* Tablet / desktop floating buttons */}
      <div className="fixed right-5 bottom-5 z-40 hidden flex-col gap-3 md:flex lg:right-8 lg:bottom-8">
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid size-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105"
          >
            <WhatsAppIcon className="size-7" />
          </a>
        )}
        <a
          href={callHref}
          aria-label="Call us"
          className="grid size-14 place-items-center rounded-full bg-orange text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105"
        >
          <Phone className="size-6" aria-hidden />
        </a>
      </div>
    </>
  );
}
