import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/cms";
import { localePath, type Locale } from "@/lib/i18n";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/section-heading";

const TEXT = {
  id: {
    notFound: "Proyek tidak ditemukan",
    back: "Semua proyek",
    details: "Tentang proyek",
    features: "Fitur utama",
    visit: "Lihat situsnya",
    imageAlt: "Tampilan",
  },
  en: {
    notFound: "Project not found",
    back: "All projects",
    details: "About the project",
    features: "Key features",
    visit: "Visit the site",
    imageAlt: "Screenshot of",
  },
};

interface ProjectDetailProps {
  locale: Locale;
  slug: string;
}

export async function projectMetadata({ locale, slug }: ProjectDetailProps): Promise<Metadata> {
  const project = (await getProjects(locale)).find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return pageMetadata({
    locale,
    title: `${project.title} — Project Portfolio`,
    description: project.description,
    path: `/projects/${slug}`,
    ogTitle: project.title,
    type: "article",
    image: {
      url: project.image,
      width: 1200,
      height: 630,
      alt: `${locale === "id" ? "Screenshot proyek" : "Screenshot of"} ${project.title}`,
    },
  });
}

export async function ProjectDetailPage({ locale, slug }: ProjectDetailProps) {
  const project = (await getProjects(locale)).find((p) => p.slug === slug);

  const text = TEXT[locale];
  const back = (
    <Link href={localePath(locale, "/projects")} className="link-action mb-8">
      <ArrowLeft size={16} aria-hidden="true" />
      {text.back}
    </Link>
  );

  if (!project) {
    return (
      <div className="page page-top min-h-[60vh]">
        {back}
        <PageHeader title={text.notFound} />
      </div>
    );
  }

  return (
    <div className="page page-top">
      {back}
      <PageHeader title={project.title}>
        <p>{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !mt-6"
          >
            {text.visit}
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        )}
      </PageHeader>

      <div className="relative mb-14 aspect-[16/10] w-full overflow-hidden rounded-lg border border-line md:mb-20">
        <Image
          src={project.image}
          alt={`${text.imageAlt} ${project.title}`}
          fill
          sizes="(min-width: 1200px) 1152px, 100vw"
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="grid gap-14 md:grid-cols-2 md:gap-12">
        <section>
          <SectionHeading title={text.details} />
          <div className="max-w-text space-y-3 text-ink-muted">
            {project.longDescription.split("\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={text.features} />
          <ul className="border-t border-line">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 border-b border-line py-3 text-ink-muted">
                <Check size={18} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
