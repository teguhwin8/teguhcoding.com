import type { CollectionConfig } from "payload";
import { loggedIn } from "../access";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Gambar", plural: "Gambar" },
  admin: {
    group: "Konten",
    description:
      "Gambar di tengah artikel bisa diunggah langsung dari editor. Kolom “Kode untuk artikel” dipakai untuk memasang gambar yang sudah ada.",
  },
  access: { read: () => true, create: loggedIn, update: loggedIn, delete: loggedIn },
  upload: {
    staticDir: "media",
    // No SVG: it can carry scripts and would run on this domain.
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif", "image/gif"],
  },
  fields: [
    {
      name: "alt",
      label: "Teks alternatif",
      type: "text",
      required: true,
      admin: { description: "Jelaskan isi gambar dalam satu kalimat." },
    },
    {
      name: "markdown",
      label: "Kode untuk artikel",
      type: "text",
      virtual: true,
      admin: { readOnly: true, description: "Terisi setelah gambar disimpan." },
      hooks: {
        afterRead: [
          ({ data }) => (data?.url ? `![${data.alt ?? ""}](${encodeURI(decodeURI(data.url))})` : ""),
        ],
      },
    },
  ],
};
