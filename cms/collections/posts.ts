import type { CollectionBeforeChangeHook, CollectionConfig } from "payload";
import type { Post } from "@/payload-types";
import { loggedIn } from "../access";
import { submitToIndexNow } from "../hooks/indexnow";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { slugField } from "../slug";

/** Records the update date when the text of an already published post changes. */
const setRevisedAt: CollectionBeforeChangeHook<Post> = async ({ data, originalDoc, operation, req }) => {
  if (operation !== "update" || data._status !== "published" || !originalDoc) return data;

  // originalDoc can be a newer draft. The main row still holds the text readers see today.
  const live = await req.payload.findByID({
    collection: "posts",
    id: originalDoc.id,
    draft: false,
    depth: 0,
    req,
  });
  const textChanged = data.title !== live.title || data.content !== live.content;
  const editedByHand = (data.revisedAt ?? null) !== (live.revisedAt ?? null);
  if (live._status === "published" && textChanged && !editedByHand) {
    data.revisedAt = new Date().toISOString();
  }
  return data;
};

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Artikel", plural: "Artikel" },
  defaultSort: "-publishedAt",
  admin: {
    useAsTitle: "title",
    group: "Konten",
    defaultColumns: ["title", "_status", "publishedAt", "tags"],
    listSearchableFields: ["title", "slug"],
    preview: (doc) => (doc?.slug ? `/preview/${doc.slug}` : null),
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    beforeChange: [setRevisedAt],
    afterChange: [revalidateAfterChange("posts"), submitToIndexNow],
    afterDelete: [revalidateAfterDelete("posts")],
  },
  fields: [
    { name: "title", label: "Judul", type: "text", required: true },
    {
      name: "content",
      label: "Isi artikel (Markdown)",
      type: "code",
      required: true,
      admin: {
        language: "markdown",
        editorOptions: { wordWrap: "on", lineNumbers: "off", minimap: { enabled: false } },
        description:
          "Pakai ## untuk subjudul. Bagian “## FAQ” dengan pertanyaan “###” otomatis menjadi FAQ di Google.",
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
