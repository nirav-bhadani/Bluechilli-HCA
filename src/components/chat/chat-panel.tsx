"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  History,
  Maximize2,
  Minimize2,
  PhoneCall,
  Plus,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import { ChatMessage, TypingIndicator } from "./chat-message";
import { AttachChips, AttachMenu, type Attachment } from "./attach";
import { useChat } from "./use-chat";
import { HcaMark } from "@/components/brand/hca-mark";
import { suggestedPrompts } from "@/lib/knowledge";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type Mode = "normal" | "fullscreen";

function withAttachments(text: string, names: string[]) {
  const base = text.trim();
  if (names.length === 0) return base;
  const list = `Attached: ${names.join(", ")}`;
  return base ? `${base}\n\n${list}` : list;
}

export function ChatPanel({
  onClose,
  initialPrompt,
  initialAttachments,
  initialFullscreen = false,
}: {
  onClose: () => void;
  onMinimize?: () => void;
  initialPrompt?: string;
  initialAttachments?: string[];
  initialFullscreen?: boolean;
}) {
  const {
    conversations,
    active,
    activeId,
    isStreaming,
    error,
    send,
    stop,
    regenerate,
    newChat,
    selectChat,
    deleteChat,
  } = useChat();

  const [mode, setMode] = useState<Mode>(
    initialFullscreen ? "fullscreen" : "normal"
  );
  const [showHistory, setShowHistory] = useState(false);
  const [input, setInput] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const messages = active?.messages ?? [];
  const showSuggestions =
    messages.filter((m) => m.role === "user").length === 0;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  // Send a starter prompt passed in from the hero / suggestion cards (once).
  const sentInitial = useRef(false);
  useEffect(() => {
    if (initialPrompt && !sentInitial.current) {
      sentInitial.current = true;
      send(withAttachments(initialPrompt, initialAttachments ?? []));
    }
  }, [initialPrompt, initialAttachments, send]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function submit(text?: string) {
    const base = (text ?? input).trim();
    const value = withAttachments(base, attachments.map((a) => a.name));
    if (!value) return;
    send(value);
    setInput("");
    setAttachments([]);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  const withPanel = mode === "fullscreen";
  const sizeClass =
    mode === "fullscreen"
      ? "inset-2 sm:inset-6"
      : "inset-x-3 bottom-3 top-3 sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[660px] sm:max-h-[calc(100vh-8rem)] sm:w-[440px]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={cn(
        "fixed z-[70] flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-premium",
        sizeClass
      )}
      data-lenis-prevent
    >
      {/* header */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-white px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-9 items-center justify-center rounded-full bg-brand text-white shadow-brand">
            <HcaMark className="size-5" />
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-green-500" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">HCA Assistant</p>
            <p className="text-[11px] text-green-600">Online · replies instantly</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {mode === "fullscreen" && (
            <>
              <button
                type="button"
                onClick={() => setShowHistory((v) => !v)}
                aria-pressed={showHistory}
                aria-label="Recent conversations"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors min-[576px]:px-3",
                  showHistory
                    ? "border-brand bg-brand-50 text-brand"
                    : "border-line text-slate hover:border-brand-300 hover:text-brand"
                )}
              >
                <History className="size-3.5" />
                <span className="hidden min-[576px]:inline">Recent</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  newChat();
                  setShowHistory(false);
                }}
                aria-label="New chat"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-xs font-semibold text-slate transition-colors hover:border-brand-300 hover:text-brand min-[576px]:px-3"
              >
                <Plus className="size-3.5" />
                <span className="hidden min-[576px]:inline">New chat</span>
              </button>
              <span className="mx-0.5 h-5 w-px bg-line" />
            </>
          )}
          {mode === "fullscreen" ? (
            <IconBtn label="Exit full screen" onClick={() => setMode("normal")}>
              <Minimize2 className="size-4" />
            </IconBtn>
          ) : (
            <IconBtn label="Expand" onClick={() => setMode("fullscreen")}>
              <Maximize2 className="size-4" />
            </IconBtn>
          )}
          <IconBtn label="Close" onClick={onClose}>
            <X className="size-4" />
          </IconBtn>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* history sidebar */}
        <AnimatePresence initial={false}>
          {showHistory && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 210, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-y-0 left-0 z-10 mt-[57px] flex shrink-0 flex-col border-r border-line bg-surface shadow-card sm:relative sm:mt-0 sm:shadow-none"
            >
              <div className="p-3">
                <button
                  onClick={() => {
                    newChat();
                    setShowHistory(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white shadow-brand transition-colors hover:bg-brand-700"
                >
                  <Plus className="size-4" /> New chat
                </button>
              </div>
              <div className="min-h-0 flex-1 space-y-1 overflow-y-auto px-2 pb-3">
                {conversations.map((c) => (
                  <div
                    key={c.id}
                    className={cn(
                      "group flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                      c.id === activeId
                        ? "bg-white text-ink shadow-soft"
                        : "text-slate hover:bg-white/70 hover:text-ink"
                    )}
                  >
                    <button
                      onClick={() => {
                        selectChat(c.id);
                        setShowHistory(false);
                      }}
                      className="flex-1 truncate text-left"
                    >
                      {c.title}
                    </button>
                    <button
                      onClick={() => deleteChat(c.id)}
                      aria-label="Delete conversation"
                      className="opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* conversation column */}
        <div className="flex min-w-0 flex-1 flex-col bg-surface">
          <div
            ref={scrollRef}
            data-lenis-lock
            data-lenis-prevent
            className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain touch-pan-y px-4 py-5"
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
            {isStreaming &&
              messages[messages.length - 1]?.content === "" && (
                <TypingIndicator />
              )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600">
                {error}
              </div>
            )}

            {showSuggestions && !withPanel && (
              <div className="space-y-2 pt-2">
                <p className="px-1 text-xs font-medium uppercase tracking-wider text-mute">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedPrompts.map((p) => (
                    <button
                      key={p}
                      onClick={() => submit(p)}
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs text-slate shadow-soft transition-colors hover:border-brand-300 hover:text-brand"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* composer */}
          <div className="border-t border-line bg-white p-3">
            <AttachChips
              items={attachments}
              onRemove={(id) =>
                setAttachments((prev) => prev.filter((a) => a.id !== id))
              }
            />
            <div className="flex items-end gap-1.5 rounded-2xl border border-line bg-surface p-2 transition-colors focus-within:border-brand-300 focus-within:bg-white">
              <AttachMenu
                onAdd={(items) => setAttachments((prev) => [...prev, ...items])}
              />
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Ask about treatments, consultants, booking…"
                className="max-h-28 flex-1 resize-none bg-transparent px-1 py-1.5 text-sm text-ink placeholder:text-mute focus:outline-none"
              />
              {isStreaming ? (
                <button
                  onClick={stop}
                  aria-label="Stop generating"
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-ink text-white transition-colors hover:bg-navy"
                >
                  <Square className="size-3.5 fill-current" />
                </button>
              ) : (
                <button
                  onClick={() => submit()}
                  disabled={!input.trim() && attachments.length === 0}
                  aria-label="Send message"
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-brand transition-all hover:bg-brand-700 disabled:opacity-40 disabled:shadow-none"
                >
                  <ArrowUp className="size-4" />
                </button>
              )}
            </div>
            <p className="mt-2 px-1 text-center text-[10px] text-mute">
              AI assistant - for guidance only, not medical advice. Verify
              important details with HCA Healthcare UK.
            </p>
          </div>
        </div>

        {/* navy info panel (full screen) */}
        <AnimatePresence initial={false}>
          {withPanel && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="hidden shrink-0 flex-col overflow-hidden border-l border-line bg-navy text-white lg:flex"
            >
              <div className="relative flex-1 overflow-y-auto p-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-brand/30 blur-3xl" />
                <div className="relative">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-brand shadow-brand">
                    <HcaMark className="size-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    How can we help today?
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    I can help you find a consultant, understand treatments,
                    check insurance and book an appointment.
                  </p>

                  <div className="mt-7">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-200">
                      <Sparkles className="size-3.5" /> Popular questions
                    </p>
                    <div className="mt-3 space-y-2">
                      {suggestedPrompts.map((p) => (
                        <button
                          key={p}
                          onClick={() => submit(p)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-sm text-white/90 transition-colors hover:border-white/25 hover:bg-white/10"
                        >
                          <span>{p}</span>
                          <ArrowUp className="size-3.5 shrink-0 rotate-45 text-brand-200" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 border-t border-white/10 bg-white/5 px-6 py-4 transition-colors hover:bg-white/10"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-brand text-white">
                  <PhoneCall className="size-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white">
                    {siteConfig.phone}
                  </p>
                  <p className="text-[11px] text-white/60">
                    {siteConfig.phoneHours}
                  </p>
                </div>
              </a>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  active,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg text-mute transition-colors hover:bg-surface2 hover:text-ink",
        active && "bg-brand-50 text-brand"
      )}
    >
      {children}
    </button>
  );
}
