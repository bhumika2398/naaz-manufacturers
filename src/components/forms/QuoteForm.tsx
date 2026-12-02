"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2, Trash2, Upload } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/data/products";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { CONTACT_PREFERENCE, PRODUCT_INTEREST, quoteSchema, type QuoteData, type QuoteInput } from "@/lib/validations";
import type { ApiResponse } from "@/types";
import { basketSummary, clearBasket, useBasket } from "@/lib/basket";
import { ariaFor, Field, inputCls } from "./fields";

const STEPS = ["Your details", "Requirement", "Artwork", "Confirm"] as const;
const STEP_FIELDS: FieldPath<QuoteInput>[][] = [
  ["name", "phone", "email", "company", "preference"],
  ["product", "quantity", "size", "message"],
  ["attachments"],
  [],
];
const MAX_FILES = 5;
const MAX_SIZE = 20 * 1024 * 1024;

const SLUG_TO_INTEREST: Record<string, (typeof PRODUCT_INTEREST)[number]> = {
  "barcode-labels": "Barcode labels",
  "custom-stickers": "Stickers",
  "paper-tags": "Paper / luggage tags",
  "luggage-tags": "Paper / luggage tags",
  "thermal-paper-rolls": "Thermal paper rolls",
  "ttr-ribbon-rolls": "TTR / printer ribbons",
  "printer-ribbons": "TTR / printer ribbons",
  "barcode-printers": "Barcode printer",
  "barcode-solutions": "Barcode solution (label + ribbon + printer)",
  "custom-boxes": "Custom boxes / printing",
  "offset-printing": "Custom boxes / printing",
  foiling: "Custom boxes / printing",
  punching: "Custom boxes / printing",
};

const fmt = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.ceil(b / 1e3)} KB`);

/** 4-step quote: details → requirement → artwork upload UI → confirm. */
export function QuoteForm() {
  const id = useId();
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  const basket = useBasket();

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    getValues,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteData>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", email: "", company: "", quantity: "", size: "", message: "", attachments: [], website: "" },
  });

  // Prefill from ?product=slug (read on the client to keep the page static).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (!slug) return;
    const interest = SLUG_TO_INTEREST[slug];
    if (interest) setValue("product", interest);
    const p = PRODUCTS.find((x) => x.slug === slug);
    if (p) setValue("message", `Enquiry for ${p.name} (${p.sku}). `);
  }, [setValue]);

  // A non-empty quote basket prefills the requirement.
  useEffect(() => {
    if (!basket.length) return;
    setValue("message", `Quote request for:
