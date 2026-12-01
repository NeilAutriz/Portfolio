'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Send, Sparkles, X } from 'lucide-react';
import Image from 'next/image';
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { resetChat, sendMessage, useChat, type ChatMessage } from './chatStore';

const SUGGESTIONS = [
  'Who is Mark?',
  'What was his latest role?',
  'Tell me about AI Brain',
  'What’s his tech stack?',
  'How can I contact him?',
];

const PLACEHOLDERS = [
  'Ask about Mark’s experience…',
  'What did he build at P&G?',
  'Which AI tools does he use daily?',
  'Where did he study?',
  'What is the AI Punch List?',
];

const TOKEN = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\/[\w-]+\.pdf)/g;

/** Renders **bold**, URLs, emails and PDF paths inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const trailing = part.match(/[.,;:!?]+$/)?.[0] ?? '';
        const clean = trailing ? part.slice(0, -trailing.length) : part;
        const link = (href: string, label: string, external = true) => (
          <Fragment key={i}>
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="break-words font-medium text-accent underline decoration-brand-500/40 underline-offset-2 hover:decoration-brand-500"
            >
              {label}
            </a>
            {trailing}
          </Fragment>
        );
        if (/^https?:\/\//.test(part)) return link(clean, clean.replace(/^https?:\/\/(www\.)?/, ''));
        if (/^[\w.+-]+@/.test(part)) return link(`mailto:${clean}`, clean, false);
        if (/^\/[\w-]+\.pdf$/.test(clean)) return link(clean, 'Download résumé (PDF)');
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function RichText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        const bullet = /^\s*[•\-*]\s+/.test(line);
        const content = bullet ? line.replace(/^\s*[•\-*]\s+/, '') : line;
        if (!content.trim()) return null;
        return bullet ? (
          <div key={i} className="flex gap-2">
            <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-brand-500" />
            <span>
              <Inline text={content} />
            </span>
          </div>
        ) : (
          <p key={i}>
            <Inline text={content} />
          </p>
        );
      })}
    </div>
  );
}

function Bubble({ message, typing }: { message: ChatMessage; typing: boolean }) {
  const mine = message.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn('flex', mine ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[88%] break-words rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed sm:text-[13px]',
          mine
            ? 'rounded-br-md bg-gradient-to-br from-brand-500 to-flare-500 text-white shadow-[0_6px_20px_-8px_rgba(249,115,22,0.7)]'
            : 'rounded-bl-md bg-line/[0.05] text-fg-soft ring-1 ring-inset ring-line/[0.07]'
        )}
      >
        {typing ? (
          <span className="flex items-center gap-1 py-1" aria-label="Assistant is typing">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="h-1.5 w-1.5 rounded-full bg-brand-400"
                animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
              />
            ))}
          </span>
        ) : mine ? (
          message.content
        ) : (
          <RichText text={message.content} />
        )}
      </div>
    </motion.div>
  );
}

type ChatPanelProps = { variant?: 'hero' | 'floating'; onClose?: () => void; className?: string };

export default function ChatPanel({ variant = 'hero', onClose, className }: ChatPanelProps) {
  const { messages, pending, mode } = useChat();
  const [input, setInput] = useState('');
  const [placeholder, setPlaceholder] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fresh = messages.length === 1;

  // Keep the newest message in view (scrolls the list only, never the page)
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  // Cycle sample questions in the placeholder
  useEffect(() => {
    if (input) return;
    const id = setInterval(() => setPlaceholder((i) => (i + 1) % PLACEHOLDERS.length), 2800);
    return () => clearInterval(id);
  }, [input]);

  // Focus the input when the floating chat opens, but not on touch devices (avoids popping the keyboard)
  useEffect(() => {
    if (variant === 'floating' && window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
  }, [variant]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || pending) return;
    const text = input;
    setInput('');
    void sendMessage(text);
  };

  const ask = (q: string) => {
    if (!pending) void sendMessage(q);
  };

  return (
    <div
      className={cn(
        'flex w-full flex-col overflow-hidden border border-line/10 bg-canvas-2/95 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.5)] backdrop-blur-xl',
        variant === 'hero'
          ? 'h-[440px] rounded-[1.4rem] md:h-[480px] xl:h-[450px]'
          : 'h-full rounded-none border-0 sm:rounded-[1.4rem] sm:border',
        className
      )}
    >
      {/* Header */}
      <div
        className={cn(
          'flex items-center justify-between gap-3 border-b border-line/[0.07] px-4 py-3',
          variant === 'floating' && 'pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-3'
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative h-8 w-8 shrink-0">
            <Image src="/logo.png" alt="" width={32} height={32} className="rounded-full" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-canvas-2 bg-emerald-500" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-semibold text-fg">Ask about Mark</p>
            <p className="truncate text-[10.5px] text-fg-subtle">AI assistant · experience, projects &amp; more</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="hidden items-center gap-1 rounded-md border border-line/10 bg-line/[0.03] px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted xs:inline-flex">
            <Sparkles className="h-3 w-3 text-accent" />
            {mode === 'claude' ? 'Claude' : 'AI'}
          </span>
          {!fresh && (
            <button
              type="button"
              onClick={resetChat}
              disabled={pending}
              aria-label="Start a new chat"
              title="New chat"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-fg-subtle transition-colors hover:bg-line/[0.06] hover:text-fg disabled:opacity-40 sm:h-7 sm:w-7"
            >
              <RotateCcw className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-line/[0.05] text-fg-soft transition-colors hover:bg-line/[0.1] hover:text-fg sm:h-7 sm:w-7 sm:rounded-lg sm:bg-transparent"
            >
              <X className="h-[18px] w-[18px] sm:h-4 sm:w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div ref={listRef} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
        {messages.map((m, i) => (
          <Bubble key={m.id} message={m} typing={pending && i === messages.length - 1 && m.role === 'assistant' && !m.content} />
        ))}

        <AnimatePresence>
          {fresh && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-1.5 pt-1"
            >
              {SUGGESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-brand-500/25 bg-brand-500/[0.06] px-3 py-1.5 text-left text-[12.5px] font-medium text-fg-soft transition-colors hover:border-brand-500/60 hover:bg-brand-500/15 hover:text-fg sm:text-[11.5px]"
                >
                  {q}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <form
        onSubmit={submit}
        className={cn(
          'border-t border-line/[0.07] p-3',
          variant === 'floating' && 'pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-3'
        )}
      >
        <div className="flex items-center gap-2 rounded-xl border border-line/10 bg-canvas/60 py-1.5 pl-3.5 pr-1.5 transition-colors focus-within:border-brand-500/50 focus-within:ring-4 focus-within:ring-brand-500/10">
          <label htmlFor={`chat-input-${variant}`} className="sr-only">
            Ask a question about Mark
          </label>
          <input
            ref={inputRef}
            id={`chat-input-${variant}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={PLACEHOLDERS[placeholder]}
            maxLength={800}
            autoComplete="off"
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent py-1 text-base text-fg outline-none placeholder:text-fg-subtle sm:py-0 sm:text-[13px]"
          />
          <button
            type="submit"
            disabled={!input.trim() || pending}
            aria-label="Send"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-flare-500 text-white transition-opacity disabled:opacity-40 sm:h-8 sm:w-8"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
