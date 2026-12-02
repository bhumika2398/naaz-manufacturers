import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE, whatsappLink } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Request a quote",
  description: `Request a quote from ${SITE.name} for labels, thermal rolls, ribbons, barcode printers or custom boxes in ${SITE.city}.`,
  alternates: { canonical: "/contact" },
};

/** Contact rows only render once the detail is filled in src/lib/constants.ts. */
export default function ContactPage() {
  const wa = whatsappLink();
  const rows = [
    SITE.phone && SITE.phoneIntl ? { icon: Phone, label: "Call", value: SITE.phone, href: `tel:${SITE.phoneIntl}` } : null,
    wa ? { icon: WhatsAppIcon, label: "WhatsApp", value: "Message us", href: wa, external: true } : null,
    SITE.email ? { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` } : null,
    { icon: MapPin, label: "Location", value: SITE.street || `${SITE.city}, ${SITE.region}` },
    SITE.hours ? { icon: Clock, label: "Hours", value: SITE.hours } : null,
  ].filter((r) => r !== null);

  return (
    <>
      <PageHeader eyebrow="Contact" art="printer" sku="RFQ" title={["Tell us what", "you need printed."]} lede="Fill in the form and we'll reply with a quote." />
      <section className="section-y pt-10!">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
          <aside aria-label="Contact details" className="space-y-6 lg:col-span-4 lg:col-start-9">
            <ul className="divide-y divide-line border-y border-ink">
              {rows.map(({ icon: Icon, label, value, ...r }) => (
                <li key={label} className="flex gap-4 py-4">
                  <Icon className="mt-1 size-4 shrink-0 text-ink" aria-hidden />
                  <div>
                    <p className="mono text-muted">{label}</p>
                    {"href" in r && r.href ? (
                      <a href={r.href} {...("external" in r ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="link-draw font-sans text-xl font-semibold">
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {/* Keyless Google Maps embed by search query. TODO: replace with the exact place embed */}
            <div className="aspect-[4/3] overflow-hidden rounded-[6px] border border-line bg-white">
              <iframe
                title={`Map: ${SITE.name}, ${SITE.city}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${SITE.name} ${SITE.city}`)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
