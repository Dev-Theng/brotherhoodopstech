import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { notify } from "./notify";
import { looksLikeBot, rateLimited } from "./spam";

const reply = (status: number, code?: string) =>
  NextResponse.json(code ? { ok: false, code } : { ok: true }, { status });

export async function handleSubmission<T extends z.ZodType<Record<string, string>>>(
  request: Request,
  schema: T,
  subject: string,
) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, "invalid");

  const raw = await request.text();
  if (raw.length > 10_000) return reply(413, "invalid");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "invalid");
  }
  if (!body || typeof body !== "object") return reply(400, "invalid");

  // Pretend success so bots learn nothing.
  if (looksLikeBot(body as Record<string, unknown>)) return reply(200);

  const parsed = schema.safeParse(body);
  if (!parsed.success) return reply(422, "invalid");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(`${subject}:${ip}`)) return reply(429, "rateLimited");

  const data = parsed.data as Record<string, string>;
  const result = await notify(subject, data, data.email);
  if (result === "sent") return reply(200);
  if (result === "failed") return reply(502, "delivery");

  if (process.env.NODE_ENV !== "production") {
    console.info(`[${subject}] no notification channel configured; received:`, data);
    return reply(200);
  }
  console.error("[submission] no notification channel configured, see .env.example");
  return reply(503, "notConfigured");
}
