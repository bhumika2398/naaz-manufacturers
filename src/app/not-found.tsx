import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[80vh] place-items-center py-32">
      <div className="border border-dashed border-ink max-w-lg bg-white p-10 text-center">
        <p className="mono text-muted">SKU 404 · label not found</p>
        <div aria-hidden className="barcode-stripes mx-auto mt-6 h-16 w-56 text-ink" />
        <h1 className="mt-6 text-h2">This page didn&apos;t print.</h1>
        <p className="mt-4 text-muted">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/">Back home</Link></Button>
          <Button asChild variant="outline"><Link href="/products">See products</Link></Button>
        </div>
      </div>
    </section>
  );
}
