import { NextResponse, type NextRequest } from "next/server";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

/** Demo store (in-memory). Swap for a mailing-list provider in production. */
const subscribers = new Set<string>();

export async function POST(request: NextRequest) {
  if (!rateLimit(`newsletter:${getClientIp(request.headers)}`, 5, 60_000).success) {
    return NextResponse.json<ApiResponse>({ ok: false, message: "Too many attempts." }, { status: 429 });
  }
  const parsed = newsletterSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json<ApiResponse>({ ok: false, message: parsed.error.issues[0]?.message ?? "Invalid email" }, { status: 422 });
  }
  const email = parsed.data.email.toLowerCase();
  if (subscribers.has(email)) return NextResponse.json<ApiResponse>({ ok: true, message: "Already subscribed." });
  subscribers.add(email);
  return NextResponse.json<ApiResponse>({ ok: true, message: "Subscribed." }, { status: 201 });
}
