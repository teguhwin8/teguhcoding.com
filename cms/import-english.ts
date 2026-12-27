/**
 * Fills in the English text of the projects and "Layanan & Harga": `pnpm cms:import-english`.
 * Safe to run again: text that already has a translation is left alone.
 */
import { getPayload } from "payload";
import config from "@payload-config";
import { projectsEn, servicesEn } from "./seed/english";

const payload = await getPayload({ config });
const context = { skipRevalidate: true };
const english = { locale: "en", fallbackLocale: false } as const;
const missing: string[] = [];

const { docs: projects } = await payload.find({
  collection: "projects",
  pagination: false,
  depth: 0,
  ...english,
});
let projectCount = 0;
for (const { id, slug, title } of projects) {
  if (title) continue;
  const data = projectsEn[slug];
  if (!data) {
    missing.push(`project ${slug}`);
    continue;
  }
  await payload.update({ collection: "projects", id, locale: "en", context, data });
  projectCount++;
}

const original = await payload.findGlobal({ slug: "services", depth: 0, locale: "id" });
const current = await payload.findGlobal({ slug: "services", depth: 0, ...english });

/** Existing translation, else the prepared one, else the Indonesian text. */
function translate(text: string, existing: string | null | undefined): string {
  if (existing) return existing;
  if (!servicesEn[text]) missing.push(text);
  return servicesEn[text] ?? text;
}

await payload.updateGlobal({
  slug: "services",
  locale: "en",
  context,
  data: {
    groups: original.groups.map((group, g) => ({
      id: group.id,
      category: translate(group.category, current.groups?.[g]?.category),
      items: group.items.map((item, i) => ({
        id: item.id,
        name: translate(item.name, current.groups?.[g]?.items?.[i]?.name),
        price: translate(item.price, current.groups?.[g]?.items?.[i]?.price),
      })),
    })),
    terms: original.terms?.map(({ id, text }, i) => ({
      id,
      text: translate(text, current.terms?.[i]?.text),
    })),
    faq: original.faq?.map(({ id, question, answer }, i) => ({
      id,
      question: translate(question, current.faq?.[i]?.question),
      answer: translate(answer, current.faq?.[i]?.answer),
    })),
    metaDescription: translate(original.metaDescription, current.metaDescription),
  },
});

payload.logger.info(`Selesai: ${projectCount} project dan Layanan & Harga.`);
if (missing.length) payload.logger.warn(`Belum ada terjemahan: ${missing.join(" | ")}`);
process.exit(0);
