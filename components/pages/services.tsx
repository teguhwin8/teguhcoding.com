import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PriceList } from "@/components/price-list";
import { SectionHeading } from "@/components/section-heading";
import { getProjects, getServices, type Services } from "@/lib/cms";
import { whatsappConsultUrl } from "@/lib/chatbot/constants";
import { localePath, type Locale, type Localized } from "@/lib/i18n";
import { ORGANIZATION, absoluteUrl, pageMetadata } from "@/lib/seo";

const PATH = "/jasa-pembuatan-website";

const TEXT = {
  id: {
    title: "Harga Jasa Pembuatan Website & Aplikasi di Yogyakarta | Teguh Widodo",
    heading: "Jasa pembuatan website dan aplikasi web",
    breadcrumb: "Jasa Pembuatan Website",
    catalog: "Layanan PT Kreasi Web Nusantara",
    consult: "Konsultasi gratis via WhatsApp",
    portfolio: "Lihat proyek",
    services: "Layanan dan kisaran harga",
    disclaimer:
      "Angka di atas kisaran. Harga final ditulis di penawaran setelah kebutuhan Anda jelas.",
    process: "Proses kerja",
    examples: "Contoh hasil kerja",
    allProjects: "Semua proyek",
    faq: "Pertanyaan yang sering diajukan",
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
    heading: "Website and web app development",
    breadcrumb: "Web Development Services",
    catalog: "PT Kreasi Web Nusantara services",
    consult: "Free consultation on WhatsApp",
    portfolio: "See the projects",
    services: "Services and price ranges",
    disclaimer:
      "The figures above are ranges in Indonesian rupiah. The final price goes in the quote once your needs are clear.",
    process: "How it works",
    examples: "Selected work",
    allProjects: "All projects",
    faq: "Frequently asked questions",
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
    <Link href={localePath(locale, "/about")} className="link-inline">
      Teguh Widodo
    </Link>
  );
  if (locale === "en") {
    return (
      <>
        <p>
          I am {about}, a developer in Yogyakarta, Indonesia, building websites since 2018. Landing
          pages, company profiles, school websites, online stores, and custom apps, including
          security and maintenance once they are live.
        </p>
        <p>
          Official invoices and receipts are issued by PT Kreasi Web Nusantara, the company I run.
          The person you talk to and the person doing the work is still me.
        </p>
      </>
    );
  }
  return (
    <>
      <p>
        Saya {about}, developer di Yogyakarta yang membuat website sejak 2018. Landing page, company
        profile, website sekolah, toko online, sampai aplikasi custom, termasuk keamanan dan
        perawatannya setelah jadi.
      </p>
      <p>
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
    <div className="page page-top">
      <JsonLd data={buildJsonLd(locale, services)} />
      <PageHeader title={text.heading}>
        <Intro locale={locale} />
        <div className="flex flex-wrap gap-3 pt-2 sm:gap-4">
          <a
            href={whatsappConsultUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {text.consult}
          </a>
          <Link href={localePath(locale, "/projects")} className="btn-secondary w-full sm:w-auto">
            {text.portfolio}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </PageHeader>

      <div className="space-y-14 md:space-y-24">
        <section aria-labelledby="layanan-heading">
          <SectionHeading id="layanan-heading" title={text.services} />
          <div className="space-y-10 md:space-y-12">
            {services.groups.map((group) => (
              <div key={group.category} className="grid gap-x-8 gap-y-4 lg:grid-cols-[220px_1fr]">
                <h3 className="t-h3 text-ink-muted lg:pt-4">{group.category}</h3>
                <PriceList items={group.items} />
              </div>
            ))}
          </div>
          <ul className="t-small mt-8 max-w-text space-y-2 text-ink-muted">
            <li>{text.disclaimer}</li>
            {included.map((t) => (
              <li key={t.key}>{t.text}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="proses-heading">
          <SectionHeading id="proses-heading" title={text.process} />
          <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {text.steps.map((step, i) => (
              <li key={step.title} className="border-t border-line pt-4">
                <h3 className="t-h3">
                  {i + 1}. {step.title}
                </h3>
                <p className="t-small mt-2 text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="portfolio-heading">
          <SectionHeading
            id="portfolio-heading"
            title={text.examples}
            link={{ href: localePath(locale, "/projects"), label: text.allProjects }}
          />
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {projects.map((project) => (
              <Link key={project.slug} href={project.link} className="card card-link block p-6">
                <h3 className="card-title t-h3 transition-colors">{project.title}</h3>
                <p className="t-small mt-2 text-ink-muted">{project.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <FaqSection items={services.faq} title={text.faq} />

        <CtaBand locale={locale} />
      </div>
    </div>
  );
}
