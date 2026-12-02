import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { WhyUs } from "@/components/sections/WhyUs";
import { Faq } from "@/components/ui/Faq";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductArt } from "@/components/ui/ProductArt";
import { RealPhoto } from "@/components/ui/RealPhoto";
import { SectionHead } from "@/components/ui/SectionHead";
import { TiltImage } from "@/components/ui/TiltImage";
import { CATEGORIES } from "@/data/categories";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About us",
  description: `${SITE.name} supplies and prints labels, barcode consumables, printers and custom packaging in ${SITE.city}.`,
  alternates: { canonical: "/about" },
};

const HOW = [
  { title: "You tell us what you need", body: "Size, quantity, printer model, or a photo of your current label or box." },
  { title: "We match it", body: "We suggest the right label, ribbon, printer or board so everything works together." },
  { title: "We quote and confirm", body: "A clear quote, plus a sample or proof where it makes sense." },
  { title: "We produce and deliver", body: "Your order is made, packed and delivered, with updates by call or WhatsApp." },
] as const;

const ABOUT_FAQ = [
  { q: "What does Naaz Manufacturers supply?", a: "Barcode labels, stickers, paper and luggage tags, thermal paper rolls, TTR ribbons, printer ribbons, barcode printers and solutions, and custom printed boxes." },
  { q: "Do I need to know exact specifications?", a: "No. Send what you have — a size, a photo, or your printer model — and we will help work out the rest." },
  { q: "How do I get a price?", a: "We quote to your requirement. Add products to the quote basket or use the contact form, and we will reply with a quote." },
  { q: "Where are you located and who do you serve?", a: `We are based in ${SITE.city}, ${SITE.region}. Ask us about delivery to your location.` },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" sku={`${SITE.city.toUpperCase()} · ${SITE.region.toUpperCase()}`} title={["Labels and packaging,", "made right."]} lede={`${SITE.name} — labels, barcodes and packaging for businesses in ${SITE.city}.`} />

      {/* Who we are */}
      <section aria-labelledby="who-heading" className="section-y bg-white">
        <div className="wrap grid gap-9 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="who-heading" number="01" eyebrow="Who we are" title={["One supplier for", "everything you label", "and pack"]} />
            <div className="mt-8 space-y-5 text-muted">
              <p>
                {SITE.name} supplies barcode labels, stickers, tags, thermal rolls, ribbons and barcode printers, and makes printed boxes to order —
                matched to your printer, your product and your quantity.
              </p>
              <p>Most work starts with a simple message: a size, a photo, or a printer model. From there we help you choose what works and quote for what you need.</p>
              {/* TODO: add Naaz Manufacturers' story — founding year, founder, team, specialities (verified facts only) */}
            </div>
            <Link href="/products" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-wide uppercase">
              See what we supply <ArrowRight className="size-4 text-orange-text" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7">
            <div className="col-span-2">
              <RealPhoto slot="shop" alt={`${SITE.name} workshop`} sizes="50vw" className="aspect-[3/2]" />
            </div>
            <RealPhoto slot="signboard" alt={`${SITE.name} signboard`} sizes="25vw" className="aspect-[4/5]" />
            <RealPhoto slot="team" alt={`${SITE.name} team preparing an order`} sizes="25vw" className="aspect-[4/5]" />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section aria-labelledby="what-heading" className="section-y bg-snow">
        <div className="wrap">
          <SectionHead id="what-heading" number="02" eyebrow="What we do" title={["Four product areas,", "one point of contact"]} />
          <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="group block">
                  <TiltImage max={7} className="aspect-[4/3]">
                    <div className="h-full overflow-hidden rounded-[10px] border border-line bg-white">
                      <ProductArt kind={c.art} title={c.title} />
                    </div>
                  </TiltImage>
                  <p className="mono mt-5 text-orange-text">{c.number}</p>
                  <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] group-hover:text-orange-text">{c.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{c.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="how-heading" className="section-y bg-snow">
        <div className="wrap">
          <SectionHead id="how-heading" number="03" eyebrow="How we work" title={["From your message", "to your delivery"]} />
          <ol className="mt-9 grid gap-10 md:grid-cols-4 md:gap-0">
            {HOW.map((s, i) => (
              <li key={s.title} className={i > 0 ? "md:border-l md:border-line md:pl-8" : "md:pr-8"}>
                <p className="mono text-orange-text">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhyUs number="04" />

      <section aria-labelledby="aboutfaq-heading" className="section-y bg-white">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="aboutfaq-heading" number="05" eyebrow="Questions" title={["Common", "questions"]} />
          </div>
          <div className="lg:col-span-8">
            <Faq items={ABOUT_FAQ} />
          </div>
        </div>
      </section>
      <QuoteCta />
    </>
  );
}
