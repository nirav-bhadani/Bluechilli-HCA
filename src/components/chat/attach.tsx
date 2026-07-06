"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Image as ImageIcon, Paperclip, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type Attachment = {
  id: string;
  name: string;
  kind: "photo" | "file";
};

let counter = 0;
function nextId() {
  return `att-${Date.now()}-${counter++}`;
}

export function AttachMenu({
  onAdd,
  className,
}: {
  onAdd: (items: Attachment[]) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const photoRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  function handle(kind: "photo" | "file", list: FileList | null) {
    if (!list || list.length === 0) return;
    onAdd(
      Array.from(list).map((f) => ({ id: nextId(), name: f.name, kind }))
    );
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Attach photos or files"
        aria-expanded={open}
        className="flex size-8 shrink-0 items-center justify-center rounded-lg text-mute transition-colors hover:bg-surface2 hover:text-ink"
      >
        <Paperclip className="size-4" />
      </button>

      <input
        ref={photoRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          handle("photo", e.target.files);
          e.target.value = "";
        }}
      />
      <input
        ref={fileRef}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          handle("file", e.target.files);
          e.target.value = "";
        }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-0 z-40 mb-2 w-44 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-elevated"
          >
            <button
              type="button"
              onClick={() => photoRef.current?.click()}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              <ImageIcon className="size-4 text-mute" /> Add photos
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              <FileText className="size-4 text-mute" /> Add files
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AttachChips({
  items,
  onRemove,
}: {
  items: Attachment[];
  onRemove: (id: string) => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className="mb-2 flex flex-wrap gap-2">
      {items.map((a) => (
        <span
          key={a.id}
          className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink"
        >
          {a.kind === "photo" ? (
            <ImageIcon className="size-3.5 shrink-0 text-brand" />
          ) : (
            <FileText className="size-3.5 shrink-0 text-brand" />
          )}
          <span className="max-w-[140px] truncate">{a.name}</span>
          <button
            type="button"
            onClick={() => onRemove(a.id)}
            aria-label={`Remove ${a.name}`}
            className="text-mute transition-colors hover:text-red-500"
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}
    </div>
  );
}
