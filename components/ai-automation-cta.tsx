import React from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import type { Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    label: "Rekomendasi Hostinger AI Automation App",
    badge: "Rekomendasi Developer",
    discount: "Diskon 20% Aktif",
    title: "Punya Asisten AI Pribadi 24 Jam di Telegram & WhatsApp Tanpa Setup Server",
    text: "Ingin bot AI pintar yang aktif nonstop untuk tugas harian, riset, atau otomasi bisnis? Hostinger AI Automation App siap dalam 60 detik berbasis Docker tanpa ribet instal Linux atau urus SSL.",
    points: [
      "Integrasi Telegram & WhatsApp bawaan",
      "Full CLI access & Docker environment",
      "Kredit AI bawaan + web search built-in",
      "Mulai Rp78.900/bln (hemat hingga Rp378rb)",
    ],
    promo: "Harga promo hemat 20%",
    price: "Rp78.900",
    period: "/bulan",
    button: "Klaim Diskon 20% di Hostinger",
    note: "*Link referral resmi Hostinger. Dapatkan diskon 20% otomatis di halaman checkout.",
  },
  en: {
    label: "Recommended: Hostinger AI Automation App",
    badge: "Developer Pick",
    discount: "20% Discount Active",
    title: "Your Own 24/7 AI Assistant on Telegram & WhatsApp, No Server Setup",
    text: "Want a smart AI bot that runs nonstop for daily tasks, research, or business automation? Hostinger AI Automation App is ready in 60 seconds on Docker, without installing Linux or dealing with SSL.",
    points: [
      "Built-in Telegram & WhatsApp integration",
      "Full CLI access & Docker environment",
      "Included AI credits + built-in web search",
      "From Rp78,900/mo (save up to Rp378k)",
    ],
    promo: "Promo price, 20% off",
    price: "Rp78,900",
    period: "/month",
    button: "Claim 20% Off at Hostinger",
    note: "*Official Hostinger referral link. The 20% discount is applied automatically at checkout.",
  },
};

interface AiAutomationCtaProps {
  locale: Locale;
  className?: string;
}

export default function AiAutomationCta({ locale, className = "" }: AiAutomationCtaProps) {
  const text = TEXT[locale];
  return (
    <aside
      aria-label={text.label}
      className={`rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-[var(--bg-card)] p-6 md:p-8 my-10 relative overflow-hidden clean-card ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[var(--text)] text-[var(--bg)]">
          <Sparkles size={13} />
          {text.badge}
        </span>
        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
          {text.discount}
        </span>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl md:text-2xl font-semibold text-[var(--text)] tracking-tight">
          {text.title}
        </h3>
        <p className="text-sm md:text-base text-[var(--text-muted)] leading-relaxed">
          {text.text}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-6">
        {text.points.map((point) => (
          <div key={point} className="flex items-center gap-2 text-xs md:text-sm text-[var(--text)]">
            <Check size={16} className="text-emerald-500 shrink-0" />
            <span>{point}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
        <div>
          <span className="text-xs text-[var(--text-subtle)] block">{text.promo}</span>
          <span className="text-lg md:text-xl font-bold text-[var(--text)]">
            {text.price} <span className="text-xs font-normal text-[var(--text-muted)]">{text.period}</span>
          </span>
        </div>

        <a
          href="/go/hostinger-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary justify-center text-sm font-medium py-2.5 px-5"
        >
          <span>{text.button}</span>
          <ArrowRight size={16} />
        </a>
      </div>

      <p className="mt-3 text-[11px] text-[var(--text-subtle)]">
        {text.note}
      </p>
    </aside>
  );
}
