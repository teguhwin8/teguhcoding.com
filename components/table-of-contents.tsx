"use client";

import { useEffect, useMemo, useState } from "react";
import { List, X } from "lucide-react";
import GithubSlugger from "github-slugger";
import type { Locale } from "@/lib/i18n";
import { stripMarkdownEscapes } from "@/lib/seo";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  locale: Locale;
  content: string;
}

// Function to extract headings from markdown.
// IDs use github-slugger, the same slugger rehype-slug uses, so duplicate
// headings get the same "-1", "-2" suffixes as the rendered article.
function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  const slugger = new GithubSlugger();
  const lines = markdown.split('\n');

  let inCodeBlock = false;

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{1,6})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = stripMarkdownEscapes(
        match[2].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/(?<!\\)[*_`]/g, ''),
      ).trim();
      // Slug every level so suffixes stay in sync, but only list h2/h3
      const id = slugger.slug(text);

      if (level === 2 || level === 3) {
        headings.push({ id, text, level });
      }
    }
  }

  return headings;
}

function HeadingList({
  headings,
  activeId,
  onSelect,
}: {
  headings: Heading[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="space-y-1">
      {headings.map(({ id, text, level }) => {
        const isActive = activeId === id;
        const isH2 = level === 2;

        return (
          <li key={id}>
            <button
              onClick={() => onSelect(id)}
              aria-current={isActive ? "true" : undefined}
              className={`w-full rounded-sm px-3 py-2 text-left transition-colors ${
                isH2 ? "t-label" : "t-meta pl-6"
              } ${
                isActive
                  ? "bg-brand-tint text-brand"
                  : "font-medium text-ink-muted hover:bg-surface hover:text-ink"
              }`}
            >
              {text}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function TableOfContents({ locale, content }: TableOfContentsProps) {
  const title = locale === "id" ? "Daftar isi" : "Contents";
  const headings = useMemo(() => extractHeadings(content), [content]);
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0% 0% -80% 0%" }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ block: "start" });
      setIsOpen(false);
    }
  };

  const toggleLabel = locale === "id" ? "Buka daftar isi" : "Open contents";
  const closeLabel = locale === "id" ? "Tutup daftar isi" : "Close contents";

  return (
    <>
      {/* Desktop: sticky sidebar next to the article */}
      <aside className="sticky top-24 hidden max-h-[calc(100vh-8rem)] self-start overflow-y-auto xl:block">
        <p className="t-label mb-2 px-3">{title}</p>
        <nav aria-label={title}>
          <HeadingList headings={headings} activeId={activeId} onSelect={handleClick} />
        </nav>
      </aside>

      {/* Mobile & tablet: floating button + bottom sheet */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-5 z-40 grid h-12 w-12 place-items-center rounded-md border border-control bg-page text-ink shadow-float xl:hidden"
        aria-label={toggleLabel}
        aria-expanded={isOpen}
      >
        <List size={20} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] bg-navy/40 xl:hidden" onClick={() => setIsOpen(false)} />
      )}

      <div
        inert={!isOpen}
        className={`fixed inset-x-0 bottom-0 z-[60] max-h-[75vh] overflow-y-auto rounded-t-lg bg-page shadow-float transition-transform duration-200 ease-out xl:hidden ${
          isOpen ? "translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-page py-2 pl-6 pr-3">
          <p className="t-h3">{title}</p>
          <button type="button" onClick={() => setIsOpen(false)} className="btn-icon" aria-label={closeLabel}>
            <X size={20} />
          </button>
        </div>
        <nav aria-label={title} className="px-3 py-4">
          <HeadingList headings={headings} activeId={activeId} onSelect={handleClick} />
        </nav>
      </div>
    </>
  );
}
