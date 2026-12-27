"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, ArrowRight } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    title: "Halaman tidak ditemukan",
    text: "Halaman yang kamu cari tidak ada atau sudah dipindahkan. Periksa kembali URL, atau kembali ke halaman utama.",
    home: "Kembali ke Home",
    blog: "Baca Blog",
  },
  en: {
    title: "Page not found",
    text: "The page you are looking for does not exist, has moved, or has not been translated yet. Check the URL, or go back to the home page.",
    home: "Back to Home",
    blog: "Read the Blog",
  },
};

export function NotFoundPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-16 pb-16">
      <div className="max-w-lg mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* 404 */}
          <div>
            <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-4">
              Error 404
            </p>
            <h1 className="text-8xl font-semibold text-[var(--text)] tracking-tight mb-0">
              404
            </h1>
          </div>

          {/* Message */}
          <div>
            <h2 className="text-2xl font-semibold text-[var(--text)] mb-3">
              {text.title}
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed">
              {text.text}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={localePath(locale, "/")} className="btn-primary">
              <Home size={15} />
              {text.home}
            </Link>
            <Link href={localePath(locale, "/blog")} className="btn-secondary">
              {text.blog}
              <ArrowRight size={15} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
