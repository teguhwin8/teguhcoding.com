import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import type { Project } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";

const TEXT = {
  id: { heading: "Contoh hasil kerja", all: "Semua proyek" },
  en: { heading: "Selected work", all: "All projects" },
};

export function FeaturedProjects({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const text = TEXT[locale];
  return (
    <section className="section">
      <div className="page">
        <SectionHeading
          title={text.heading}
          link={{ href: localePath(locale, "/projects"), label: text.all }}
        />
        <div className="space-y-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} locale={locale} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
