import { PriceList } from "@/components/price-list";
import { SectionHeading } from "@/components/section-heading";
import type { Services } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: { heading: "Layanan dan kisaran harga", all: "Rincian harga" },
  en: { heading: "Services and price ranges", all: "Full pricing" },
};

// Awal nama layanan versi Indonesia, sesuai isi "Layanan & Harga" di dashboard.
const FEATURED = ["Landing page", "Company profile", "Website sekolah", "Toko online"];

export function HomePrices({ locale, services }: { locale: Locale; services: Services["groups"] }) {
  const text = TEXT[locale];
  const items = services.flatMap((group) => group.items);
  const featured = FEATURED.flatMap((name) => items.find((item) => item.key.startsWith(name)) ?? []);
  if (featured.length === 0) return null;

  return (
    <section className="section bg-surface">
      <div className="page">
        <SectionHeading
          title={text.heading}
          link={{ href: localePath(locale, "/jasa-pembuatan-website"), label: text.all }}
        />
        <PriceList items={featured} />
      </div>
    </section>
  );
}
