import { Metadata } from "next";
import { HistoryItem } from "@/components/history-item";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";
import type { Locale, Localized } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const TEXT: Localized<{
  heading: string;
  education: string;
  certifications: string;
  description: string;
  ogDescription: string;
  intro: string;
}> = {
  id: {
    heading: "Pendidikan dan sertifikasi",
    education: "Pendidikan",
    certifications: "Sertifikasi",
    description:
      "Latar belakang pendidikan dan sertifikasi profesional Teguh Widodo: RevoU Full Stack Engineering, Alibaba Cloud, IDCamp, Udemy, dan lainnya.",
    ogDescription:
      "Latar belakang pendidikan dan sertifikasi profesional Teguh Widodo di bidang Software Engineering.",
    intro:
      "Latar belakang pendidikan dan sertifikasi profesional yang mendukung karir saya sebagai software engineer.",
  },
  en: {
    heading: "Education and certifications",
    education: "Education",
    certifications: "Certifications",
    description:
      "Education and professional certifications of Teguh Widodo: RevoU Full Stack Engineering, Alibaba Cloud, IDCamp, Udemy, and more.",
    ogDescription:
      "Education and professional certifications of Teguh Widodo in software engineering.",
    intro: "The education and professional certifications behind my career as a software engineer.",
  },
};

export function educationMetadata(locale: Locale): Metadata {
  return pageMetadata({
    locale,
    title: "Education & Certifications",
    description: TEXT[locale].description,
    path: "/education",
    ogTitle: "Education & Certifications — Teguh Widodo",
    ogDescription: TEXT[locale].ogDescription,
  });
}

interface Education {
  title: string;
  institution: string;
  period: string;
  description: string;
  tags: string[];
}

const education: Localized<Education[]> = {
  id: [
    {
      title: "Bootcamp Full Stack Software Engineering",
      institution: "RevoU",
      period: "Maret 2025 – Agustus 2025",
      description:
        "Menyelesaikan program online intensif selama 25 minggu yang mencakup pengembangan frontend dan backend. Praktik langsung membangun aplikasi web full stack dengan Next.js, NestJS, dan integrasi database.",
      tags: ["Proyek akhir: Travl (platform pemesanan perjalanan)"],
    },
    {
      title: "D3 Manajemen Informatika",
      institution: "Politeknik Dharma Patria",
      period: "Juli 2011 – Desember 2014",
      description: "Tugas akhir: website toko online dengan PHP dan MySQL.",
      tags: ["IPK 3,50"],
    },
  ],
  en: [
    {
      title: "Full Stack Software Engineering bootcamp",
      institution: "RevoU",
      period: "March 2025 – August 2025",
      description:
        "Completed an intensive 25-week online program covering both frontend and backend development. Gained hands-on experience in building full-stack web applications using Next.js, NestJS, and database integration.",
      tags: ["Final project: Travl (travel booking platform)"],
    },
    {
      title: "Associate in Information Management",
      institution: "Politeknik Dharma Patria",
      period: "July 2011 – December 2014",
      description: "Final project: an online store website using PHP and MySQL.",
      tags: ["GPA 3.50"],
    },
  ],
};

const certifications = [
  {
    id: 7,
    title: "Full Stack Software Engineering",
    issuer: "RevoU",
    date: { id: "Agu 2025", en: "Aug 2025" },
  },
  {
    id: 1,
    title: "Alibaba Cloud Certification – Apsara",
    issuer: "Alibaba Cloud Academy",
    date: { id: "Sep 2024", en: "Sep 2024" },
  },
  {
    id: 2,
    title: "Building Performance Web Apps",
    issuer: "IDCamp x Dicoding",
    date: { id: "Jul 2024", en: "Jul 2024" },
  },
  {
    id: 3,
    title: "JavaScript & Node.js for Engineers",
    issuer: "Kemenperin",
    date: { id: "Jun 2023", en: "Jun 2023" },
  },
  {
    id: 4,
    title: "Next.js & React – The Complete Guide",
    issuer: "Udemy",
    date: { id: "Apr 2023", en: "Apr 2023" },
  },
  {
    id: 5,
    title: "PHP Laravel Web Development",
    issuer: "BuildWithAngga",
    date: { id: "Des 2022", en: "Dec 2022" },
  },
  {
    id: 6,
    title: "Advancing Career Program Batch 12",
    issuer: "Alterra Academy",
    date: { id: "Okt 2021", en: "Oct 2021" },
  },
  {
    id: 8,
    title: "React + Redux, PHP, JavaScript",
    issuer: "SoloLearn",
    date: { id: "2020–2022", en: "2020–2022" },
  },
];

export function EducationPage({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  return (
    <div className="page page-top">
      <PageHeader title={text.heading}>
        <p>{text.intro}</p>
      </PageHeader>

      <div className="space-y-14 md:space-y-20">
        <section>
          <SectionHeading title={text.education} />
          <div className="border-b border-line">
            {education[locale].map((item) => (
              <HistoryItem
                key={item.title}
                period={item.period}
                title={item.title}
                place={item.institution}
                description={item.description}
                tags={item.tags}
              />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={text.certifications} />
          <div className="border-b border-line">
            {certifications.map((cert) => (
              <HistoryItem
                key={cert.id}
                period={cert.date[locale]}
                title={cert.title}
                place={cert.issuer}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
