import { Metadata } from "next";
import { Hero } from "@/components/hero";
import { FeaturedProjects } from "@/components/featured-projects";
import { LatestBlog } from "@/components/latest-blog";
import { CtaBand } from "@/components/cta-band";
import { HomePrices } from "@/components/home-prices";
import { WhyMe } from "@/components/why-me";
import { getAllPosts, getProjects, getServices } from "@/lib/cms";
import { JsonLd } from "@/components/json-ld";
import { ORGANIZATION, PERSON, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo";
import { LANGUAGE_TAG, localePath, type Locale, type Localized } from "@/lib/i18n";

const TEXT: Localized<{ title: string; description: string }> = {
  id: {
    title: "Teguh Widodo — Jasa Pembuatan Website untuk Usaha & Sekolah, Yogyakarta",
    description:
      "Company profile, toko online, dan website sekolah yang cepat dan bisa dikelola sendiri. Dikerjakan langsung oleh Teguh Widodo di Yogyakarta. Konsultasi gratis.",
  },
  en: {
    title: "Teguh Widodo — Web Developer for Businesses & Schools in Yogyakarta",
    description:
      "Fast company profiles, online stores, and school websites you can manage yourself. Built directly by Teguh Widodo in Yogyakarta, Indonesia. Free consultation.",
  },
};

export function homeMetadata(locale: Locale): Metadata {
  const { title, description } = TEXT[locale];
  return {
    ...pageMetadata({ locale, title, description, path: "/" }),
    title: { absolute: title },
  };
}

const homeJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      ...PERSON,
      description: TEXT[locale].description,
      knowsAbout: ["Next.js", "React", "NestJS", "TypeScript", "Web Development"],
    },
    ORGANIZATION,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: LANGUAGE_TAG[locale],
      publisher: { "@id": PERSON["@id"] },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}${localePath(locale, "/search")}?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
});

export async function HomePage({ locale }: { locale: Locale }) {
  const [allPosts, projects, services] = await Promise.all([
    getAllPosts(locale),
    getProjects(locale),
    getServices(locale),
  ]);
  const latestPosts = allPosts.slice(0, 9);

  return (
    <div>
      <JsonLd data={homeJsonLd(locale)} />
      <Hero locale={locale} />
      <HomePrices locale={locale} services={services.groups} />
      <FeaturedProjects locale={locale} projects={projects} />
      <WhyMe locale={locale} />
      <LatestBlog locale={locale} posts={latestPosts} />
      <div className="page pb-14 md:pb-24">
        <CtaBand locale={locale} />
      </div>
    </div>
  );
}
