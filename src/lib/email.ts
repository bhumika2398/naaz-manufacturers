import "server-only";
import { Resend } from "resend";
import type { ContactPayload } from "@/lib/validations";

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function rows(d: ContactPayload): [string, string][] {
  const out: [string, string][] = [
    ["Name", d.name],
    ["Phone", d.phone],
  ];
  if ("product" in d) {
    out.push(
      ["Email", d.email || "—"],
      ["Business", d.company || "—"],
      ["Reply by", d.preference],
      ["Product", d.product],
      ["Quantity", d.quantity],
      ["Size / printer", d.size || "—"],
      ["Artwork", d.attachments.map((a) => a.name).join(", ") || "—"],
    );
  }
  return out;
}

/** Sends via Resend; without RESEND_API_KEY it runs in mock mode and logs the request. */
export async function sendQuoteEmail(d: ContactPayload): Promise<{ mode: "live" | "mock" }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info("[email:mock] Quote request", Object.fromEntries(rows(d)));
    return { mode: "mock" };
  }
  const html = `<h2>New quote request</h2><table cellpadding="6">${rows(d)
    .map(([k, v]) => `<tr><td>${k}</td><td><b>${esc(v)}</b></td></tr>`)
    .join("")}</table><p style="white-space:pre-wrap">${esc(d.message)}</p>`;
  const { error } = await new Resend(key).emails.send({
    from: process.env.QUOTE_FROM_EMAIL ?? "Website <onboarding@resend.dev>",
    to: process.env.QUOTE_TO_EMAIL ?? "",
    replyTo: "email" in d && d.email ? d.email : undefined,
    subject: `Quote request — ${d.name}${"product" in d ? ` (${d.product})` : ""}`,
    html,
  });
  if (error) throw new Error(error.message);
  return { mode: "live" };
}
