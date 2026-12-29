import "server-only";

type Result = "sent" | "failed" | "not-configured";

async function sendTelegram(text: string): Promise<Result | null> {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env;
  if (!token || !chatId) return null;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000) }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok ? "sent" : "failed";
}

async function sendEmail(subject: string, text: string, replyTo: string): Promise<Result | null> {
  const { RESEND_API_KEY: key, NOTIFY_EMAIL_TO: to, NOTIFY_EMAIL_FROM: from } = process.env;
  if (!key || !to || !from) return null;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: to.split(","), reply_to: replyTo, subject, text }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok ? "sent" : "failed";
}

/** Succeeds if at least one configured channel accepts the message. */
export async function notify(subject: string, fields: Record<string, string>, replyTo: string): Promise<Result> {
  const text = [subject, "", ...Object.entries(fields).map(([k, v]) => `${k}: ${v || "-"}`)].join("\n");
  const settled = await Promise.allSettled([sendTelegram(text), sendEmail(subject, text, replyTo)]);
  const results = settled.map((r) => (r.status === "fulfilled" ? r.value : "failed"));
  if (results.includes("sent")) return "sent";
  if (results.includes("failed")) {
    console.error("[notify] every configured channel failed");
    return "failed";
  }
  return "not-configured";
}
