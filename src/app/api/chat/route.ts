import { NextRequest } from "next/server";
import { z } from "zod";
import { buildSystemPrompt } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(40),
});

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anonymous"
  );
}

/** Call OpenRouter with one retry + fallback model. Returns a streaming Response body. */
async function callOpenRouter(
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
  signal: AbortSignal
) {
  return fetch(OPENROUTER_URL, {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": siteConfig.url,
      "X-Title": siteConfig.name,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: 0.4,
      max_tokens: 900,
      messages,
    }),
  });
}

// Turn OpenRouter's SSE stream into a plain text token stream for the client.
function sseToText(upstream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  return new ReadableStream({
    async start(controller) {
      const reader = upstream.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const json = JSON.parse(data);
              const token = json.choices?.[0]?.delta?.content;
              if (token) controller.enqueue(encoder.encode(token));
            } catch {
              /* ignore keep-alive / partial frames */
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}

/** Demo fallback when no OPENROUTER_API_KEY is configured - streams a canned reply. */
function demoStream(userText: string): Response {
  const reply = `Thanks for your message! I'm the **HCA Healthcare UK** assistant.

> ⚙️ *Demo mode:* no \`OPENROUTER_API_KEY\` is configured, so I'm returning a sample response. Add your key to \`.env\` to enable live AI answers.

Here's how I can help with "**${userText.slice(0, 80)}**":

- **Book an appointment** - same-day slots are often available
- **Find a consultant** - over 3,500 specialists across the UK
- **Explore hospitals** - 30+ locations, most in central London

You can also call us on **${siteConfig.phone}**.`;

  const encoder = new TextEncoder();
  const tokens = reply.split(/(\s+)/);
  const stream = new ReadableStream({
    async start(controller) {
      for (const t of tokens) {
        controller.enqueue(encoder.encode(t));
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function POST(req: NextRequest) {
  const limit = rateLimit(getIp(req));
  if (!limit.ok) {
    return new Response(
      "You're sending messages too quickly. Please wait a moment and try again.",
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  let parsed;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return new Response("Invalid request.", { status: 400 });
  }

  const lastUser =
    [...parsed.messages].reverse().find((m) => m.role === "user")?.content ?? "";

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return demoStream(lastUser);
  }

  const primary = process.env.OPENROUTER_MODEL ?? "deepseek/deepseek-v4-flash";
  const fallback = process.env.OPENROUTER_FALLBACK_MODEL ?? "openai/gpt-5.4-mini";

  const messages = [
    { role: "system", content: buildSystemPrompt(lastUser) },
    ...parsed.messages,
  ];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  // try primary, then fallback model on failure
  let upstream: Awaited<ReturnType<typeof callOpenRouter>> | null = null;
  for (const model of [primary, fallback]) {
    try {
      const res = await callOpenRouter(apiKey, model, messages, controller.signal);
      if (res.ok && res.body) {
        upstream = res;
        break;
      }
    } catch {
      /* try next model */
    }
  }

  clearTimeout(timeout);

  if (!upstream || !upstream.body) {
    return new Response(
      "The assistant is temporarily unavailable. Please try again shortly or contact HCA Healthcare UK directly.",
      { status: 502 }
    );
  }

  return new Response(sseToText(upstream.body), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-RateLimit-Remaining": String(limit.remaining),
    },
  });
}
