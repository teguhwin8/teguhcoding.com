import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { FaqSection } from "@/components/faq-section";
import { getProjects, getServices, type Services } from "@/lib/cms";
import { whatsappConsultUrl } from "@/lib/chatbot/constants";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { ORGANIZATION, absoluteUrl, pageMetadata } from "@/lib/seo";

const PATH = "/jasa-pembuatan-website";

const TEXT = {
  id: {
    title: "Harga Jasa Pembuatan Website & Aplikasi di Yogyakarta | Teguh Widodo",
    heading: "Jasa Pembuatan Website & Aplikasi Web",
    breadcrumb: "Jasa Pembuatan Website",
    catalog: "Layanan PT Kreasi Web Nusantara",
    consult: "Konsultasi gratis via WhatsApp",
    portfolio: "Lihat portfolio",
    services: "Layanan & kisaran harga",
    disclaimer:
      "Angka di atas kisaran. Harga final ditulis di penawaran setelah kebutuhan Anda jelas.",
    process: "Proses Kerja",
    examples: "Contoh Proyek",
    faq: "Pertanyaan yang Sering Diajukan",
    ctaTitle: "Siap membuat website?",
    ctaText: "Konsultasi awal gratis. Biasanya dibalas di hari yang sama.",
    whatsapp: "WhatsApp Teguh",
    contact: "Halaman kontak",
    steps: [
      {
        title: "Konsultasi gratis",
        text: "Ceritakan kebutuhan, tujuan, dan target pengguna website atau aplikasi Anda lewat WhatsApp atau halaman kontak.",
      },
      {
        title: "Penawaran",
        text: "Setelah kebutuhan jelas, Teguh menyusun ruang lingkup pekerjaan dan harga final.",
      },
      {
        title: "Pengerjaan",
        text: "Dimulai setelah DP 50%. Proyek besar bisa dibayar bertahap per fase.",
      },
      {
        title: "Serah terima",
        text: "Pelunasan saat serah terima, disertai panduan singkat mengelola isi dan garansi perbaikan bug 30 hari.",
      },
    ],
  },
  en: {
    title: "Website & Web App Development Pricing in Yogyakarta | Teguh Widodo",
    heading: "Website & Web App Development",
    breadcrumb: "Web Development Services",
    catalog: "PT Kreasi Web Nusantara services",
    consult: "Free consultation on WhatsApp",
    portfolio: "See the portfolio",
    services: "Services & price ranges",
    disclaimer:
      "The figures above are ranges in Indonesian rupiah. The final price goes in the quote once your needs are clear.",
    process: "How It Works",
    examples: "Example Projects",
    faq: "Frequently Asked Questions",
    ctaTitle: "Ready to build your website?",
    ctaText: "The first consultation is free. I usually reply the same day.",
    whatsapp: "WhatsApp Teguh",
    contact: "Contact page",
    steps: [
      {
        title: "Free consultation",
        text: "Tell me what you need, what it is for, and who will use it, through WhatsApp or the contact page.",
      },
      {
        title: "Quote",
        text: "Once your needs are clear, I put together the scope of work and the final price.",
      },
      {
        title: "Development",
        text: "Starts after a 50% down payment. Large projects can be paid in phases.",
      },
      {
        title: "Handover",
        text: "The balance is due at handover, which includes a short guide to managing your content and a 30-day bug fix warranty.",
      },
    ],
  },
} satisfies Localized<Record<string, unknown>>;

export async function servicesMetadata(locale: Locale): Promise<Metadata> {
  const { metaDescription } = await getServices(locale);
  const { title } = TEXT[locale];
  return {
    ...pageMetadata({ locale, title, description: metaDescription, path: PATH }),
    title: { absolute: title },
  };
}

