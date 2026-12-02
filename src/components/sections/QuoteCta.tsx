import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MetalMark } from "@/components/ui/MetalArt";
import { callHref, SITE, whatsappLink } from "@/lib/constants";

/** Full-bleed orange CTA band with a big dark-metal mark on the right. */
export function QuoteCta(_props: { number?: string }) {
  void _props;
  const wa = whatsappLink();
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-orange text-ink">
      <div aria-hidden className="absolute inset-y-0 right-[-4%] hidden w-[52%] items-center lg:flex">
        <MetalMark />
      </div>
      <div className="wrap grid min-h-[min(70svh,620px)] items-center gap-10 py-[clamp(40px,5vw,72px)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mono mb-8 flex items-center gap-4 text-ink">
            Let&apos;s build together
            <span aria-hidden className="h-px w-20 bg-ink/35" />
          </p>
          <h2 id="cta-heading" className="text-display max-w-[13ch] font-light">
            Have a requirement? Let&apos;s make it.
          </h2>
          <p className="mt-7 max-w-[44ch] text-lg font-light text-ink/85">Send your size, quantity and printer model — we&apos;ll come back with a quote.</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button asChild size="lg" variant="ink">
              <Link href="/contact">
                Request a Quote <ArrowRight data-arrow />
              </Link>
            </Button>
            <a href={callHref} className="link-draw inline-flex min-h-11 items-center gap-2 text-sm font-medium">
              <Phone className="size-4" aria-hidden /> {SITE.phone || "Or call us"}
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex min-h-11 items-center text-sm font-medium">
                WhatsApp us
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
