export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="grid min-h-[80vh] place-items-center">
      <div className="w-48">
        <div aria-hidden className="barcode-stripes h-10 w-full animate-pulse text-ink" />
        <p className="mono mt-3 text-center text-muted">Printing…</p>
      </div>
    </div>
  );
}
