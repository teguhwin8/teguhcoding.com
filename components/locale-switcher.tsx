"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, localePath, splitLocalePath, type Locale } from "@/lib/i18n";

const LABELS = { id: "Bahasa Indonesia", en: "English" };

const FallbackContext = createContext<[string | null, Dispatch<SetStateAction<string | null>>]>([
  null,
  () => {},
]);

export function LocaleSwitcherProvider({ children }: { children: ReactNode }) {
  return <FallbackContext.Provider value={useState<string | null>(null)}>{children}</FallbackContext.Provider>;
}

/** Put on a page with no translation: the switcher then opens `path` in the other language. */
export function UntranslatedPage({ path }: { path: string }) {
  const [, setFallback] = useContext(FallbackContext);
  useEffect(() => {
    setFallback(path);
    return () => setFallback(null);
  }, [path, setFallback]);
  return null;
}

/** Links to the current page in each language. */
export function LocaleSwitcher({ locale: current }: { locale: Locale }) {
  const { path } = splitLocalePath(usePathname());
  const [fallback] = useContext(FallbackContext);

  return (
    <div
      role="group"
      aria-label={current === "id" ? "Pilih bahasa" : "Choose language"}
      className="flex items-center rounded-full border border-[var(--border)] p-0.5 text-[11px] font-medium"
    >
      {LOCALES.map((locale) =>
        locale === current ? (
          <span
            key={locale}
            aria-current="true"
            className="rounded-full bg-[var(--text)] px-2 py-1 uppercase leading-none text-white"
          >
            {locale}
          </span>
        ) : (
          <Link
            key={locale}
            href={localePath(locale, fallback ?? path)}
            hrefLang={locale}
            prefetch={false}
            aria-label={LABELS[locale]}
            title={LABELS[locale]}
            className="rounded-full px-2 py-1 uppercase leading-none text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            {locale}
          </Link>
        ),
      )}
    </div>
  );
}
