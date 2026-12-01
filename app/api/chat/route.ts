import Anthropic from '@anthropic-ai/sdk';
import { answerLocally } from '@/lib/assistant/localAnswer';
import { SYSTEM_PROMPT } from '@/lib/assistant/profileContext';
import { profile } from '@/lib/data';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MODEL = 'claude-opus-5-5';
const MAX_TURNS = 12; // most recent messages kept per request
const MAX_CHARS = 800; // per message
const RATE_LIMIT = { windowMs: 60_000, max: 12 }; // per IP, best effort (per server instance)

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function parseMessages(input: unknown): Anthropic.Beta.BetaMessageParam[] | null {
  if (!Array.isArray(input)) return null;
  const cleaned: Anthropic.Beta.BetaMessageParam[] = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || typeof m !== 'object') continue;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim()) continue;
    cleaned.push({ role, content: content.slice(0, MAX_CHARS) });
  }
  while (cleaned.length && cleaned[0].role !== 'user') cleaned.shift();
  if (!cleaned.length || cleaned[cleaned.length - 1].role !== 'user') return null;
  return cleaned;
}

const headers = (mode: 'claude' | 'local') => ({
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Assistant-Mode': mode,
});

/** Streams a built-in answer word by word so it feels like the Claude path. */
function localResponse(question: string) {
  const encoder = new TextEncoder();
  const tokens = answerLocally(question).match(/\S+\s*/g) ?? [];
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (let i = 0; i < tokens.length; i += 2) {
        controller.enqueue(encoder.encode(tokens.slice(i, i + 2).join('')));
        await new Promise((r) => setTimeout(r, 16));
      }
      controller.close();
    },
  });
  return new Response(body, { headers: headers('local') });
}

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return new Response('Invalid JSON.', { status: 400 });
  }

  const messages = parseMessages((payload as { messages?: unknown })?.messages);
  if (!messages) return new Response('Send at least one user message.', { status: 400 });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'local';
  if (rateLimited(ip)) {
    return new Response(`You're sending messages quickly. Give it a minute, or email Mark at ${profile.email}.`, {
      status: 429,
      headers: headers('local'),
    });
  }

  const question = messages[messages.length - 1].content as string;

  // No key configured: answer from the built-in engine.
  if (!process.env.ANTHROPIC_API_KEY) return localResponse(question);

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      const stream = client.beta.messages.stream(
        {
          model: MODEL,
          max_tokens: 4096, // short chat replies; caps spend on a public endpoint
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default', // if a safety classifier declines, retry on a fallback model
          output_config: { effort: 'low' },
          system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
          messages,
        },
        { signal: req.signal }
      );

      stream.on('text', (delta) => {
        sent = true;
        controller.enqueue(encoder.encode(delta));
      });

      try {
        const final = await stream.finalMessage();
        if (!sent && final.stop_reason === 'refusal') {
          controller.enqueue(encoder.encode('I can only help with questions about Mark and his work.'));
        } else if (final.stop_reason === 'max_tokens') {
          controller.enqueue(encoder.encode('…'));
        }
      } catch (err) {
        if (err instanceof Anthropic.APIError) {
          console.error(`[chat] Claude API error ${err.status}: ${err.message}`);
        } else if (!req.signal.aborted) {
          console.error('[chat] Claude request failed:', err);
        }
        // Fall back to the built-in answer if nothing was streamed yet.
        if (!sent && !req.signal.aborted) controller.enqueue(encoder.encode(answerLocally(question)));
      } finally {
        try {
          controller.close();
        } catch {
          /* stream already closed by client disconnect */
        }
      }
    },
  });

  return new Response(body, { headers: headers('claude') });
}
