"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SearchBar } from "./search-bar";
import { Logo } from "./logo";
import { LocaleSwitcher } from "./locale-switcher";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    nav: "Menu utama",
    open: "Buka menu",
    close: "Tutup menu",
    consult: "Konsultasi",
    consultFree: "Konsultasi gratis",
    items: {
      about: "Tentang",
      services: "Layanan",
      experience: "Pengalaman",
      projects: "Proyek",
      education: "Pendidikan",
      blog: "Blog",
      contact: "Kontak",
    },
  },
  en: {
    nav: "Main menu",
    open: "Open menu",
    close: "Close menu",
    consult: "Consult",
    consultFree: "Free consultation",
    items: {
      about: "About",
      services: "Services",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      blog: "Blog",
      contact: "Contact",
    },
  },
};

export function Navigation({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { href: "/about", label: text.items.about },
    { href: "/jasa-pembuatan-website", label: text.items.services },
    { href: "/experience", label: text.items.experience },
    { href: "/projects", label: text.items.projects },
    { href: "/education", label: text.items.education },
    { href: "/blog", label: text.items.blog },
    { href: "/contact", label: text.items.contact },
  ].map((item) => ({ ...item, href: localePath(locale, item.href) }));
  const contactPath = localePath(locale, "/contact");

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label={text.nav}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page"
    >
      <div className="page flex h-[var(--nav-height)] items-center justify-between gap-5">
        <Logo locale={locale} onClick={closeMenu} />

        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`t-small block py-3 transition-colors ${
                  isActive(item.href) ? "font-semibold text-brand" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="-mr-3 flex items-center lg:mr-0 lg:gap-1">
          <SearchBar locale={locale} />
          <div className="hidden items-center gap-2 lg:flex">
            <LocaleSwitcher locale={locale} />
            <Link href={contactPath} className="btn-primary">
              {text.consult}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="btn-icon lg:hidden"
            aria-label={isMenuOpen ? text.close : text.open}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="page max-h-[calc(100dvh-var(--nav-height))] overflow-y-auto border-t border-line bg-page py-4 shadow-float lg:hidden"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`-mx-3 block rounded-md px-3 py-2.5 transition-colors ${
                    isActive(item.href)
                      ? "bg-brand-tint font-semibold text-brand"
                      : "text-ink-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-3 border-t border-line pt-4">
            <Link href={contactPath} onClick={closeMenu} className="btn-primary flex-1">
              {text.consultFree}
            </Link>
            <LocaleSwitcher locale={locale} />
          </div>
        </div>
      )}
    </nav>
  );
}
