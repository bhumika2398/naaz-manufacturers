import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CATEGORIES } from "@/data/categories";
import { callHref, NAV_LINKS, SITE, whatsappLink } from "@/lib/constants";
import { Wordmark } from "./Wordmark";

/** Black footer: wordmark + link columns + contact placeholders + a huge wordmark. */
export function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="relative z-20 border-t border-edge bg-ink pb-24 text-white md:pb-0">
      <div className="wrap grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark />
          <p className="mt-6 max-w-xs text-mist">Labels, barcode consumables, printers and custom packaging — {SITE.city}.</p>
        </div>
        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="mono mb-4 text-orange">Quick links</h2>
          <ul className="space-y-0.5">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((l) => (
              <li key={l.href}><Link href={l.href} className="link-draw inline-flex min-h-11 items-center text-mist hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Products" className="lg:col-span-3">
          <h2 className="mono mb-4 text-orange">Products</h2>
          <ul className="space-y-0.5">
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link href={`/products?category=${c.id}`} className="link-draw inline-flex min-h-11 items-center text-mist hover:text-white">{c.title}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className="mono mb-4 text-orange">Contact</h2>
          <address className="flex flex-col items-start gap-0.5 not-italic">
            {/* TODO: street address, phone, WhatsApp, email and hours — set in src/lib/constants.ts */}
            <p className="flex items-center gap-3 py-2 text-mist"><MapPin className="size-4 text-orange" aria-hidden />{SITE.street || `${SITE.city}, ${SITE.region}`}</p>
            <a href={callHref} className="link-draw inline-flex min-h-11 items-center gap-3 text-mist hover:text-white"><Phone className="size-4 text-orange" aria-hidden />{SITE.phone || "Request a call back"}</a>
            {SITE.email && <a href={`mailto:${SITE.email}`} className="link-draw inline-flex min-h-11 items-center gap-3 text-mist hover:text-white"><Mail className="size-4 text-orange" aria-hidden />{SITE.email}</a>}
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex min-h-11 items-center gap-3 text-mist hover:text-white"><WhatsAppIcon className="size-4 text-orange" />WhatsApp</a>}
            {SITE.hours && <p className="py-2 text-mist">{SITE.hours}</p>}
          </address>
        </div>
      </div>
      <div className="wrap border-t border-edge">
        <div className="mono flex flex-col justify-between gap-2 py-6 text-mist sm:flex-row">
          <span>© {SITE.name}</span>
          <span>{SITE.city} · India</span>
        </div>
      </div>
    </footer>
  );
}
