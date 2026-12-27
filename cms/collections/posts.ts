import type { CollectionBeforeChangeHook, CollectionConfig } from "payload";
import type { Post } from "@/payload-types";
import { loggedIn } from "../access";
import { submitToIndexNow } from "../hooks/indexnow";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { slugField } from "../slug";
import { isLocale, localePath } from "@/lib/i18n";

/** Records the update date when the text of an already published post changes. */
const setRevisedAt: CollectionBeforeChangeHook<Post> = async ({ data, originalDoc, operation, req }) => {
  if (operation !== "update" || data._status !== "published" || !originalDoc) return data;

  // originalDoc can be a newer draft. The main row still holds the text readers see today.
  const live = await req.payload.findByID({
    collection: "posts",
    id: originalDoc.id,
    draft: false,
    depth: 0,
    fallbackLocale: false,
    req,
  });
  // Adding a translation is not an update for people who already read the article.
  const isNewTranslation = !live.content;
  const textChanged =
    !isNewTranslation && (data.title !== live.title || data.content !== live.content);
  const editedByHand = (data.revisedAt ?? null) !== (live.revisedAt ?? null);
  if (live._status === "published" && textChanged && !editedByHand) {
    data.revisedAt = new Date().toISOString();
  }
  return data;
};

/** Previews use the ID, because a new article has no slug yet. */
function previewPath(doc: Record<string, unknown>, locale: unknown): string | null {
  if (!doc.id) return null;
  return localePath(isLocale(locale) ? locale : "id", `/preview/${doc.id}`);
}

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Artikel", plural: "Artikel" },
  defaultSort: "-publishedAt",
  admin: {
    useAsTitle: "title",
    group: "Konten",
    defaultColumns: ["title", "_status", "publishedAt", "tags"],
    listSearchableFields: ["title", "slug"],
    preview: (doc, { locale }) => previewPath(doc, locale),
    livePreview: {
      url: ({ data, locale }) => previewPath(data, locale?.code),
      openByDefault: true,
      breakpoints: [
        { name: "hp", label: "HP", width: 390, height: 844 },
        { name: "tablet", label: "Tablet", width: 820, height: 1180 },
      ],
    },
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 20 },
  hooks: {
    beforeChange: [setRevisedAt],
    afterChange: [revalidateAfterChange("posts"), submitToIndexNow],
    afterDelete: [revalidateAfterDelete("posts")],
  },
  fields: [
    { name: "title", label: "Judul", type: "text", required: true, localized: true },
    {
      name: "content",
      label: "Isi artikel",
      // Saved as Markdown. The visual editor is only a different way to edit it.
      type: "textarea",
      required: true,
      localized: true,
      admin: {
        components: { Field: "/cms/components/content-editor/index.tsx" },
        description:
          "Bagian “FAQ” (Subjudul 2) dengan pertanyaan berupa Subjudul 3 otomatis menjadi FAQ di Google.",
      },
    },
    slugField("/blog"),
    {
      name: "publishedAt",
      label: "Tanggal tayang",
      type: "date",
      required: true,
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description:
          "Isi tanggal di masa depan lalu klik Publikasikan untuk menjadwalkan. Artikel muncul paling lambat 10 menit setelah jadwal.",
      },
    },
    {
      name: "revisedAt",
      label: "Tanggal diperbarui",
      type: "date",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: "Terisi otomatis saat isi artikel yang sudah tayang diubah.",
      },
    },
    {
      name: "tags",
      label: "Tag",
      type: "text",
      hasMany: true,
      admin: { position: "sidebar", description: "Sebaiknya maksimal 3. Tekan Enter setelah tiap tag." },
    },
    {
      name: "cover",
      label: "Gambar sampul",
      type: "upload",
      relationTo: "media",
      admin: { position: "sidebar" },
    },
    {
      name: "coverUrl",
      label: "Alamat gambar sampul",
      type: "text",
      admin: {
        position: "sidebar",
        description: "Dipakai kalau Gambar sampul di atas kosong, misalnya untuk artikel lama.",
      },
    },
    {
      name: "sourceUrl",
      label: "Link sumber",
      type: "text",
      admin: { position: "sidebar" },
    },
  ],
};
