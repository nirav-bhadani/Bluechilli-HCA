"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChatPanel } from "./chat-panel";
import { onOpenChat } from "./chat-store";
import { HcaMark } from "@/components/brand/hca-mark";
import { cn } from "@/lib/utils";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | undefined>();
  const [pendingAttachments, setPendingAttachments] = useState<string[] | undefined>();

  useEffect(() => {
    const off = onOpenChat((_open, prompt, attachments) => {
      setPendingPrompt(prompt);
      setPendingAttachments(attachments);
      setFullscreen(false);
      setOpen(true);
      setHasOpened(true);
    });
    return off;
  }, []);

  // Lock background scroll while the chat is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[68] bg-navy/40 backdrop-blur-sm"
            data-lenis-prevent
          />
        )}
      </AnimatePresence>

      <AnimatePresence
        onExitComplete={() => {
          setPendingPrompt(undefined);
          setPendingAttachments(undefined);
        }}
      >
        {open && (
          <ChatPanel
            initialPrompt={pendingPrompt}
            initialAttachments={pendingAttachments}
            initialFullscreen={fullscreen}
            onClose={() => setOpen(false)}
            onMinimize={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* floating CTA */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-5 right-5 z-[65] sm:bottom-6 sm:right-6"
          >
            <motion.button
              onClick={() => {
                setPendingPrompt(undefined);
                setPendingAttachments(undefined);
                setFullscreen(true);
                setOpen(true);
                setHasOpened(true);
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 rounded-full border border-white/60 bg-white/80 py-2 pl-2 pr-5 shadow-elevated backdrop-blur-xl transition-shadow hover:shadow-premium"
            >
              <span className="relative flex size-11 items-center justify-center rounded-full bg-brand text-white shadow-brand">
                <HcaMark className="size-6" />
                <span
                  className={cn(
                    "absolute inset-0 rounded-full",
                    !hasOpened && "animate-ping bg-brand/30"
                  )}
                />
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-green-500" />
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[11px] font-medium text-mute">
                  HCA Assistant
                </span>
                <span className="text-sm font-bold text-ink">
                  Ask Me Anything
                </span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
