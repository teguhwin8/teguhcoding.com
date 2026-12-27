import { getAllPosts, getProjects } from "@/lib/cms";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export async function GET() {
  const [posts, projects, englishPosts] = await Promise.all([getAllPosts("id"), getProjects("id"), getAllPosts("en")]);

  const lines = [
    "# Teguh Widodo",
    "",
    "> Portfolio dan tech blog Teguh Widodo, Senior Software Engineer & Web Developer dengan 6+ tahun pengalaman di Next.js, React, NestJS, dan TypeScript. Konten blog berbahasa Indonesia tentang web development, AI, dan tools developer.",
    "",
    "## Halaman Utama",
    "",
    `- [Home](${SITE_URL}/): Profil dan ringkasan keahlian`,
    `- [Tentang Teguh Widodo](${SITE_URL}/about): Profil lengkap, pengalaman, dan keahlian`,
    `- [Jasa Pembuatan Website](${SITE_URL}/jasa-pembuatan-website): Layanan PT Kreasi Web Nusantara (website, aplikasi, keamanan, perawatan), proses kerja, dan FAQ`,
    `- [Projects](${SITE_URL}/projects): Portfolio proyek web development`,
    `- [Experience](${SITE_URL}/experience): Riwayat pengalaman kerja`,
    `- [Education](${SITE_URL}/education): Pendidikan dan sertifikasi`,
    `- [Contact](${SITE_URL}/contact): Kontak untuk kebutuhan website atau aplikasi`,
    `- [English version](${SITE_URL}/en): Semua halaman di atas juga tersedia dalam bahasa Inggris di bawah /en`,
    "",
    "## Projects",
    "",
    ...projects.map(
      (p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.description}`,
    ),
    "",
    "## Blog",
    "",
    ...posts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`,
    ),
    "",
    ...(englishPosts.length > 0
      ? [
          "## Blog (English)",
          "",
          ...englishPosts.map(
            (post) => `- [${post.title}](${SITE_URL}/en/blog/${post.slug}): ${post.description}`,
          ),
          "",
        ]
      : []),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
