"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Search, X } from "lucide-react";
import Link from "next/link";
import type { PostSummary } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    placeholder: "Cari artikel...",
    clear: "Hapus",
    empty: "Tidak ada hasil untuk",
    all: "Lihat semua",
    open: "Cari artikel (Ctrl+K)",
  },
  en: {
    placeholder: "Search articles...",
    clear: "Clear",
    empty: "No results for",
    all: "See all",
    open: "Search articles (Ctrl+K)",
  },
};

export function SearchBar({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [mounted, setMounted] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === "Escape") closeSearch();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeSearch();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const fetchResults = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); setLoading(false); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?locale=${locale}&q=${encodeURIComponent(q)}`);
      const data: PostSummary[] = await res.json();
      setResults(Array.isArray(data) ? data.slice(0, 6) : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [locale]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    setActiveIndex(-1);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchResults(val), 350);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        router.push(localePath(locale, `/blog/${results[activeIndex].slug}`));
        closeSearch();
      } else if (query.trim()) {
        router.push(localePath(locale, `/search?q=${encodeURIComponent(query.trim())}`));
        closeSearch();
      }
    }
  };

  const closeSearch = () => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
    setActiveIndex(-1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(localePath(locale, `/search?q=${encodeURIComponent(query.trim())}`));
      closeSearch();
    }
  };

  const modal = isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center px-4 pt-20">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy/40" onClick={closeSearch} />

          {/* Panel */}
          <div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label={text.open}
            className="relative w-full max-w-lg overflow-hidden rounded-lg border border-line bg-page shadow-float"
          >
            {/* Input row */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 border-b border-line px-4"
            >
              <Search size={18} className="shrink-0 text-ink-subtle" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder={text.placeholder}
                aria-label={text.placeholder}
                className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink placeholder:text-ink-subtle focus-visible:outline-none"
                autoComplete="off"
              />
              {loading && (
                <Loader2 size={18} className="shrink-0 animate-spin text-ink-subtle" />
              )}
              {!loading && query && (
                <button
                  type="button"
                  onClick={() => { setQuery(""); setResults([]); inputRef.current?.focus(); }}
                  className="btn-icon -mr-3"
                  aria-label={text.clear}
                >
                  <X size={18} />
                </button>
              )}
            </form>

            {/* Results */}
            {results.length > 0 && (
              <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                {results.map((post, idx) => {
                  return (
                    <li key={post.slug}>
                      <Link
                        href={localePath(locale, `/blog/${post.slug}`)}
                        onClick={closeSearch}
                        className={`flex flex-col px-4 py-3 transition-colors ${
                          idx === activeIndex ? "bg-surface" : "hover:bg-surface"
                        }`}
                      >
                        <span className="t-label line-clamp-1">{post.title}</span>
                        {post.excerpt && (
                          <span className="t-meta line-clamp-1 font-normal text-ink-subtle">{post.excerpt}</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Empty */}
            {!loading && query.trim() && results.length === 0 && (
              <div className="t-small px-4 py-10 text-center text-ink-muted">
                {text.empty} &ldquo;{query}&rdquo;
              </div>
            )}

            {/* Footer */}
            <div className="flex min-h-[44px] items-center justify-between border-t border-line bg-surface px-4 py-2">
              <span className="t-meta flex items-center gap-1 text-ink-subtle">
                {["↑↓", "↵", "Esc"].map((k) => (
                  <kbd key={k} className="rounded-sm border border-line bg-page px-1.5 py-0.5 font-sans">
                    {k}
                  </kbd>
                ))}
              </span>
              {query.trim() && (
                <button
                  type="button"
                  onClick={handleSubmit as unknown as React.MouseEventHandler}
                  className="link-action"
                >
                  {text.all}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
  );

  return (
    <>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 50); }}
        className="btn-icon"
        aria-label={text.open}
        title={text.open}
      >
        <Search size={20} />
      </button>

      {/* Portal — renders at document.body, outside any transform context */}
      {mounted && createPortal(modal, document.body)}
    </>
  );
}
