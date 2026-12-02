import type { ReactNode } from "react";

/** Input: hairline border, orange focus ring, orange-text error border. */
export const inputCls =
  "min-h-12 w-full rounded-[6px] border border-ink bg-white px-4 text-base text-ink outline-none transition-shadow placeholder:text-muted focus:shadow-card aria-[invalid=true]:border-orange aria-[invalid=true]:shadow-[3px_3px_0_#F26B1D]";

/** Label + control + inline error (linked via `${id}-error`). */
export function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="mono">
        {label} {optional && <span className="tracking-normal normal-case opacity-70">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mono bg-ink px-2 py-1 text-white">
          ! {error}
        </p>
      )}
    </div>
  );
}

export const ariaFor = (id: string, error?: string) => ({
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${id}-error` : undefined,
});
