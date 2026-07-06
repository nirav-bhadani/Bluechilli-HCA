"use client";

export type Role = "user" | "assistant";

export type ChatMessage = {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
};

export type Conversation = {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
};

const STORAGE_KEY = "hca-chat-conversations-v1";

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/* ---------- localStorage persistence ---------- */

export function loadConversations(): Conversation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Conversation[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveConversations(convos: Conversation[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(convos.slice(0, 30)));
  } catch {
    /* ignore quota errors */
  }
}

export function titleFrom(text: string) {
  const t = text.trim().replace(/\s+/g, " ");
  return t.length > 42 ? `${t.slice(0, 42)}…` : t || "New conversation";
}

/* ---------- global "open chat" event ---------- */

type Listener = (open: boolean, prompt?: string, attachments?: string[]) => void;
const listeners = new Set<Listener>();

type HeroFocusListener = (prompt?: string) => void;
const heroFocusListeners = new Set<HeroFocusListener>();

export function openChat(prompt?: string, attachments?: string[]) {
  listeners.forEach((l) => l(true, prompt, attachments));
}

export function onOpenChat(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function focusHeroChat(prompt?: string) {
  heroFocusListeners.forEach((l) => l(prompt));
}

export function onFocusHeroChat(listener: HeroFocusListener) {
  heroFocusListeners.add(listener);
  return () => {
    heroFocusListeners.delete(listener);
  };
}
