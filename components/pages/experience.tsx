import { Metadata } from "next";
import { HistoryItem } from "@/components/history-item";
import { PageHeader } from "@/components/page-header";
import { getExperiences } from "@/lib/experience";
import type { Locale, Localized } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const TEXT: Localized<{ heading: string; description: string; ogDescription: string; intro: string }> = {
  id: {
    heading: "Pengalaman kerja",
    description:
      "Pengalaman kerja Teguh Widodo sebagai Software Engineer: PHP Developer, Fullstack Developer, Frontend Engineer dengan keahlian di Next.js, React, NestJS.",
    ogDescription:
      "Pengalaman kerja Teguh Widodo sebagai Software Engineer di berbagai perusahaan teknologi.",
    intro: "Perjalanan karir saya sebagai Software Engineer selama 6+ tahun.",
  },
  en: {
    heading: "Work experience",
    description:
      "Teguh Widodo's work experience as a Software Engineer: PHP Developer, Fullstack Developer, and Frontend Engineer working with Next.js, React, and NestJS.",
    ogDescription: "Teguh Widodo's work experience as a Software Engineer at technology companies.",
    intro: "My career as a Software Engineer over the past 6+ years.",
  },
};

export function experienceMetadata(locale: Locale): Metadata {
  return pageMetadata({
    locale,
    title: "Work Experience — Software Engineer Career",
    description: TEXT[locale].description,
    path: "/experience",
    ogTitle: "Work Experience — Teguh Widodo",
    ogDescription: TEXT[locale].ogDescription,
  });
}

export function ExperiencePage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <div className="page page-top">
      <PageHeader title={text.heading}>
        <p>{text.intro}</p>
      </PageHeader>
      <div className="border-b border-line">
        {getExperiences(locale).map((exp) => (
          <HistoryItem
            key={exp.id}
            heading="h2"
            period={exp.period}
            title={exp.title}
            place={exp.company}
            description={exp.description}
            tags={exp.technologies}
          />
        ))}
      </div>
    </div>
  );
}
