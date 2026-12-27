import type { Locale } from "@/lib/i18n";

const SERVICES = {
  id: [
    "Landing page",
    "Company profile",
    "Website sekolah & PPDB",
    "Toko online",
    "Aplikasi web custom",
    "Pembersihan website dari judol",
    "Perawatan bulanan",
  ],
  en: [
    "Landing pages",
    "Company profiles",
    "School websites & online admissions",
    "Online stores",
    "Custom web apps",
    "Hacked website cleanup",
    "Monthly maintenance",
  ],
};

export function MarqueeBar({ locale }: { locale: Locale }) {
  const items = [...SERVICES[locale], "Next.js", "Laravel", "React"];

  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-3.5">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-5 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)] shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
