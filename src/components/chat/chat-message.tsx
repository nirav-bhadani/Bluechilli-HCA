"use client";

import { memo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy, RefreshCw, User } from "lucide-react";
import { type ChatMessage as ChatMessageType } from "./chat-store";
import { HcaMark } from "@/components/brand/hca-mark";
import { cn } from "@/lib/utils";

function ChatMessageBase({
  message,
  isLast,
  isStreaming,
  onRegenerate,
}: {
  message: ChatMessageType;
  isLast: boolean;
  isStreaming: boolean;
  onRegenerate: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  function copy() {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  const time = new Date(message.createdAt).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          isUser
            ? "bg-surface2 text-slate ring-1 ring-line"
            : "bg-brand text-white shadow-brand"
        )}
      >
        {isUser ? <User className="size-4" /> : <HcaMark className="size-5" />}
      </span>

      <div className={cn("flex max-w-[82%] flex-col gap-1", isUser && "items-end")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm",
            isUser
              ? "rounded-tr-sm bg-brand text-white"
              : "rounded-tl-sm border border-line bg-white text-slate shadow-soft"
          )}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">
              {message.content}
            </p>
          ) : (
            <div className="prose-chat">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content || "…"}
              </ReactMarkdown>
            </div>
          )}
        </div>

        <div
          className={cn(
            "flex items-center gap-2 px-1 text-[10px] text-mute",
            isUser ? "flex-row-reverse" : "flex-row"
          )}
        >
          <span>{time}</span>
          {!isUser && message.content && (
            <>
              <button
                onClick={copy}
                className="flex items-center gap-1 transition-colors hover:text-brand"
              >
                {copied ? (
                  <Check className="size-3" />
                ) : (
                  <Copy className="size-3" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
              {isLast && !isStreaming && (
                <button
                  onClick={onRegenerate}
                  className="flex items-center gap-1 transition-colors hover:text-brand"
                >
                  <RefreshCw className="size-3" /> Regenerate
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export const ChatMessage = memo(ChatMessageBase);

export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-brand">
        <HcaMark className="size-5" />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-line bg-white px-4 py-3.5 shadow-soft">
        <span className="typing-dot size-2 rounded-full bg-brand" />
        <span className="typing-dot size-2 rounded-full bg-brand" />
        <span className="typing-dot size-2 rounded-full bg-brand" />
      </div>
    </div>
  );
}
