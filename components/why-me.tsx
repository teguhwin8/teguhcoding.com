import { SectionHeading } from "@/components/section-heading";
import type { Locale } from "@/lib/i18n";

// Semua klaim di sini harus punya padanan di "Layanan & Harga" (dashboard) atau lib/chatbot/knowledge.ts.
const TEXT = {
  id: {
    heading: "Website yang tetap terurus setelah jadi",
    reasons: [
      {
        title: "Isinya bisa Anda ubah sendiri",
        text: "Ganti foto, harga, atau berita tanpa perlu menghubungi programmer. Panduan singkatnya saya serahkan bersama websitenya.",
      },
      {
        title: "Aman dari judol dan peretas",
        text: "Server dan keamanan juga saya tangani. Baru-baru ini saya membersihkan dan memindahkan 6 website, termasuk website sekolah, yang disusupi judi online.",
      },
      {
        title: "Garansi perbaikan 30 hari",
        text: "Kalau ada bug setelah serah terima, saya perbaiki tanpa biaya tambahan selama 30 hari.",
      },
      {
        title: "Pembayaran jelas",
        text: "DP 50% di awal, pelunasan saat serah terima. Untuk sekolah, instansi, dan yayasan tersedia invoice dan kuitansi resmi.",
      },
    ],
  },
  en: {
    heading: "Websites that stay looked after once they are live",
    reasons: [
      {
        title: "You can edit it yourself",
        text: "Change photos, prices, or news without calling a programmer. I hand over a short guide together with the website.",
      },
      {
        title: "Protected from hackers and spam",
        text: "I handle servers and security too. I recently cleaned and moved 6 websites, including school websites, that had been injected with online gambling content.",
      },
      {
        title: "30-day fix warranty",
        text: "If a bug shows up after handover, I fix it at no extra cost for 30 days.",
      },
      {
        title: "Clear payment terms",
        text: "50% down payment, the balance at handover. Official invoices and receipts are available for schools, institutions, and foundations.",
      },
    ],
  },
};

export function WhyMe({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <section className="section bg-surface">
      <div className="page">
        <SectionHeading title={text.heading} />
        <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {text.reasons.map((reason) => (
            <div key={reason.title} className="max-w-text">
              <h3 className="t-h3">{reason.title}</h3>
              <p className="mt-2 text-ink-muted">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
