/**
 * One-off import of the old file-based content into Payload: `pnpm cms:import`.
 * Safe to run again: anything already in the database is left alone.
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getPayload } from "payload";
import config from "@payload-config";
import { projects } from "./seed/projects";
import { faq, metaDescription, services, terms } from "./seed/services";

const payload = await getPayload({ config });
const context = { skipRevalidate: true };
const count = { posts: 0, projects: 0, services: 0, skipped: 0 };

async function exists(collection: "posts" | "projects", slug: string): Promise<boolean> {
  const { totalDocs } = await payload.count({ collection, where: { slug: { equals: slug } } });
  if (totalDocs > 0) count.skipped++;
  return totalDocs > 0;
}

const blogDir = path.join(process.cwd(), "content", "blog");
for (const file of fs.readdirSync(blogDir).filter((name) => name.endsWith(".md"))) {
  const slug = file.replace(/\.md$/, "");
  if (await exists("posts", slug)) continue;

  const { data, content } = matter(fs.readFileSync(path.join(blogDir, file), "utf8"));
  await payload.create({
    collection: "posts",
    context,
    data: {
      slug,
      title: data.title,
      content: content.trim(),
      publishedAt: new Date(data.date).toISOString(),
      revisedAt: data.updated ? new Date(data.updated).toISOString() : null,
      tags: data.tags ?? [],
      coverUrl: data.cover_image || null,
      sourceUrl: data.source_url || null,
      _status: "published",
    },
  });
  count.posts++;
}

for (const project of projects) {
  if (await exists("projects", project.slug)) continue;
  await payload.create({
    collection: "projects",
    context,
    data: {
      slug: project.slug,
      title: project.title,
      description: project.description,
      longDescription: project.longDescription,
      features: project.features,
      technologies: project.technologies,
      imageUrl: project.image,
      demo: project.demo,
    },
  });
  count.projects++;
}

const current = await payload.findGlobal({ slug: "services" });
if (current.groups?.length) {
  count.skipped++;
} else {
  await payload.updateGlobal({
    slug: "services",
    context,
    data: { groups: services, terms: terms.map((text) => ({ text })), faq, metaDescription },
  });
  count.services = services.length;
}

payload.logger.info(`Import selesai: ${JSON.stringify(count)}`);
process.exit(0);
