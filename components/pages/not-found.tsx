import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    title: "Halaman tidak ditemukan",
    text: "Halaman yang Anda cari tidak ada atau sudah dipindahkan. Periksa lagi alamatnya, atau kembali ke beranda.",
    home: "Ke beranda",
    blog: "Baca blog",
  },
  en: {
    title: "Page not found",
    text: "The page you are looking for does not exist, has moved, or has not been translated yet. Check the URL, or go back to the home page.",
    home: "Back to home",
    blog: "Read the blog",
  },
};

export function NotFoundPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <div className="page page-top min-h-[70vh]">
      <p className="t-label mb-4 text-ink-subtle">404</p>
      <PageHeader title={text.title}>
        <p>{text.text}</p>
        <div className="flex flex-wrap gap-3 pt-2 sm:gap-4">
          <Link href={localePath(locale, "/")} className="btn-primary">
            {text.home}
          </Link>
          <Link href={localePath(locale, "/blog")} className="btn-secondary">
            {text.blog}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
