import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Services } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";

// Semua klaim di sini harus punya padanan di "Layanan & Harga" (dashboard) atau lib/chatbot/knowledge.ts.
const TEXT = {
  id: {
    label: "Kenapa saya",
    heading: "Website yang tetap terurus setelah jadi",
    from: "mulai",
    pricing: "Rincian harga",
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
    label: "Why me",
    heading: "Websites that stay looked after once they are live",
    from: "from",
    pricing: "Full pricing",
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

// "Rp3,5 – 7 juta" -> "Rp3,5 juta"
function startingPrice(range: string): string {
  const [low, high] = range.split(" – ");
  if (!high) return range;
  const unit = high.split(" ").slice(1).join(" ");
  return unit ? `${low} ${unit}` : low;
}

// `prefix` is matched against the Indonesian name of the service.
const anchors = [
  { label: { id: "Landing page", en: "Landing page" }, prefix: "Landing page" },
  { label: { id: "Company profile", en: "Company profile" }, prefix: "Company profile" },
  { label: { id: "Website sekolah", en: "School website" }, prefix: "Website sekolah" },
  { label: { id: "Toko online", en: "Online store" }, prefix: "Toko online" },
];

export function WhyMe({ locale, services }: { locale: Locale; services: Services["groups"] }) {
  const text = TEXT[locale];
  const items = services.flatMap((group) => group.items);
  const priceAnchors = anchors.flatMap(({ label, prefix }) => {
    const item = items.find((i) => i.key.startsWith(prefix));
    return item ? [{ label: label[locale], price: startingPrice(item.price) }] : [];
  });

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-2">
            {text.label}
          </p>
          <h2 className="text-3xl font-semibold text-[var(--text)] tracking-tight">
            {text.heading}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {text.reasons.map((reason) => (
            <div key={reason.title} className="clean-card p-6">
              <h3 className="text-base font-semibold text-[var(--text)] mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {reason.text}
              </p>
            </div>
          ))}
        </div>

        <div className="clean-card p-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-4">
            {priceAnchors.map((anchor) => (
              <div key={anchor.label}>
                <dt className="text-xs text-[var(--text-muted)]">{anchor.label}</dt>
                <dd className="text-sm font-semibold text-[var(--text)]">
                  {text.from} {anchor.price}
                </dd>
              </div>
            ))}
          </dl>
          <Link href={localePath(locale, "/jasa-pembuatan-website")} className="btn-secondary shrink-0 self-start md:self-auto">
            {text.pricing}
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
