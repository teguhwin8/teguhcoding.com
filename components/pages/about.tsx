import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HistoryItem } from "@/components/history-item";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import { getExperiences } from "@/lib/experience";
import { LANGUAGE_TAG, localePath, type Locale, type Localized } from "@/lib/i18n";
import { CONTACT, ORGANIZATION, PERSON, absoluteUrl, pageMetadata } from "@/lib/seo";

const PATH = "/about";

const TEXT = {
  id: {
    title: "Tentang Teguh Widodo — Senior Software Engineer",
    description:
      "Teguh Widodo adalah Senior Software Engineer dan fullstack developer dari Yogyakarta yang berpengalaman sejak 2018, pendiri PT Kreasi Web Nusantara.",
    about: "Tentang",
    photoAlt: "Foto Teguh Widodo",
    work: "Yang saya kerjakan",
    experience: "Pengalaman kerja",
    experienceLink: "Detail pengalaman",
    educationLink: "Pendidikan dan sertifikasi",
    skills: "Keahlian",
    profiles: "Profil dan kontak",
    security: "Server & keamanan website",
  },
  en: {
    title: "About Teguh Widodo — Senior Software Engineer",
    description:
      "Teguh Widodo is a Senior Software Engineer and fullstack developer from Yogyakarta, Indonesia, building for the web since 2018 and founder of PT Kreasi Web Nusantara.",
    about: "About",
    photoAlt: "Photo of Teguh Widodo",
    work: "What I do",
    experience: "Work experience",
    experienceLink: "Experience in detail",
    educationLink: "Education and certifications",
    skills: "Skills",
    profiles: "Profiles and contact",
    security: "Servers & website security",
  },
} satisfies Localized<Record<string, string>>;

export function aboutMetadata(locale: Locale): Metadata {
  const { title, description } = TEXT[locale];
  return {
    ...pageMetadata({ locale, title, description, path: PATH }),
    title: { absolute: title },
  };
}

const getSkills = (locale: Locale) => [
  "Next.js",
  "React",
  "TypeScript",
  "Laravel",
  "NestJS",
  "Vue.js",
  TEXT[locale].security,
];

const PROFILE_LABELS: Record<string, string> = {
  "linkedin.com": "LinkedIn",
  "github.com": "GitHub",
  "twitter.com": "X / Twitter",
  "tiktok.com": "TikTok",
};

const profiles = PERSON.sameAs.map((url) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  return { url, label: PROFILE_LABELS[host] ?? host };
});

const jsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${absoluteUrl(localePath(locale, PATH))}#profilepage`,
      url: absoluteUrl(localePath(locale, PATH)),
      inLanguage: LANGUAGE_TAG[locale],
      mainEntity: {
        ...PERSON,
        description: TEXT[locale].description,
        email: CONTACT.email,
        knowsAbout: getSkills(locale),
        worksFor: { "@id": ORGANIZATION["@id"], "@type": ORGANIZATION["@type"], name: ORGANIZATION.name },
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(localePath(locale, "/")) },
        { "@type": "ListItem", position: 2, name: TEXT[locale].about, item: absoluteUrl(localePath(locale, PATH)) },
      ],
    },
  ],
});

/** Paragraphs with links in them, so they are written out per language. */
function Intro({ locale }: { locale: Locale }) {
  const company = (
    <Link href={localePath(locale, "/jasa-pembuatan-website")} className="link-inline">
      PT Kreasi Web Nusantara
    </Link>
  );
  if (locale === "en") {
    return (
      <>
        I am Teguh Widodo, a Senior Software Engineer and fullstack developer from Yogyakarta,
        Indonesia. I have been building websites and web apps since 2018, mostly with Next.js,
        React, Laravel, NestJS, and Vue.js, and I also look after servers and website security. I
        founded {company} to build websites and apps for businesses, schools, and institutions.
      </>
    );
  }
  return (
    <>
      Saya Teguh Widodo, Senior Software Engineer dan fullstack developer dari Yogyakarta. Saya
      membangun website dan aplikasi web sejak 2018, terutama dengan Next.js, React, Laravel,
      NestJS, dan Vue.js, dan juga menangani server serta keamanan website. Saya mendirikan{" "}
      {company} untuk melayani pembuatan website dan aplikasi untuk bisnis, sekolah, dan instansi.
    </>
  );
}

function Work({ locale }: { locale: Locale }) {
  const blog = (
    <Link href={localePath(locale, "/blog")} className="link-inline">
      blog
    </Link>
  );
  if (locale === "en") {
    return (
      <>
        <p>
          At PT Majoo Teknologi Indonesia, I helped rebuild a four-year-old SaaS platform from PHP
          CodeIgniter to Next.js in six months. At PT Hijau Digital International, I build web apps
          with Laravel, Next.js, Vue.js, and NestJS, including cleaning up HTML/CSS to meet SEO and
          accessibility standards.
        </p>
        <p>
          Besides building apps, I also handle website security. I recently cleaned, moved, and
          secured six websites, including school websites, from hosting that had been injected with
          online gambling content.
        </p>
        <p>On my {blog}, I curate and rewrite technology news and tutorials for developers.</p>
      </>
    );
  }
  return (
    <>
      <p>
        Di PT Majoo Teknologi Indonesia, saya ikut membangun ulang platform SaaS berumur empat tahun
        dari PHP CodeIgniter ke Next.js dalam enam bulan. Di PT Hijau Digital International, saya
        mengembangkan aplikasi web dengan Laravel, Next.js, Vue.js, dan NestJS, termasuk merapikan
        HTML/CSS agar sesuai standar SEO dan aksesibilitas.
      </p>
      <p>
        Selain membangun aplikasi, saya juga menangani keamanan website. Baru-baru ini saya
        membersihkan, memindahkan, dan mengamankan enam website, termasuk website sekolah, dari
        hosting yang disusupi judi online.
      </p>
      <p>
        Di {blog}, saya mengkurasi dan menulis ulang berita serta tutorial teknologi dalam Bahasa
        Indonesia untuk developer lokal.
      </p>
    </>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <div className="page page-top">
      <JsonLd data={jsonLd(locale)} />
      <div className="flex flex-col items-start gap-x-8 sm:flex-row">
        <Image
          src="/teguh.jpg"
          alt={text.photoAlt}
          width={160}
          height={160}
          className="mb-6 h-28 w-28 shrink-0 rounded-lg object-cover sm:h-40 sm:w-40"
          priority
        />
        <PageHeader title="Teguh Widodo">
          <p>
            <Intro locale={locale} />
          </p>
        </PageHeader>
      </div>

      <div className="space-y-14 md:space-y-20">
        <section>
          <SectionHeading title={text.work} />
          <div className="max-w-text space-y-4 text-ink-muted">
            <Work locale={locale} />
          </div>
        </section>

        <section>
          <SectionHeading title={text.experience} />
          <div className="border-b border-line">
            {getExperiences(locale).map((e) => (
              <HistoryItem key={e.id} period={e.period} title={e.title} place={e.company} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Link href={localePath(locale, "/experience")} className="link-action">
              {text.experienceLink} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={localePath(locale, "/education")} className="link-action">
              {text.educationLink} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section>
          <SectionHeading title={text.skills} />
          <div className="flex flex-wrap gap-2">
            {getSkills(locale).map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={text.profiles} />
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {profiles.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer me" className="link-inline">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT.email}`} className="link-inline">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
