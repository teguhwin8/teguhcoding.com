import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { FaqSection } from "@/components/faq-section";
import { services, terms } from "@/lib/chatbot/knowledge";
import { projects } from "@/lib/projects";
import { WHATSAPP_CONSULT_URL } from "@/lib/chatbot/constants";
import { ORGANIZATION, SITE_URL, pageMetadata } from "@/lib/seo";

const PATH = "/jasa-pembuatan-website";
const DESCRIPTION =
  "Daftar harga jasa pembuatan website dari Yogyakarta: landing page mulai Rp1,5 juta, company profile, website sekolah, toko online, dan keamanan website. Konsultasi gratis.";

const TITLE = "Harga Jasa Pembuatan Website & Aplikasi di Yogyakarta | Teguh Widodo";

export const metadata: Metadata = {
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
  title: { absolute: TITLE },
};

const steps = [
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
];

const faq = [
  {
    question: "Berapa biaya pembuatan website?",
    answer:
      "Kisarannya: landing page Rp1,5–3 juta, company profile Rp3,5–7 juta, website sekolah Rp4–8 juta, dan toko online Rp7–15 juta. Angka pastinya tergantung jumlah halaman dan fitur, dan baru ditentukan setelah kebutuhan jelas. Konsultasi awalnya gratis.",
  },
  {
    question: "Apa saja yang sudah termasuk dalam paket pembuatan website?",
    answer:
      "Tampilan responsif untuk HP dan desktop, SSL, SEO dasar, panduan singkat cara mengelola isi, dan garansi perbaikan bug 30 hari setelah serah terima.",
  },
  {
    question: "Siapa PT Kreasi Web Nusantara?",
    answer:
      "Badan usaha yang saya (Teguh Widodo) pimpin untuk menagih proyek secara resmi. Jadi ada invoice dan kuitansi atas nama perusahaan, tapi yang Anda ajak bicara dan yang mengerjakan tetap saya sendiri.",
  },
  {
    question: "Apakah harga sudah termasuk hosting dan domain?",
    answer:
      "Belum. Biaya hosting dan domain dihitung terpisah sesuai kebutuhan website Anda.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "DP 50% di awal dan pelunasan saat serah terima. Untuk proyek besar, pembayaran bisa dicicil per tahap.",
  },
  {
    question: "Apakah melayani sekolah, instansi, atau yayasan?",
    answer:
      "Ya. Tersedia website sekolah/madrasah lengkap dengan modul PPDB online, serta invoice dan kuitansi resmi untuk sekolah, instansi, dan yayasan. Ada potongan harga jika beberapa website dikerjakan sekaligus.",
  },
  {
    question: "Website saya disusupi judi online, apakah bisa dibersihkan?",
    answer:
      "Bisa. Audit awal untuk mengecek apakah website disusupi judi online gratis, lengkap dengan bukti dan cara memperbaikinya. Setelah itu tersedia layanan pembersihan, proteksi bulanan, atau pemindahan ke hosting yang lebih aman.",
  },
  {
    question: "Teknologi apa yang digunakan?",
    answer:
      "Next.js, React, Laravel, NestJS, dan Vue.js, disesuaikan dengan kebutuhan proyek. Server dan keamanan website juga ditangani langsung.",
  },
  {
    question: "Berapa lama respons setelah menghubungi?",
    answer:
      "Biasanya dibalas di hari yang sama, paling lambat 1x24 jam di hari kerja.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...ORGANIZATION,
      description: DESCRIPTION,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan PT Kreasi Web Nusantara",
        itemListElement: services.map((group) => ({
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
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Jasa Pembuatan Website", item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

// "Konsultasi awal gratis" and the price disclaimer are covered elsewhere on the page.
const included = terms.filter((t) => t.startsWith("Sudah termasuk") || t.startsWith("Belum termasuk"));

export default function JasaPembuatanWebsite() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <JsonLd data={jsonLd} />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-2">
            Teguh Widodo · PT Kreasi Web Nusantara
          </p>
          <h1 className="text-4xl font-semibold text-[var(--text)] tracking-tight mb-4">
            Jasa Pembuatan Website & Aplikasi Web
          </h1>
          <p className="text-[var(--text-muted)] leading-relaxed mb-4">
            Saya{" "}
            <Link href="/about" className="underline underline-offset-2">
              Teguh Widodo
            </Link>
            , developer di Yogyakarta yang membuat website sejak 2018. Landing page, company
            profile, website sekolah, toko online, sampai aplikasi custom, termasuk keamanan
            dan perawatannya setelah jadi.
          </p>
          <p className="text-[var(--text-muted)] leading-relaxed mb-8">
            Tagihan dan kuitansi resmi diterbitkan atas nama PT Kreasi Web Nusantara, perusahaan
            yang saya pimpin. Yang Anda ajak bicara dan yang mengerjakan tetap saya sendiri.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_CONSULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={15} />
              Konsultasi gratis via WhatsApp
            </a>
            <Link href="/projects" className="btn-secondary">
              Lihat portfolio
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
            Layanan & kisaran harga
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((group) => (
              <div key={group.category} className="clean-card p-6">
                <h3 className="text-base font-semibold text-[var(--text)] mb-3">
                  {group.category}
                </h3>
                <ul className="divide-y divide-[var(--border)] text-sm leading-relaxed">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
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
            <li>
              Angka di atas kisaran. Harga final ditulis di penawaran setelah kebutuhan Anda
              jelas.
            </li>
            {included.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section className="mb-16" aria-labelledby="proses-heading">
          <h2
            id="proses-heading"
            className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6"
          >
            Proses Kerja
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, i) => (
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
            Contoh Proyek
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
          <FaqSection items={faq} />
        </div>

        {/* CTA */}
        <section className="clean-card p-8 text-center">
          <h2 className="text-xl font-semibold text-[var(--text)] mb-2">
            Siap membuat website?
          </h2>
          <p className="text-sm text-[var(--text-muted)] mb-6">
            Konsultasi awal gratis. Biasanya dibalas di hari yang sama.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={WHATSAPP_CONSULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={15} />
              WhatsApp Teguh
            </a>
            <Link href="/contact" className="btn-secondary">
              Halaman kontak
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