function Intro({ locale }: { locale: Locale }) {
  const about = (
    <Link href={localePath(locale, "/about")} className="underline underline-offset-2">
      Teguh Widodo
    </Link>
  );
  if (locale === "en") {
    return (
      <>
        <p className="text-[var(--text-muted)] leading-relaxed mb-4">
          I am {about}, a developer in Yogyakarta, Indonesia, building websites since 2018. Landing
          pages, company profiles, school websites, online stores, and custom apps, including
          security and maintenance once they are live.
        </p>
        <p className="text-[var(--text-muted)] leading-relaxed mb-8">
          Official invoices and receipts are issued by PT Kreasi Web Nusantara, the company I run.
          The person you talk to and the person doing the work is still me.
        </p>
      </>
    );
  }
  return (
    <>
      <p className="text-[var(--text-muted)] leading-relaxed mb-4">
        Saya {about}, developer di Yogyakarta yang membuat website sejak 2018. Landing page, company
        profile, website sekolah, toko online, sampai aplikasi custom, termasuk keamanan dan
        perawatannya setelah jadi.
      </p>
      <p className="text-[var(--text-muted)] leading-relaxed mb-8">
        Tagihan dan kuitansi resmi diterbitkan atas nama PT Kreasi Web Nusantara, perusahaan yang
        saya pimpin. Yang Anda ajak bicara dan yang mengerjakan tetap saya sendiri.
      </p>
    </>
  );
}

function buildJsonLd(locale: Locale, { groups, faq, metaDescription }: Services) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...ORGANIZATION,
        description: metaDescription,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: TEXT[locale].catalog,
          itemListElement: groups.map((group) => ({
            "@type": "OfferCatalog",
            name: group.category,
            itemListElement: group.items.map((item) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: item.name },
            })),
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(localePath(locale, "/")) },
          { "@type": "ListItem", position: 2, name: TEXT[locale].breadcrumb, item: absoluteUrl(localePath(locale, PATH)) },
        ],
      },
    ],
  };
}

export async function ServicesPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const [services, projects] = await Promise.all([getServices(locale), getProjects(locale)]);
  // "Konsultasi awal gratis" and the price disclaimer are covered elsewhere on the page.
  const included = services.terms.filter(
    ({ key }) => key.startsWith("Sudah termasuk") || key.startsWith("Belum termasuk"),
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <JsonLd data={buildJsonLd(locale, services)} />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-2">
            Teguh Widodo · PT Kreasi Web Nusantara
          </p>
          <h1 className="text-4xl font-semibold text-[var(--text)] tracking-tight mb-4">
            {text.heading}
          </h1>
          <Intro locale={locale} />
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappConsultUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={15} />
              {text.consult}
            </a>
            <Link href={localePath(locale, "/projects")} className="btn-secondary">
              {text.portfolio}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Services */}
        <section className="mb-16" aria-labelledby="layanan-heading">
          <h2
            id="layanan-heading"
            className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6"
          >
            {text.services}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.groups.map((group) => (
              <div key={group.category} className="clean-card p-6">
                <h3 className="text-base font-semibold text-[var(--text)] mb-3">
                  {group.category}
                </h3>
                <ul className="divide-y divide-[var(--border)] text-sm leading-relaxed">
                  {group.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-[var(--text-muted)]">{item.name}</span>
                      <span className="font-medium text-[var(--text)]">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-1 text-sm text-[var(--text-muted)]">
            <li>{text.disclaimer}</li>
            {included.map((t) => (
              <li key={t.key}>{t.text}</li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section className="mb-16" aria-labelledby="proses-heading">
          <h2
            id="proses-heading"
            className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6"
          >
            {text.process}
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {text.steps.map((step, i) => (
              <li key={step.title} className="clean-card p-5">
                <span className="text-xs text-[var(--text-subtle)]">0{i + 1}</span>
                <h3 className="text-sm font-semibold text-[var(--text)] mt-1 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Portfolio */}
        <section className="mb-16" aria-labelledby="portfolio-heading">
          <h2
            id="portfolio-heading"
            className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6"
          >
            {text.examples}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((project) => (
              <Link key={project.slug} href={project.link} className="clean-card p-5 block">
                <h3 className="text-sm font-semibold text-[var(--text)] mb-1.5">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <div className="mb-16">
          <FaqSection items={services.faq} title={text.faq} />
        </div>

        {/* CTA */}
        <section className="clean-card p-8 text-center">
          <h2 className="text-xl font-semibold text-[var(--text)] mb-2">
            {text.ctaTitle}
          </h2>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            {text.ctaText}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={whatsappConsultUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={15} />
              {text.whatsapp}
            </a>
            <Link href={localePath(locale, "/contact")} className="btn-secondary">
              {text.contact}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
