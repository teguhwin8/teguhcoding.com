import { Metadata } from "next";
import { Hero } from "@/components/hero";
import { FeaturedProjects } from "@/components/featured-projects";
import { LatestBlog } from "@/components/latest-blog";
import { MarqueeBar } from "@/components/marquee-bar";
import { WhyMe } from "@/components/why-me";
import { getAllPosts, getProjects, getServices } from "@/lib/cms";
import { JsonLd } from "@/components/json-ld";
import { ORGANIZATION, PERSON, SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo";

const HOME_TITLE =
  "Teguh Widodo — Jasa Pembuatan Website untuk Usaha & Sekolah, Yogyakarta";
const HOME_DESCRIPTION =
  "Company profile, toko online, dan website sekolah yang cepat dan bisa dikelola sendiri. Dikerjakan langsung oleh Teguh Widodo di Yogyakarta. Konsultasi gratis.";

export const metadata: Metadata = {
  ...pageMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
  }),
  title: { absolute: HOME_TITLE },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...PERSON,
      description: HOME_DESCRIPTION,
      knowsAbout: ["Next.js", "React", "NestJS", "TypeScript", "Web Development"],
    },
    ORGANIZATION,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "id-ID",
      publisher: { "@id": PERSON["@id"] },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const revalidate = 60;
export const dynamic = "force-static";

export default async function Home() {
  const [allPosts, projects, services] = await Promise.all([
    getAllPosts(),
    getProjects(),
    getServices(),
  ]);
  const latestPosts = allPosts.slice(0, 9);

  return (
    <div>
      <JsonLd data={homeJsonLd} />
      <Hero />
      <MarqueeBar />
      <WhyMe services={services.groups} />
      <FeaturedProjects projects={projects} />
      <LatestBlog posts={latestPosts} />
    </div>
  );
}
