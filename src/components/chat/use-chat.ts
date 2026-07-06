"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  type ChatMessage,
  type Conversation,
  loadConversations,
  saveConversations,
  titleFrom,
  uid,
} from "./chat-store";

const LEGACY_GREETING =
  "Hello - I'm the **HCA Healthcare UK** virtual assistant. I can help you find a consultant, explore treatments, understand insurance, or book an appointment.";

function newConversation(): Conversation {
  return {
    id: uid(),
    title: "New conversation",
    messages: [],
    updatedAt: Date.now(),
  };
}

function withoutLegacyGreeting(messages: ChatMessage[]) {
  return messages.filter((m) => {
    if (m.role !== "assistant") return true;
    if (m.id === "greeting") return false;
    return !m.content.includes(LEGACY_GREETING);
  });
}

function normalizeConversations(conversations: Conversation[]) {
  return conversations.map((c) => ({
    ...c,
    messages: withoutLegacyGreeting(c.messages),
  }));
}

type ChatState = {
  conversations: Conversation[];
  activeId: string;
  isStreaming: boolean;
  error: string | null;
};

let store: ChatState = {
  conversations: [],
  activeId: "",
  isStreaming: false,
  error: null,
};
let initialized = false;
let abortController: AbortController | null = null;
const subscribers = new Set<() => void>();

function getSnapshot() {
  return store;
}

function subscribe(listener: () => void) {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
}

function emit() {
  subscribers.forEach((listener) => listener());
}

function setStore(next: ChatState | ((prev: ChatState) => ChatState)) {
  store = typeof next === "function" ? next(store) : next;
  emit();
}

function getActive(state: ChatState) {
  return state.conversations.find((c) => c.id === state.activeId) ?? state.conversations[0];
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const stored = loadConversations();
  if (stored.length > 0) {
    const normalized = normalizeConversations(stored);
    setStore({
      conversations: normalized,
      activeId: normalized[0].id,
      isStreaming: false,
      error: null,
    });
    saveConversations(normalized);
    return;
  }

  const fresh = newConversation();
  setStore({
    conversations: [fresh],
    activeId: fresh.id,
    isStreaming: false,
    error: null,
  });
  saveConversations([fresh]);
}

async function runCompletion(convId: string, history: ChatMessage[]) {
  setStore((prev) => ({ ...prev, isStreaming: true, error: null }));
  const controller = new AbortController();
  abortController = controller;

  const assistantId = uid();

  setStore((prev) => ({
    ...prev,
    conversations: prev.conversations.map((c) =>
      c.id === convId
        ? {
            ...c,
            messages: [
              ...c.messages,
              {
                id: assistantId,
                role: "assistant" as const,
                content: "",
                createdAt: Date.now(),
              },
            ],
          }
        : c
    ),
  }));

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        messages: history.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!res.ok || !res.body) {
      const detail = await res.text().catch(() => "");
      throw new Error(detail || `Request failed (${res.status})`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let acc = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      acc += decoder.decode(value, { stream: true });
      const current = acc;
      setStore((prev) => ({
        ...prev,
        conversations: prev.conversations.map((c) =>
          c.id === convId
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === assistantId ? { ...m, content: current } : m
                ),
              }
            : c
        ),
      }));
    }
  } catch (err) {
    if ((err as Error).name !== "AbortError") {
      setStore((prev) => ({
        ...prev,
        error:
          "Sorry, I couldn't reach the assistant just now. Please try again, or contact HCA Healthcare UK directly.",
      }));
    }
  } finally {
    abortController = null;
    setStore((prev) => {
      const nextConversations = prev.conversations.map((c) =>
        c.id === convId ? { ...c, updatedAt: Date.now() } : c
      );
      saveConversations(nextConversations);
      return {
        ...prev,
        isStreaming: false,
        conversations: nextConversations,
      };
    });
  }
}

export function useChat() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    ensureInitialized();
  }, []);

  const active = getActive(snapshot);

  const newChat = useCallback(() => {
    ensureInitialized();
    const fresh = newConversation();
    setStore((prev) => {
      const next = [fresh, ...prev.conversations];
      saveConversations(next);
      return { ...prev, conversations: next, activeId: fresh.id, error: null };
    });
  }, []);

  const selectChat = useCallback((id: string) => {
    ensureInitialized();
    setStore((prev) => ({ ...prev, activeId: id, error: null }));
  }, []);

  const deleteChat = useCallback((id: string) => {
    ensureInitialized();
    setStore((prev) => {
      const nextConversations = prev.conversations.filter((c) => c.id !== id);
      if (nextConversations.length === 0) {
        const fresh = newConversation();
        saveConversations([fresh]);
        return {
          ...prev,
          conversations: [fresh],
          activeId: fresh.id,
          error: null,
        };
      }

      saveConversations(nextConversations);
      return {
        ...prev,
        conversations: nextConversations,
        activeId: id === prev.activeId ? nextConversations[0].id : prev.activeId,
      };
    });
  }, []);

  const stop = useCallback(() => {
    abortController?.abort();
    abortController = null;
    setStore((prev) => ({ ...prev, isStreaming: false }));
  }, []);

  const send = useCallback(
    (text: string) => {
      ensureInitialized();
      const content = text.trim();
      const state = getSnapshot();
      const current = getActive(state);
      if (!content || state.isStreaming || !current) return;

      const userMsg: ChatMessage = {
        id: uid(),
        role: "user",
        content,
        createdAt: Date.now(),
      };

      const isFirstUser = !current.messages.some((m) => m.role === "user");
      const history = [...current.messages, userMsg];

      setStore((prev) => ({
        ...prev,
        error: null,
        conversations: prev.conversations.map((c) =>
          c.id === current.id
            ? {
                ...c,
                title: isFirstUser ? titleFrom(content) : c.title,
                messages: history,
              }
            : c
        ),
      }));

      void runCompletion(current.id, history);
    },
    []
  );

  const regenerate = useCallback(() => {
    ensureInitialized();
    const state = getSnapshot();
    const current = getActive(state);
    if (!current || state.isStreaming) return;

    // drop trailing assistant message, resend from last user turn
    const msgs = [...current.messages];
    while (msgs.length && msgs[msgs.length - 1].role === "assistant") {
      msgs.pop();
    }
    if (msgs.length === 0) return;

    setStore((prev) => ({
      ...prev,
      conversations: prev.conversations.map((c) =>
        c.id === current.id ? { ...c, messages: msgs } : c
      ),
    }));
    void runCompletion(current.id, msgs);
  }, []);

  const resetError = useCallback(() => {
    setStore((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    conversations: snapshot.conversations,
    active,
    activeId: snapshot.activeId,
    isStreaming: snapshot.isStreaming,
    error: snapshot.error,
    send,
    stop,
    regenerate,
    newChat,
    selectChat,
    deleteChat,
    resetError,
  };
}