${basketSummary(basket)}
`);
    setValue("product", SLUG_TO_INTEREST[basket[0].slug.split("#")[0]] ?? "Not sure — need advice");
  }, [basket, setValue]);

  useEffect(() => {
    if (mounted.current) heading.current?.focus();
    mounted.current = true;
  }, [step]);

  const syncFiles = (next: File[]) => {
    setFiles(next);
    setValue("attachments", next.map((f) => ({ name: f.name, size: f.size, type: f.type || "application/octet-stream" })));
  };
  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setFileError(null);
    const incoming = Array.from(list);
    const big = incoming.find((f) => f.size > MAX_SIZE);
    if (big) return setFileError(`${big.name} is over 20 MB.`);
    if (files.length + incoming.length > MAX_FILES) setFileError(`Up to ${MAX_FILES} files.`);
    syncFiles([...files, ...incoming].slice(0, MAX_FILES));
  };

  const next = async () => {
    if (await trigger(STEP_FIELDS[step])) setStep((s) => s + 1);
  };

  const onSubmit = async (data: QuoteData) => {
    setResult(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json()) as ApiResponse;
      if (!json.ok && json.errors) {
        for (const [k, v] of Object.entries(json.errors)) setError(k as FieldPath<QuoteInput>, { message: v[0] });
      }
      if (json.ok) clearBasket();
      setResult({ ok: json.ok, message: json.message });
    } catch {
      setResult({ ok: false, message: "Network error — please call or WhatsApp us." });
    }
  };

  if (result?.ok) {
    return (
      <div role="status" className="rounded-[6px] border border-line bg-snow p-10">
        <Check className="size-10 text-orange" aria-hidden />
        <h2 className="mt-4 text-h2">Thank you.</h2>
        <p className="mt-3 max-w-[52ch] text-muted">{result.message}</p>
      </div>
    );
  }

  const v = getValues();
  const err = (k: keyof QuoteInput) => errors[k]?.message as string | undefined;
  const fid = (k: string) => `${id}-${k}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-[6px] border border-line bg-snow">
      <ol className="grid grid-cols-4 border-b border-line">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className={cn("relative px-3 py-4", i <= step ? "text-ink" : "text-muted")}>
            <span className="mono">0{i + 1}</span>
            <span className="ml-2 hidden text-sm sm:inline">{s}</span>
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left bg-orange transition-transform duration-500", i <= step ? "scale-x-100" : "scale-x-0")} />
          </li>
        ))}
      </ol>

      <div className="p-5 md:p-8">
        <h2 ref={heading} tabIndex={-1} className="text-3xl outline-none">
          {["Who should we reply to?", "What do you need?", "Attach your artwork", "Check and send"][step]}
        </h2>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register("website")} />

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.4, ease: EASE }} className="mt-6">
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={fid("name")} label="Name" error={err("name")}>
                  <input id={fid("name")} autoComplete="name" className={inputCls} {...ariaFor(fid("name"), err("name"))} {...register("name")} />
                </Field>
                <Field id={fid("phone")} label="Phone / WhatsApp" error={err("phone")}>
                  <input id={fid("phone")} type="tel" autoComplete="tel" className={inputCls} {...ariaFor(fid("phone"), err("phone"))} {...register("phone")} />
                </Field>
                <Field id={fid("email")} label="Email" optional error={err("email")}>
                  <input id={fid("email")} type="email" autoComplete="email" className={inputCls} {...ariaFor(fid("email"), err("email"))} {...register("email")} />
                </Field>
                <Field id={fid("company")} label="Business name" optional>
                  <input id={fid("company")} autoComplete="organization" className={inputCls} {...register("company")} />
                </Field>
                <fieldset className="sm:col-span-2">
                  <legend className="mono text-muted">Reply by</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {CONTACT_PREFERENCE.map((p) => (
                      <label key={p} className="flex cursor-pointer items-center gap-2 rounded-[6px] border border-line px-4 py-2.5 has-checked:border-ink has-checked:bg-white">
                        <input type="radio" value={p} className="accent-orange" {...register("preference")} />
                        {p}
                      </label>
                    ))}
                  </div>
                  {err("preference") && <p role="alert" className="mt-2 text-sm text-ink">{err("preference")}</p>}
                </fieldset>
              </div>
            )}

            {step === 1 && (
              <div>
                {basket.length > 0 && (
                  <div className="mb-6 border border-line bg-snow p-4">
                    <p className="mono text-orange-text">From your quote basket ({basket.length})</p>
                    <ul className="mt-3 space-y-1 text-sm">
                      {basket.map((i) => (
                        <li key={i.slug} className="flex justify-between gap-4">
                          <span>{i.name} <span className="text-muted">{i.sku}</span></span>
                          <span className="mono text-muted">qty {i.qty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id={fid("product")} label="Product" error={err("product")}>
                  <select id={fid("product")} defaultValue="" className={inputCls} {...ariaFor(fid("product"), err("product"))} {...register("product")}>
                    <option value="" disabled>Choose…</option>
                    {PRODUCT_INTEREST.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </Field>
                <Field id={fid("quantity")} label="Approx. quantity" error={err("quantity")}>
                  <input id={fid("quantity")} placeholder="e.g. 20 rolls, 1,000 boxes" className={inputCls} {...ariaFor(fid("quantity"), err("quantity"))} {...register("quantity")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id={fid("size")} label="Size / printer model" optional>
                    <input id={fid("size")} placeholder="e.g. 50 × 25 mm, 1 inch core, TSC TE244" className={inputCls} {...register("size")} />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id={fid("message")} label="Details" error={err("message")}>
                    <textarea id={fid("message")} rows={4} className={`${inputCls} h-auto py-3`} {...ariaFor(fid("message"), err("message"))} {...register("message")} />
                  </Field>
                </div>
              </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <label
                  htmlFor={fid("files")}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    addFiles(e.dataTransfer.files);
                  }}
                  className="border border-dashed border-ink flex cursor-pointer flex-col items-center gap-2 bg-white p-10 text-center"
                >
                  <Upload aria-hidden className="size-6" />
                  <span className="font-medium">Drop artwork here or browse</span>
                  <span className="mono text-muted">PDF · AI · EPS · SVG · PNG · JPG · CDR — up to 5 × 20 MB</span>
                  <input id={fid("files")} type="file" multiple accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.cdr" className="sr-only" onChange={(e) => addFiles(e.target.files)} />
                </label>
                {fileError && <p role="alert" className="mt-3 text-sm text-ink">{fileError}</p>}
                {files.length > 0 && (
                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {files.map((f, i) => (
                      <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-4 py-2 text-sm">
                        <span className="truncate">{f.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="mono text-muted">{fmt(f.size)}</span>
                          <button type="button" aria-label={`Remove ${f.name}`} onClick={() => syncFiles(files.filter((_, j) => j !== i))} className="grid size-9 place-items-center hover:text-ink">
                            <Trash2 className="size-4" />
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-4 text-sm text-muted">Optional. File names are sent with your request; we&apos;ll collect the files on WhatsApp or email.</p>
              </div>
            )}

            {step === 3 && (
              <dl className="grid gap-x-8 border-t border-line sm:grid-cols-2">
                {([
                  ["Name", v.name],
                  ["Phone", v.phone],
                  ["Reply by", v.preference],
                  ["Product", v.product],
                  ["Quantity", v.quantity],
                  ["Size / printer", v.size || "—"],
                  ["Artwork", files.length ? `${files.length} file(s)` : "None"],
                ] as const).map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line py-3 text-[0.95rem]">
                    <dt className="text-muted">{k}</dt>
                    <dd className="truncate text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            )}
          </motion.div>
        </AnimatePresence>

        {result && !result.ok && <p role="alert" className="mt-6 text-sm text-ink">{result.message}</p>}

        <div className="mt-8 flex items-center justify-between">
          <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)} className={cn(step === 0 && "invisible")}>
            <ArrowLeft /> Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={next}>
              Continue <ArrowRight />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              {isSubmitting ? "Sending…" : "Send quote request"}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
