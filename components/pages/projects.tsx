import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { getProjects } from "@/lib/cms";
import type { Locale, Localized } from "@/lib/i18n";

const TEXT: Localized<{ description: string; ogDescription: string; intro: string; heading: string }> = {
  id: {
    description:
      "Koleksi proyek web development oleh Teguh Widodo. Termasuk aplikasi travel booking, Al-Quran online, dan corporate website menggunakan Next.js, React, dan TypeScript.",
    ogDescription:
      "Koleksi proyek web development oleh Teguh Widodo menggunakan Next.js, React, dan TypeScript.",
    intro: "Koleksi proyek web development yang sudah saya kerjakan.",
    heading: "Proyek",
  },
  en: {
    description:
      "Web development projects by Teguh Widodo, including a travel booking app, an online Quran, and corporate websites built with Next.js, React, and TypeScript.",
    ogDescription:
      "Web development projects by Teguh Widodo built with Next.js, React, and TypeScript.",
    intro: "A collection of web development projects I have worked on.",
    heading: "Projects",
  },
};

export function projectsMetadata(locale: Locale): Metadata {
  return pageMetadata({
    locale,
    title: "Projects — Portfolio Web Development",
    description: TEXT[locale].description,
    path: "/projects",
    ogTitle: "Projects — Portfolio Teguh Widodo",
    ogDescription: TEXT[locale].ogDescription,
  });
}

export async function ProjectsPage({ locale }: { locale: Locale }) {
  const projects = await getProjects(locale);

  const text = TEXT[locale];

  return (
    <div className="page page-top">
      <PageHeader title={text.heading}>
        <p>{text.intro}</p>
      </PageHeader>
      <div className="space-y-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} locale={locale} project={project} heading="h2" />
        ))}
      </div>
    </div>
  );
}
