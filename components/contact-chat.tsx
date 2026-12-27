"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Clock3, Mail, MapPin, RotateCcw, Send, MessageCircle } from "lucide-react";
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
    label: "Kontak · Yogyakarta, Indonesia",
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
    replyTime: "{text.replyTime}",
    chatLabel: "Chat dengan Asisten Teguh",
    subtitle: "Asisten AI · harga final dikonfirmasi Teguh",
    reset: "Mulai percakapan baru",
    start: "Mulai percakapan",
    typing: "Asisten sedang mengetik",
    loadingSuggestions: "Menyiapkan pilihan…",
    placeholder: "Tulis kebutuhanmu…",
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
    label: "Contact · Yogyakarta, Indonesia",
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
    start: "Start of conversation",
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
    <div className="mx-auto min-h-screen max-w-6xl px-5 pb-16 pt-24 sm:px-8 lg:pb-24 lg:pt-28">
      <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]">
        {text.label}
      </p>
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
        {text.heading}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
        {text.intro}
      </p>

      <section className="mt-8 grid items-start gap-6 lg:mt-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
        <aside className="pt-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {text.open}
          </div>
          <h2 className="mb-4 mt-8 hidden text-sm font-semibold text-[var(--text)] lg:block">{text.helpTitle}</h2>
          <ul className="hidden space-y-3 text-sm text-[var(--text-muted)] lg:block">
            {text.help.map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-[var(--border)] text-[10px] text-[var(--text-subtle)]">
                  0{index + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 hidden border-t border-[var(--border)] pt-5 lg:block">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {text.direct}
            </p>
            <a className="flex items-center gap-2 py-1.5 text-sm text-[var(--text)] underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={15} /> {CONTACT_EMAIL}
            </a>
            <a className="flex items-center gap-2 py-1.5 text-sm text-[var(--text)] underline underline-offset-4" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} /> WhatsApp Teguh
            </a>
            <p className="mt-3 flex items-center gap-2 text-xs text-[var(--text-subtle)]">
              <MapPin size={14} /> Yogyakarta, Indonesia
            </p>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-[var(--text-subtle)] lg:mt-5">
            <Clock3 size={14} className="mt-0.5 shrink-0" /> Biasanya dibalas di hari kerja, maksimal 1×24 jam.
          </p>
        </aside>

        <section className="flex min-h-[590px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_16px_55px_rgba(17,17,17,0.07)] sm:min-h-[620px]" aria-label={text.chatLabel}>
          <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--text)] text-xs font-bold tracking-wide text-white">TW</div>
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">{BOT_NAME[locale]}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{text.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
              aria-label={text.reset}
              title={text.reset}
            >
              <RotateCcw size={17} />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-white to-[#fdfdfd] px-4 py-5 sm:min-h-[390px] sm:px-6 sm:py-6" aria-live="polite">
            <p className="mb-5 text-center text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">{text.start}</p>
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                {message.role === "assistant" && (
                  <div className="mr-2 mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-white text-[8px] font-bold text-[var(--text)]">TW</div>
                )}
                <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed sm:max-w-[84%] sm:px-4 sm:py-3 ${
                  message.role === "user"
                    ? "rounded-br-md bg-[var(--text)] text-white"
                    : message.error
                      ? "rounded-bl-md border border-red-200 bg-red-50 text-red-700"
                      : "rounded-bl-md bg-[var(--surface)] text-[var(--text)]"
                }`}>
                  {message.content ? (
                    <Linkified text={message.content} />
                  ) : (
                    <span className="inline-flex gap-1 py-1" aria-label={text.typing}>
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text-muted)]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text-muted)] [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--text-muted)] [animation-delay:300ms]" />
                    </span>
                  )}
                </div>
              </div>
            ))}

            {latestMessage?.role === "assistant" && !latestMessage.error && !loading && (
              <div className="ml-8 flex flex-wrap gap-2 pt-0.5">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    disabled={suggestionsLoading}
                    className="rounded-full border border-[var(--border-strong)] bg-white px-3 py-2 text-left text-[11px] text-[var(--text)] transition hover:bg-[var(--surface)] disabled:opacity-60 sm:py-2.5 sm:text-xs"
                  >
                    {suggestion}
                  </button>
                ))}
                {suggestionsLoading && <span className="py-2 text-[11px] text-[var(--text-subtle)]">{text.loadingSuggestions}</span>}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-[var(--border)] bg-white px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
            <div className="flex items-end gap-2 rounded-xl border border-[var(--border-strong)] p-1.5 pl-3">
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
                className="max-h-28 min-h-10 flex-1 resize-none border-0 bg-transparent py-2 text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-subtle)] focus:ring-0"
              />
              <button type="submit" disabled={loading || !input.trim()} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--text)] text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40" aria-label={text.send}>
                <Send size={15} />
              </button>
            </div>
            <p className="mt-2.5 px-1 text-[10px] leading-relaxed text-[var(--text-subtle)] sm:text-[11px]">
              {text.consent}{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] underline underline-offset-2">WhatsApp Teguh</a>
            </p>
          </form>
        </section>
      </section>
    </div>
  );
}
