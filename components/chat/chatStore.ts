'use client';

import { useSyncExternalStore } from 'react';
import { answerLocally } from '@/lib/assistant/localAnswer';
import { profile } from '@/lib/data';

export type ChatMessage = { id: string; role: 'user' | 'assistant'; content: string };
type ChatState = { messages: ChatMessage[]; pending: boolean; mode: 'claude' | 'local' | null };

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: "Hi! I'm Mark's AI assistant. Ask me about his experience, projects, skills, or how to reach him.",
};

const INITIAL: ChatState = { messages: [WELCOME], pending: false, mode: null };

// One shared conversation for every chat panel on the page (hero + floating launcher).
let state: ChatState = INITIAL;
const listeners = new Set<() => void>();

function setState(patch: Partial<ChatState> | ((s: ChatState) => Partial<ChatState>)) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useChat() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL
  );
}

let counter = 0;
const uid = () => `m${Date.now().toString(36)}${(counter++).toString(36)}`;

function append(id: string, text: string) {
  setState((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, content: m.content + text } : m)) }));
}

async function typeOut(id: string, text: string) {
  const tokens = text.match(/\S+\s*/g) ?? [text];
  for (let i = 0; i < tokens.length; i += 2) {
    append(id, tokens.slice(i, i + 2).join(''));
    await new Promise((r) => setTimeout(r, 18));
  }
}

export async function sendMessage(raw: string) {
  const content = raw.trim().slice(0, 800);
  if (!content || state.pending) return;

  const user: ChatMessage = { id: uid(), role: 'user', content };
  const reply: ChatMessage = { id: uid(), role: 'assistant', content: '' };
  const history = [...state.messages, user]
    .filter((m) => m.id !== WELCOME.id && m.content.trim())
    .map(({ role, content: c }) => ({ role, content: c }));

  setState((s) => ({ messages: [...s.messages, user, reply], pending: true }));

  let received = false;
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
    });
    if (res.status === 429) {
      await typeOut(reply.id, await res.text());
      return;
    }
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    setState({ mode: res.headers.get('X-Assistant-Mode') === 'claude' ? 'claude' : 'local' });

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (chunk) {
        received = true;
        append(reply.id, chunk);
      }
    }
  } catch {
    // API unreachable (e.g. static hosting): answer from the built-in engine.
    if (!received) {
      setState({ mode: 'local' });
      await typeOut(reply.id, answerLocally(content));
    }
  } finally {
    setState((s) => ({
      pending: false,
      messages: s.messages.map((m) =>
        m.id === reply.id && !m.content.trim()
          ? { ...m, content: `Sorry, I couldn't answer that just now. You can email Mark at ${profile.email}.` }
          : m
      ),
    }));
  }
}

export function resetChat() {
  if (!state.pending) setState(INITIAL);
}
