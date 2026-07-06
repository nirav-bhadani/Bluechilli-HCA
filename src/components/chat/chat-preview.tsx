"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Square,
  ArrowRight,
  ArrowUp,
  MapPin,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  UserSearch,
} from "lucide-react";
import { HcaMark } from "@/components/brand/hca-mark";
import { AttachChips, AttachMenu, type Attachment } from "@/components/chat/attach";
import { ChatMessage, TypingIndicator } from "@/components/chat/chat-message";
import { onFocusHeroChat } from "@/components/chat/chat-store";
import { useChat } from "@/components/chat/use-chat";
import { siteConfig } from "@/lib/site";

const starters = [
  { icon: Stethoscope, label: "What treatments do you offer?" },
  { icon: MapPin, label: "Where are your hospitals?" },
  { icon: UserSearch, label: "Help me find a consultant" },
  { icon: ShieldCheck, label: "Do you accept my insurance?" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function ChatPreview() {
  const { active, isStreaming, error, send, stop, regenerate } = useChat();
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const messages = active?.messages ?? [];
  const showSuggestions = messages.filter((m) => m.role === "user").length === 0;
  const showTranscript = messages.length > 0 || isStreaming || Boolean(error);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  useEffect(() => {
    const off = onFocusHeroChat((prompt) => {
      const nextPrompt = prompt?.trim() ?? "";
      if (nextPrompt) setInput(nextPrompt);
      const root = document.getElementById("hero-chat");
      root?.scrollIntoView({ behavior: "smooth", block: "center" });
      requestAnimationFrame(() => inputRef.current?.focus());
    });
    return off;
  }, []);

  function submit() {
    const text = input.trim();
    if (!text && attachments.length === 0) return;
    const attached = attachments.map((a) => a.name);
    const withAttachments =
      attached.length > 0
        ? `${text || "I've attached a file - can you help?"}\n\nAttached: ${attached.join(", ")}`
        : text;
    send(withAttachments);
    setInput("");
    setAttachments([]);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <motion.div
      id="hero-chat"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.25, duration: 0.8, ease }}
      className="relative mx-auto w-full max-w-none min-[992px]:max-w-[440px] min-[1200px]:max-w-none"
    >
      {/* glow */}
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand/20 via-brand-200/20 to-transparent blur-2xl" />

      <div className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/90 shadow-premium backdrop-blur-xl ring-1 ring-line">
        {/* header */}
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3.5 sm:px-5">
          <span className="relative flex size-9 items-center justify-center rounded-full bg-brand text-white shadow-brand">
            <HcaMark className="size-5" />
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-green-500" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">HCA AI Assistant</p>
            <p className="text-[11px] text-mute">Ask me anything about your care</p>
          </div>
        </div>

        {/* body */}
        <div className="bg-gradient-to-b from-surface/60 to-white px-4 py-4 sm:px-5">
          {showSuggestions && (
            <div className="mb-4 rounded-2xl border border-line bg-white px-4 py-4 shadow-soft">
              <div className="text-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 18 }}
                  className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-500 text-white shadow-brand"
                >
                  <HcaMark className="size-5" />
                </motion.span>
                <p className="mt-2.5 flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  <Sparkles className="size-3" /> HCA AI Assistant
                </p>
                <h3 className="mt-1 text-lg font-bold leading-snug text-ink">
                  Ask anything about your care
                </h3>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {starters.map((s, i) => (
                  <motion.button
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease }}
                    onClick={() => send(s.label)}
                    whileHover={{ y: -3 }}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 text-left shadow-soft transition-shadow hover:border-brand-200 hover:shadow-card"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <s.icon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1 text-[12px] font-medium leading-tight text-ink">
                      {s.label}
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-mute transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {showTranscript && (
            <div
              ref={scrollRef}
              data-lenis-lock
              data-lenis-prevent
              className="max-h-[330px] space-y-4 overflow-y-auto overscroll-contain touch-pan-y rounded-2xl border border-line bg-white p-3 sm:max-h-[360px]"
            >
              {messages.map((m, i) => (
                <ChatMessage
                  key={m.id}
                  message={m}
                  isLast={i === messages.length - 1}
                  isStreaming={isStreaming}
                  onRegenerate={regenerate}
                />
              ))}

              {isStreaming && messages[messages.length - 1]?.content === "" && (
                <TypingIndicator />
              )}

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-600">
                  {error}
                </div>
              )}
            </div>
          )}
        </div>

        {/* composer */}
        <div className="border-t border-line px-4 py-3 sm:px-5">
          <div className="rounded-2xl border border-line bg-surface p-2 transition-colors focus-within:border-brand-300 focus-within:bg-white">
            {attachments.length > 0 && (
              <div className="px-1 pt-1">
                <AttachChips
                  items={attachments}
                  onRemove={(id) =>
                    setAttachments((prev) => prev.filter((a) => a.id !== id))
                  }
                />
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <AttachMenu
                onAdd={(items) => setAttachments((prev) => [...prev, ...items])}
              />
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Type your question…"
                className="max-h-24 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm text-ink placeholder:text-mute focus:outline-none"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stop}
                  aria-label="Stop generating"
                  className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-ink text-white transition-colors hover:bg-navy"
                >
                  <Square className="size-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submit}
                  disabled={!input.trim() && attachments.length === 0}
                  aria-label="Send message"
                  className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-brand transition-all hover:bg-brand-700 disabled:opacity-40 disabled:shadow-none"
                >
                  <ArrowUp className="size-4" />
                </button>
              )}
            </div>
          </div>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[10px] leading-tight text-mute">
            <ShieldCheck className="size-3 shrink-0 text-brand" />
            <span>
              By messaging you accept our{" "}
              <a
                href={siteConfig.links.privacy}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-slate underline underline-offset-2 hover:text-brand"
              >
                Privacy Policy
              </a>
              . AI can make mistakes - don&apos;t share sensitive details.
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
