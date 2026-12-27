"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { BOT_NAME, WHATSAPP_URL } from "@/lib/chatbot/constants";
import { localePath, type Locale } from "@/lib/i18n";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const STORAGE_KEY: Record<Locale, string> = { id: "teguh-chat-v1", en: "teguh-chat-v1-en" };
const MAX_CHARS = 500;
const TEXT = {
  id: {
    greeting:
      "Halo, saya Asisten Teguh (asisten AI). Ada yang bisa saya bantu soal pembuatan website, aplikasi, atau keamanan website?",
    quickReplies: ["Mau bikin website sekolah", "Website saya kena judol", "Berapa kisaran harganya?"],
    unavailable: `Maaf, asisten sedang bermasalah. Hubungi Teguh lewat WhatsApp: ${WHATSAPP_URL}`,
    error: "Maaf, terjadi kesalahan.",
    open: "Buka chat",
    ask: "Tanya",
    dialog: "Chat dengan",
    subtitle: "Asisten AI · harga final dikonfirmasi Teguh",
    reset: "Mulai obrolan baru",
    close: "Tutup chat",
    typing: "Sedang mengetik",
    placeholder: "Tulis pesan…",
    inputLabel: "Tulis pesan",
    send: "Kirim pesan",
    direct: "Lebih suka chat langsung?",
  },
  en: {
    greeting:
      "Hi, I'm Teguh's Assistant (an AI assistant). Can I help with building a website, an app, or website security?",
    quickReplies: ["I need a school website", "My website was hacked", "What are the price ranges?"],
    unavailable: `Sorry, the assistant is having trouble. Contact Teguh on WhatsApp: ${WHATSAPP_URL}`,
    error: "Sorry, something went wrong.",
    open: "Open chat with",
    ask: "Ask",
    dialog: "Chat with",
    subtitle: "AI assistant · final prices confirmed by Teguh",
    reset: "Start a new chat",
    close: "Close chat",
    typing: "Typing",
    placeholder: "Write a message…",
    inputLabel: "Write a message",
    send: "Send message",
    direct: "Prefer to chat directly?",
  },
};

const greeting = (locale: Locale): Message => ({ role: "assistant", content: TEXT[locale].greeting });

function loadMessages(locale: Locale): Message[] {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY[locale]);
    if (saved) {
      const parsed = JSON.parse(saved) as Message[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // sessionStorage bisa tidak tersedia (mode privat, dll.)
  }
  return [greeting(locale)];
}

function saveMessages(locale: Locale, messages: Message[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY[locale], JSON.stringify(messages));
  } catch {
    // abaikan
  }
}

// Ubah URL di jawaban bot jadi link yang bisa diklik, tanpa dangerouslySetInnerHTML.
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 break-all"
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

export default function ChatWidget({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const botName = BOT_NAME[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting(locale)]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages(loadMessages(locale));
  }, [locale]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  if (pathname === localePath(locale, "/contact")) return null;

  const send = async (draft: string) => {
    const content = draft.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    const history = [...messages.filter((m) => !m.error), { role: "user" as const, content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let reply = "";
    let failed = false;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || text.unavailable);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      failed = true;
      reply = error instanceof Error ? error.message : text.error;
    } finally {
      if (!controller.signal.aborted) {
        const final = [...history, { role: "assistant" as const, content: reply, error: failed }];
        setMessages(final);
        saveMessages(locale, final);
        setLoading(false);
      }
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setLoading(false);
    setMessages([greeting(locale)]);
    saveMessages(locale, [greeting(locale)]);
    inputRef.current?.focus();
  };

  const showQuickReplies = messages.length === 1 && !loading;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary fixed bottom-5 right-5 z-40 min-h-[48px] min-w-[48px] !px-3 shadow-float sm:!px-5"
          aria-label={`${text.open} ${botName}`}
        >
          <MessageCircle size={20} aria-hidden="true" />
          <span className="hidden sm:inline">{text.ask} {botName}</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={`${text.dialog} ${botName}`}
          className="fixed inset-0 z-[60] flex flex-col bg-page sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[580px] sm:max-h-[calc(100vh-2.5rem)] sm:w-[400px] sm:overflow-hidden sm:rounded-lg sm:border sm:border-line sm:shadow-float"
        >
          <div className="flex items-center gap-3 border-b border-line py-3 pl-4 pr-2">
            <Image src="/favicon/favicon-96x96.png" alt="" width={40} height={40} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="t-label">{botName}</p>
              <p className="t-meta text-ink-subtle">{text.subtitle}</p>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                onClick={reset}
                className="btn-icon"
                aria-label={text.reset}
                title={text.reset}
              >
                <RotateCcw size={18} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-icon"
                aria-label={text.close}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`t-small max-w-[85%] whitespace-pre-wrap rounded-md px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "bg-brand-tint"
                      : m.error
                        ? "bg-danger-tint text-danger"
                        : "bg-surface"
                  }`}
                >
                  {m.content ? (
                    <Linkified text={m.content} />
                  ) : (
                    <span className="inline-flex gap-1 py-1" aria-label={text.typing}>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-subtle" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-subtle [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-subtle [animation-delay:300ms]" />
                    </span>
                  )}
                </div>
              </div>
            ))}

            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 pt-1">
                {text.quickReplies.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="t-meta rounded-md border border-control px-3 py-2 text-left transition-colors hover:border-brand hover:text-brand"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-line p-4"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder={text.placeholder}
                aria-label={text.inputLabel}
                className="form-input max-h-28 flex-1 resize-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="btn-primary w-11 shrink-0 !px-0"
                aria-label={text.send}
              >
                <Send size={18} />
              </button>
            </div>
            <p className="t-meta mt-3 text-ink-subtle">
              {text.direct}{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-inline">
                WhatsApp Teguh
              </a>
            </p>
          </form>
        </div>
      )}
    </>
  );
}
