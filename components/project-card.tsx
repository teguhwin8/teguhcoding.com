import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/cms";
import type { Locale } from "@/lib/i18n";

const TEXT = {
  id: { detail: "Detail", visit: "Lihat situsnya" },
  en: { detail: "Details", visit: "Visit the site" },
};

interface ProjectCardProps {
  locale: Locale;
  project: Project;
  /** Heading level that fits the page: h3 inside a section, h2 directly under the page title. */
  heading?: "h2" | "h3";
}

export function ProjectCard({ locale, project, heading: Heading = "h3" }: ProjectCardProps) {
  const text = TEXT[locale];
  return (
    <article className="card grid md:grid-cols-[5fr_6fr]">
      <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[300px]">
        <Image
          src={project.image}
          alt={locale === "id" ? `Tampilan ${project.title}` : `Screenshot of ${project.title}`}
          fill
          className="object-cover object-top"
          sizes="(min-width: 768px) 45vw, 100vw"
        />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
        <Heading className="t-h3">{project.title}</Heading>
        <p className="t-small text-ink-muted">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={project.link} className="btn-secondary" aria-label={`${text.detail} ${project.title}`}>
            {text.detail}
          </Link>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-action">
              {text.visit}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
