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

/** Link to the current page in the other language. */
export function LocaleSwitcher({ locale: current }: { locale: Locale }) {
  const { path } = splitLocalePath(usePathname());
  const [fallback] = useContext(FallbackContext);
  const other = LOCALES.find((locale) => locale !== current) ?? current;

  return (
    <Link
      href={localePath(other, fallback ?? path)}
      hrefLang={other}
      lang={other}
      prefetch={false}
      aria-label={LABELS[other]}
      title={LABELS[other]}
      className="btn-icon t-label"
    >
      {other.toUpperCase()}
    </Link>
  );
}
