import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { sendQuoteEmail } from "@/lib/email";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { contactPayloadSchema, quickQuoteSchema, quoteSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

/** POST /api/contact — full quote or quick form. Zod-validated, rate-limited, email or mock. */
export async function POST(request: NextRequest) {
  const limit = rateLimit(`contact:${getClientIp(request.headers)}`, 5, 10 * 60_000);
  if (!limit.success) {
    return NextResponse.json<ApiResponse>(
      { ok: false, message: "Too many requests — please call or WhatsApp us instead." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((limit.resetAt - Date.now()) / 1000)) } },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json<ApiResponse>({ ok: false, message: "Invalid request body" }, { status: 400 });
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const detail = ("product" in body ? quoteSchema : quickQuoteSchema).safeParse(body);
    const errors = detail.success ? {} : (z.flattenError(detail.error).fieldErrors as Record<string, string[]>);
    return NextResponse.json<ApiResponse>({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });
  }
  if (parsed.data.website) {
    return NextResponse.json<ApiResponse>({ ok: true, message: "Thanks — we'll be in touch." });
  }

  try {
    const { mode } = await sendQuoteEmail(parsed.data);
    return NextResponse.json<ApiResponse<{ mode: string }>>(
      { ok: true, message: `Thanks ${parsed.data.name.split(" ")[0]} — we'll get back to you with a quote soon.`, data: { mode } },
      { status: 201 },
    );
  } catch (error) {
    console.error("[api/contact]", error);
    return NextResponse.json<ApiResponse>({ ok: false, message: "We couldn't send that. Please call or WhatsApp us." }, { status: 502 });
  }
}
