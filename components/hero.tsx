import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappConsultUrl } from "@/lib/chatbot/constants";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: {
    status: "Menerima proyek baru, dibalas di hari kerja",
    headline: "Website untuk usaha Anda, dikerjakan langsung oleh developernya.",
    intro:
      "Company profile, toko online, dan website sekolah yang cepat dibuka di HP, isinya bisa Anda ubah sendiri, dan siap ditemukan di Google. Anda ngobrol langsung dengan saya, bukan lewat perantara.",
    consult: "Konsultasi gratis via WhatsApp",
    services: "Lihat layanan",
    photoAlt: "Ilustrasi kartun Teguh Widodo, web developer di Yogyakarta",
    cv: "Unduh CV",
  },
  en: {
    status: "Open for new projects, replies on business days",
    headline: "Websites for your business, built directly by the developer.",
    intro:
      "Company profiles, online stores, and school websites that load fast on phones, that you can edit yourself, and that are ready to be found on Google. You talk directly to me, not to a middleman.",
    consult: "Free consultation on WhatsApp",
    services: "See services",
    photoAlt: "Cartoon illustration of Teguh Widodo, web developer in Yogyakarta",
    cv: "Download CV",
  },
};

export function Hero({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <section className="page grid items-center gap-12 pt-[calc(var(--nav-height)+2rem)] md:grid-cols-[1fr_260px] md:pt-[calc(var(--nav-height)+6rem)] lg:grid-cols-[1fr_300px]">
      <div>
        <p className="status">{text.status}</p>
        <h1 className="t-display mt-6">{text.headline}</h1>
        <p className="t-lead mt-6 max-w-[600px] text-ink-muted">{text.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
          <a
            href={whatsappConsultUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {text.consult}
          </a>
          <Link
            href={localePath(locale, "/jasa-pembuatan-website")}
            className="btn-secondary w-full sm:w-auto"
          >
            {text.services}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <figure className="flex items-center gap-4 md:block">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg md:aspect-[5/6] md:h-auto md:w-full">
          <Image
            src="/teguh-kartun.webp"
            alt={text.photoAlt}
            fill
            sizes="(min-width: 768px) 300px, 96px"
            className="object-cover"
            priority
          />
        </div>
        <figcaption className="md:mt-4">
          <p className="t-label">Teguh Widodo</p>
          <p className="t-small text-ink-muted">Yogyakarta, Indonesia</p>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="link-inline t-small mt-1 inline-block"
          >
            {text.cv}
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
