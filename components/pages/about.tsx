import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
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
    work: "Yang Saya Kerjakan",
    experience: "Pengalaman Kerja",
    experienceLink: "Detail pengalaman",
    educationLink: "Pendidikan & sertifikasi",
    skills: "Keahlian",
    profiles: "Profil & Kontak",
    security: "Server & keamanan website",
  },
  en: {
    title: "About Teguh Widodo — Senior Software Engineer",
    description:
      "Teguh Widodo is a Senior Software Engineer and fullstack developer from Yogyakarta, Indonesia, building for the web since 2018 and founder of PT Kreasi Web Nusantara.",
    about: "About",
    photoAlt: "Photo of Teguh Widodo",
    work: "What I Do",
    experience: "Work Experience",
    experienceLink: "Experience in detail",
    educationLink: "Education & certifications",
    skills: "Skills",
    profiles: "Profiles & Contact",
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
    <Link href={localePath(locale, "/jasa-pembuatan-website")} className="underline underline-offset-2">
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
    <Link href={localePath(locale, "/blog")} className="underline underline-offset-2">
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
    <div className="min-h-screen pt-24 pb-20 px-6">
      <JsonLd data={jsonLd(locale)} />
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-8 items-start mb-14">
          <Image
            src="/teguh.jpg"
            alt={text.photoAlt}
            width={160}
            height={160}
            className="rounded-2xl border border-[var(--border)] object-cover"
            priority
          />
          <div>
            <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-widest mb-2">
              {text.about}
            </p>
            <h1 className="text-4xl font-semibold text-[var(--text)] tracking-tight mb-4">
              Teguh Widodo
            </h1>
            <p className="text-[var(--text-muted)] leading-relaxed">
              <Intro locale={locale} />
            </p>
          </div>
        </div>

        <section className="mb-14">
          <h2 className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6">
            {text.work}
          </h2>
          <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
            <Work locale={locale} />
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6">
            {text.experience}
          </h2>
          <ul className="space-y-3">
            {getExperiences(locale).map((e) => (
              <li key={e.id} className="clean-card p-5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-sm font-semibold text-[var(--text)]">
                  {e.title} · {e.company}
                </span>
                <span className="text-xs text-[var(--text-subtle)]">{e.period}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link href={localePath(locale, "/experience")} className="btn-secondary text-xs py-2 px-4">
              {text.experienceLink} <ArrowRight size={13} />
            </Link>
            <Link href={localePath(locale, "/education")} className="btn-secondary text-xs py-2 px-4">
              {text.educationLink} <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6">
            {text.skills}
          </h2>
          <div className="flex flex-wrap gap-2">
            {getSkills(locale).map((s) => (
              <span key={s} className="tag-pill">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold text-[var(--text)] uppercase tracking-widest mb-6">
            {text.profiles}
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {profiles.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="underline underline-offset-2 text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-2 text-[var(--text-muted)] hover:text-[var(--text)]">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
