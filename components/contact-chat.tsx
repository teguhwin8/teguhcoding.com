"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Mail, MapPin, MessageCircle, RotateCcw, Send } from "lucide-react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { BOT_NAME, CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/chatbot/constants";
import type { Locale } from "@/lib/i18n";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const MAX_CHARS = 500;
const TEXT = {
  id: {
    greeting:
      "Halo, saya Asisten Teguh. Ceritakan sedikit apa yang ingin dibuat atau dibenahi, nanti saya bantu petakan kebutuhannya. Anda sedang mencari bantuan soal apa?",
    unavailable: "Chat sedang bermasalah. Anda bisa menghubungi Teguh lewat WhatsApp.",
    error: "Maaf, terjadi kesalahan.",
    heading: "Mulai dari cerita singkat.",
    intro:
      "Ceritakan apa yang ingin dibuat atau dibenahi. Asisten Teguh akan membantu merangkum kebutuhan awal sebelum diteruskan ke Teguh.",
    open: "Terbuka untuk proyek terpilih",
    helpTitle: "Biasanya saya membantu untuk",
    help: [
      "Website dan aplikasi web baru",
      "Perbaikan, performa, dan keamanan website",
      "Konsultasi teknis dan kolaborasi",
    ],
    direct: "Lebih nyaman kontak langsung?",
    replyTime: "Biasanya dibalas di hari kerja, maksimal 1×24 jam.",
    chatLabel: "Chat dengan Asisten Teguh",
    subtitle: "Asisten AI · harga final dikonfirmasi Teguh",
    reset: "Mulai percakapan baru",
    typing: "Asisten sedang mengetik",
    loadingSuggestions: "Menyiapkan pilihan…",
    placeholder: "Tulis kebutuhan Anda…",
    inputLabel: "Tulis pesan untuk Asisten Teguh",
    send: "Kirim pesan",
    consent:
      "Asisten akan meminta izin sebelum meneruskan nama dan kontak Anda ke Teguh. Ingin bicara langsung?",
  },
  en: {
    greeting:
      "Hi, I'm Teguh's Assistant. Tell me a little about what you want to build or fix, and I'll help map out what you need. What are you looking for help with?",
    unavailable: "The chat is having trouble. You can contact Teguh on WhatsApp.",
    error: "Sorry, something went wrong.",
    heading: "Start with a short story.",
    intro:
      "Tell me what you want to build or fix. Teguh's Assistant helps summarize what you need before passing it on to Teguh.",
    open: "Open for selected projects",
    helpTitle: "What I usually help with",
    help: [
      "New websites and web apps",
      "Website fixes, performance, and security",
      "Technical consulting and collaboration",
    ],
    direct: "Prefer to get in touch directly?",
    replyTime: "Usually answered on business days, within 24 hours.",
    chatLabel: "Chat with Teguh's Assistant",
    subtitle: "AI assistant · final prices confirmed by Teguh",
    reset: "Start a new conversation",
    typing: "The assistant is typing",
    loadingSuggestions: "Preparing options…",
    placeholder: "Describe what you need…",
    inputLabel: "Write a message to Teguh's Assistant",
    send: "Send message",
    consent:
      "The assistant will ask before passing your name and contact details to Teguh. Want to talk directly?",
  },
};

const greeting = (locale: Locale): Message => ({ role: "assistant", content: TEXT[locale].greeting });

function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((part, index) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all underline underline-offset-2"
          >
            {part}
          </a>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function ContactChat({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const [messages, setMessages] = useState<Message[]>([greeting(locale)]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(true);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const suggestionAbortRef = useRef<AbortController | null>(null);
  const suggestionRequestRef = useRef(0);

  const loadSuggestions = useCallback(async (assistantMessage: string, previousSuggestions: string[] = []) => {
    suggestionAbortRef.current?.abort();
    const controller = new AbortController();
    const requestId = ++suggestionRequestRef.current;
    suggestionAbortRef.current = controller;
    setSuggestionsLoading(true);
    try {
      const response = await fetch("/api/chat/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assistantMessage, previousSuggestions }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Suggestions unavailable");
      const data = (await response.json()) as { suggestions?: unknown };
      if (requestId === suggestionRequestRef.current) {
        setSuggestions(
          Array.isArray(data.suggestions)
            ? data.suggestions.filter((item): item is string => typeof item === "string").slice(0, 4)
            : [],
        );
      }
    } catch {
      if (requestId === suggestionRequestRef.current) setSuggestions([]);
    } finally {
      if (requestId === suggestionRequestRef.current) setSuggestionsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSuggestions(TEXT[locale].greeting);
    return () => {
      abortRef.current?.abort();
      suggestionAbortRef.current?.abort();
      suggestionRequestRef.current += 1;
    };
  }, [loadSuggestions, locale]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, suggestions]);

  async function send(draft: string) {
    const content = draft.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    const previousSuggestions = suggestions;
    suggestionAbortRef.current?.abort();
    suggestionRequestRef.current += 1;
    const history = [...messages.filter((message) => !message.error), { role: "user" as const, content }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setSuggestions([]);
    setSuggestionsLoading(false);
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
        body: JSON.stringify({ locale, messages: history }),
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
      reply += decoder.decode();
    } catch (error) {
      if (controller.signal.aborted) return;
      failed = true;
      reply = error instanceof Error ? error.message : text.error;
    } finally {
      if (!controller.signal.aborted) {
        setMessages([...history, { role: "assistant", content: reply, error: failed }]);
        setLoading(false);
        if (!failed && reply.trim()) {
          void loadSuggestions(reply, previousSuggestions);
        }
      }
    }
  }

  function reset() {
    abortRef.current?.abort();
    suggestionAbortRef.current?.abort();
    suggestionRequestRef.current += 1;
    setLoading(false);
    setMessages([greeting(locale)]);
    setSuggestions([]);
    setInput("");
    void loadSuggestions(text.greeting);
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  const latestMessage = messages[messages.length - 1];

  return (
    <div className="page page-top">
      <PageHeader title={text.heading}>
        <p>{text.intro}</p>
      </PageHeader>

      <div className="grid items-start gap-12 lg:grid-cols-[5fr_7fr]">
        <aside className="order-last lg:order-first">
          <p className="status">{text.open}</p>
          <h2 className="t-h3 mt-8">{text.helpTitle}</h2>
          <ul className="mt-3 space-y-2 text-ink-muted">
            {text.help.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check size={18} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <h2 className="t-h3 mt-8">{text.direct}</h2>
          <ul className="mt-3 space-y-2 text-ink-muted">
            <li className="flex items-center gap-3">
              <MessageCircle size={18} className="shrink-0" aria-hidden="true" />
              <a className="link-inline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp Teguh
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0" aria-hidden="true" />
              <a className="link-inline break-all" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0" aria-hidden="true" />
              Yogyakarta, Indonesia
            </li>
          </ul>
          <p className="t-small mt-6 text-ink-subtle">{text.replyTime}</p>
        </aside>

        <section className="card flex h-[620px] max-h-[calc(100dvh-7rem)] flex-col" aria-label={text.chatLabel}>
          <header className="flex items-center gap-3 border-b border-line py-3 pl-4 pr-2">
            <Image src="/favicon/favicon-96x96.png" alt="" width={40} height={40} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="t-label">{BOT_NAME[locale]}</p>
              <p className="t-meta text-ink-subtle">{text.subtitle}</p>
            </div>
            <button type="button" onClick={reset} className="btn-icon" aria-label={text.reset} title={text.reset}>
              <RotateCcw size={18} />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`t-small max-w-[85%] whitespace-pre-wrap rounded-md px-3.5 py-2.5 ${
                  message.role === "user"
                    ? "bg-brand-tint"
                    : message.error
                      ? "bg-danger-tint text-danger"
                      : "bg-surface"
                }`}>
                  {message.content ? (
                    <Linkified text={message.content} />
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

            {latestMessage?.role === "assistant" && !latestMessage.error && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    disabled={suggestionsLoading}
                    className="t-meta rounded-md border border-control px-3 py-2 text-left transition-colors hover:border-brand hover:text-brand disabled:opacity-60"
                  >
                    {suggestion}
                  </button>
                ))}
                {suggestionsLoading && <span className="t-meta py-2 text-ink-subtle">{text.loadingSuggestions}</span>}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-line p-4">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value.slice(0, MAX_CHARS))}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    void send(input);
                  }
                }}
                rows={1}
                maxLength={MAX_CHARS}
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
              {text.consent}{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-inline">
                WhatsApp Teguh
              </a>
            </p>
          </form>
        </section>
      </div>
    </div>
  );
}
