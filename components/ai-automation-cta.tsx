import { ArrowRight, Check } from "lucide-react";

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
    <aside aria-label={text.label} className={`my-12 rounded-lg bg-surface p-6 md:p-8 ${className}`}>
      <p className="t-meta text-ink-subtle">
        {text.badge} · {text.discount}
      </p>
      <h2 className="t-h3 mt-2">{text.title}</h2>
      <p className="t-small mt-3 text-ink-muted">{text.text}</p>

      <ul className="t-small my-6 grid gap-2 sm:grid-cols-2">
        {text.points.map((point) => (
          <li key={point} className="flex items-start gap-2">
            <Check size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <div className="flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
        <p>
          <span className="t-meta block text-ink-subtle">{text.promo}</span>
          <span className="t-h3">{text.price}</span>
          <span className="t-small text-ink-muted">{text.period}</span>
        </p>
        <a href="/go/hostinger-ai" target="_blank" rel="noopener noreferrer" className="btn-secondary">
          {text.button}
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>

      <p className="t-meta mt-4 font-normal text-ink-subtle">{text.note}</p>
    </aside>
  );
}
