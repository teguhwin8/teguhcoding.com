import type { CollectionConfig } from "payload";
import { loggedIn } from "../access";
import { revalidateAfterChange, revalidateAfterDelete } from "../hooks/revalidate";
import { slugField } from "../slug";

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Project", plural: "Project" },
  orderable: true,
  admin: {
    useAsTitle: "title",
    group: "Konten",
    defaultColumns: ["title", "slug", "demo"],
    description: "Geser baris untuk mengatur urutan tampil di situs.",
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: {
    afterChange: [revalidateAfterChange("projects")],
    afterDelete: [revalidateAfterDelete("projects")],
  },
  fields: [
    { name: "title", label: "Nama project", type: "text", required: true, localized: true },
    { name: "description", label: "Deskripsi singkat", type: "textarea", required: true, localized: true },
    { name: "longDescription", label: "Deskripsi lengkap", type: "textarea", required: true, localized: true },
    { name: "features", label: "Fitur utama", type: "text", hasMany: true, localized: true },
    { name: "technologies", label: "Teknologi", type: "text", hasMany: true },
    slugField("/projects"),
    { name: "demo", label: "Link situs", type: "text", admin: { position: "sidebar" } },
    {
      name: "image",
      label: "Gambar",
      type: "upload",
      relationTo: "media",
      admin: { position: "sidebar" },
    },
    {
      name: "imageUrl",
      label: "Alamat gambar",
      type: "text",
      validate: (value: string | null | undefined, { siblingData }: { siblingData: unknown }) =>
        Boolean(value || (siblingData as { image?: unknown }).image) ||
        "Pilih gambar atau isi alamat gambar.",
      admin: { position: "sidebar", description: "Dipakai kalau Gambar di atas kosong." },
    },
  ],
};
