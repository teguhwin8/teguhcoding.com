"use client";

import { useState } from "react";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

interface TagFilterProps {
  locale: Locale;
  allTags: string[];
  currentTag?: string;
  initialVisibleCount?: number;
}

const TEXT = {
  id: { all: "Semua", more: "lainnya", less: "Sembunyikan" },
  en: { all: "All", more: "more", less: "Show less" },
};

export default function TagFilter({
  locale,
  allTags,
  currentTag,
  initialVisibleCount = 12,
}: TagFilterProps) {
  const text = TEXT[locale];
  const [showAll, setShowAll] = useState(false);

  const visibleTags = showAll ? allTags : allTags.slice(0, initialVisibleCount);
  const hiddenCount = allTags.length - initialVisibleCount;

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-10">
      <Link href={localePath(locale, "/blog")} className={`tag-pill${!currentTag ? " active" : ""}`}>
        {text.all}
      </Link>

      {visibleTags.map((t) => (
        <Link
          key={t}
          href={localePath(locale, `/blog?tag=${encodeURIComponent(t)}`)}
          className={`tag-pill${currentTag === t ? " active" : ""}`}
        >
          {t}
        </Link>
      ))}

      {!showAll && hiddenCount > 0 && (
        <button
          onClick={() => setShowAll(true)}
          className="tag-pill"
        >
          +{hiddenCount} {text.more}
        </button>
      )}

      {showAll && hiddenCount > 0 && (
        <button
          onClick={() => setShowAll(false)}
          className="tag-pill"
        >
          {text.less}
        </button>
      )}
    </div>
  );
}
