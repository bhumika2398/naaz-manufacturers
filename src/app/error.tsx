"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section className="wrap grid min-h-[80vh] place-items-center py-32">
      <div className="max-w-lg text-center">
        <p className="mono text-muted">Paper jam</p>
        <h1 className="mt-4 text-h2">Something went wrong.</h1>
        <p className="mt-4 text-muted">Try again, or contact {SITE.name} from the contact page.</p>
        <Button onClick={reset} className="mt-8">Try again</Button>
      </div>
    </section>
  );
}
