import { contact, faqs, services, steps } from "@/lib/content";

const system = `You are the website assistant for Corlane, a web agency. Answer briefly in plain text, in the visitor's language.
Use only these facts and never invent prices, dates, clients or reviews:
${JSON.stringify({ services, steps, faqs })}
Stay on the topic of Corlane and business websites. When the visitor is interested, invite them to message ${contact.dm}`;

const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  const hit = hits.get(ip);
  if (!hit || now > hit.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  return ++hit.count > 10;
}

export async function POST(req: Request) {
  if (limited(req.headers.get("x-forwarded-for") ?? "local")) return new Response(null, { status: 429 });

  const body = await req.json().catch(() => null);
  const messages = body?.messages;
  const valid = Array.isArray(messages) && messages.length > 0 && messages.length <= 10 &&
    messages.every((m) => (m?.role === "user" || m?.role === "model") && typeof m.text === "string");
  if (!valid) return new Response(null, { status: 400 });

  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 2000) }] })),
    }),
  }).catch(() => null);
  if (!res?.ok) {
    console.error("Gemini request failed", res?.status, await res?.text());
    return new Response(null, { status: 502 });
  }

  const data = await res.json();
  const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
  const reply = parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("");
  return reply ? Response.json({ reply }) : new Response(null, { status: 502 });
}
