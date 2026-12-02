import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Check, ChevronDown, Phone } from "lucide-react";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { AddToBasket } from "@/components/ui/AddToBasket";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductMedia } from "@/components/ui/ProductMedia";
import { SectionHead } from "@/components/ui/SectionHead";
import { TiltImage } from "@/components/ui/TiltImage";
import { getCategory } from "@/data/categories";
import { CATEGORY_INFO, ORDER_STEPS } from "@/data/info";
import { getProduct, PRODUCTS } from "@/data/products";
import { callHref, SITE, whatsappLink } from "@/lib/constants";
import { siteUrl } from "@/lib/utils";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return { title: "Product not found" };
  return { title: `${p.name} in Bengaluru`, description: `${p.summary} Add to your quote basket.`, alternates: { canonical: `/products/${p.slug}` } };
}

/** params are URL data → read behind Suspense (Cache Components). */
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<div aria-busy className="wrap min-h-[80vh] pt-32" />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const category = getCategory(p.category);
  const info = CATEGORY_INFO[p.category];
  const related = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug).concat(PRODUCTS.filter((x) => x.category !== p.category)).slice(0, 3);
  const wa = whatsappLink(`Hello Naaz Manufacturers, I'd like a quote for ${p.name} (${p.sku}): `);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.sku,
    description: p.description,
    category: category?.title,
    url: `${siteUrl}/products/${p.slug}`,
    brand: { "@type": "Brand", name: SITE.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Top: image + purchase panel */}
      <section className="bg-ink pt-28 pb-14 text-white md:pt-32">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mono mb-8 flex flex-wrap items-center gap-2 text-mist">
            <Link href="/products" className="link-draw hover:text-white">Products</Link> / <Link href={`/products?category=${p.category}`} className="link-draw hover:text-white">{category?.title}</Link> /{" "}
            <span className="text-white">{p.sku}</span>
          </nav>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <TiltImage max={6}>
                <ProductMedia photo={p.photo} art={p.art} tone="dark" alt={p.name} sizes="(min-width:1024px) 50vw, 100vw" priority className="aspect-[4/3] rounded-[14px] border border-edge shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]" />
              </TiltImage>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {info.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm font-light text-mist">
                    <Check className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden /> {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <p className="mono text-orange">{p.sku} · {category?.title}</p>
              <h1 className="mt-4 text-h2d font-light">{p.name}</h1>
              <p className="mt-5 max-w-[52ch] font-light text-mist">{p.description}</p>
              <div className="mt-6 rounded-[6px] bg-white text-ink">
                <div className="p-5 pt-1">
                  <AddToBasket product={p} />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="outline-light"><Link href={`/contact?product=${p.slug}`}>Quote this item only</Link></Button>
                <Button asChild variant="outline-light"><a href={callHref}><Phone /> Call Us</a></Button>
                {wa && (
                  <Button asChild variant="outline-light">
                    <a href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" /> WhatsApp</a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs + what to send + suitable for */}
      <section aria-labelledby="specs-heading" className="section-y bg-white">
        <div className="wrap grid gap-9 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead id="specs-heading" eyebrow="Specifications" title={["Technical details"]} lede="Typical values shown as examples — exact specs are confirmed with your quote." />
            <table className="mt-8 w-full border-t border-ink text-[0.95rem]">
              <caption className="sr-only">Specifications for {p.name}</caption>
              <tbody>
                {p.specs.map((s) => (
                  <tr key={s.label} className="border-b border-line">
                    <th scope="row" className="w-1/3 py-3.5 pr-4 text-left align-top font-normal text-muted">{s.label}</th>
                    <td className="py-3.5">{s.value}{s.example && <span className="text-muted"> *</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mono mt-4 text-[0.65rem] text-muted">* Example — to be confirmed</p>

            <h3 className="mt-8 text-xl font-semibold tracking-[-0.01em]">Suitable for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.suitableFor.map((s) => (
                <li key={s} className="rounded-full border border-line px-4 py-2 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-7">
              <p className="mono text-orange-text">Before you order</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em]">What to send us</h3>
              <ul className="mt-5 space-y-3">
                {info.whatToSend.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[0.95rem] text-muted">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" /> {w}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-7 w-full">
                <Link href={`/contact?product=${p.slug}`}>Send these details</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* How ordering works */}
      <section aria-labelledby="order-heading" className="section-y bg-snow">
        <div className="wrap">
          <SectionHead id="order-heading" eyebrow="How ordering works" title={["Four simple steps"]} lede="No online payment — we quote to your exact requirement first." />
          <ol className="mt-8 grid gap-8 md:grid-cols-4 md:gap-0">
            {ORDER_STEPS.map((s, i) => (
              <li key={s.title} className={i > 0 ? "md:border-l md:border-line md:pl-8" : "md:pr-8"}>
                <p className="mono text-orange-text">0{i + 1}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="section-y bg-white">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="faq-heading" eyebrow="Questions" title={["Good to know"]} />
          </div>
          <div className="border-t border-ink lg:col-span-8">
            {info.faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown aria-hidden className="size-5 shrink-0 text-orange-text transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-[62ch] pb-5 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="section-y border-t border-line bg-snow">
          <div className="wrap">
            <SectionHead id="related" eyebrow="You may also need" title={["Related products"]} />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => <li key={r.slug}><ProductCard product={r} /></li>)}
            </ul>
          </div>
        </section>
      )}
      <QuoteCta />
    </>
  );
}
