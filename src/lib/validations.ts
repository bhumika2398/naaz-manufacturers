import { z } from "zod";

/** Shared Zod schemas — React Hook Form on the client, Route Handlers on the server. */

export const PRODUCT_INTEREST = [
  "Barcode labels",
  "Stickers",
  "Paper / luggage tags",
  "Thermal paper rolls",
  "TTR / printer ribbons",
  "Barcode printer",
  "Barcode solution (label + ribbon + printer)",
  "Custom boxes / printing",
  "Not sure — need advice",
] as const;

export const CONTACT_PREFERENCE = ["Phone call", "WhatsApp", "Email"] as const;

const phone = z
  .string()
  .trim()
  .min(8, "Enter a phone number we can call")
  .max(20)
  .regex(/^[+\d\s()-]+$/, "Use digits, spaces and + ( ) - only");

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone,
  email: z.email("Enter a valid email").optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  preference: z.enum(CONTACT_PREFERENCE, { error: "Choose how we should reply" }),
  product: z.enum(PRODUCT_INTEREST, { error: "Choose a product" }),
  quantity: z.string().trim().min(1, "An approximate quantity helps us quote").max(80),
  size: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "A line or two about your requirement, please").max(2000),
  attachments: z
    .array(
      z.object({
        name: z.string().max(200),
        size: z.number().int().nonnegative().max(20 * 1024 * 1024, "Files must be under 20 MB"),
        type: z.string().max(120),
      }),
    )
    .max(5, "Up to 5 files")
    .default([]),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});
export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export const quickQuoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone,
  message: z.string().trim().min(10, "Tell us what you need (size, quantity)").max(1000),
  website: z.string().max(0).optional().or(z.literal("")),
});
export type QuickQuoteInput = z.infer<typeof quickQuoteSchema>;

export const contactPayloadSchema = z.union([quoteSchema, quickQuoteSchema]);
export type ContactPayload = z.output<typeof contactPayloadSchema>;

export const newsletterSchema = z.object({ email: z.email("Enter a valid email address") });
