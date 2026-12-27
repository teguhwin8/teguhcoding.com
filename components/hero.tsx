"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { LuGithub, LuLinkedin, LuTwitter } from "react-icons/lu";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappConsultUrl } from "@/lib/chatbot/constants";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    status: "Menerima proyek baru · dibalas di hari kerja",
    headline: "Website untuk usaha Anda,",
    headlineAccent: "dikerjakan langsung oleh developernya.",
    intro:
      "Company profile, toko online, dan website sekolah yang cepat dibuka di HP, isinya bisa Anda ubah sendiri, dan siap ditemukan di Google. Anda ngobrol langsung dengan saya, bukan lewat perantara.",
    consult: "Konsultasi gratis via WhatsApp",
    services: "Lihat layanan & harga",
    stats: [
      { value: "6+", label: "Tahun membuat website" },
      { value: "20+", label: "Proyek selesai" },
      { value: "30 hari", label: "Garansi perbaikan bug" },
    ],
    photoAlt: "Teguh Widodo, web developer di Yogyakarta",
    cv: "Unduh CV",
  },
  en: {
    status: "Open for new projects · replies on business days",
    headline: "Websites for your business,",
    headlineAccent: "built directly by the developer.",
    intro:
      "Company profiles, online stores, and school websites that load fast on phones, that you can edit yourself, and that are ready to be found on Google. You talk directly to me, not to a middleman.",
    consult: "Free consultation on WhatsApp",
    services: "See services & pricing",
    stats: [
      { value: "6+", label: "Years building websites" },
      { value: "20+", label: "Projects completed" },
      { value: "30 days", label: "Bug fix warranty" },
    ],
    photoAlt: "Teguh Widodo, web developer in Yogyakarta",
    cv: "Download CV",
  },
};

export function Hero({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <section className="pt-28 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] gap-16 items-start">
          {/* Left — text. Tanpa animasi masuk: H1 adalah elemen LCP. */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-muted)] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {text.status}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[var(--text)] leading-[1.1] mb-6">
              {text.headline}{" "}
              <span
                className="italic font-normal"
                style={{ fontFamily: "var(--font-instrument)" }}
              >
                {text.headlineAccent}
              </span>
            </h1>

            <p className="text-lg text-[var(--text-muted)] leading-relaxed max-w-xl mb-10">
              {text.intro}
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href={whatsappConsultUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={15} />
                {text.consult}
              </a>
              <Link href={localePath(locale, "/jasa-pembuatan-website")} className="btn-secondary">
                {text.services}
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="flex gap-8">
              {text.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-semibold whitespace-nowrap text-[var(--text)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo + socials */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-[var(--border)]">
              <Image
                src="/teguh.jpg"
                alt={text.photoAlt}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                {
                  href: "https://github.com/teguhwin8",
                  icon: LuGithub,
                  label: "GitHub",
                },
                {
                  href: "https://www.linkedin.com/in/teguhwin8/",
                  icon: LuLinkedin,
                  label: "LinkedIn",
                },
                {
                  href: "https://twitter.com/teguhcoding",
                  icon: LuTwitter,
                  label: "Twitter",
                },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Name card */}
            <div className="text-center">
              <p className="font-semibold text-sm text-[var(--text)]">
                Teguh Widodo
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Yogyakarta, Indonesia
              </p>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--text)]"
              >
                {text.cv}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
