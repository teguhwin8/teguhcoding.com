import type { TextField } from "payload";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** URL slug, filled from `title` when left empty. */
export function slugField(prefix: string): TextField {
  return {
    name: "slug",
    label: "Slug (alamat URL)",
    type: "text",
    required: true,
    unique: true,
    index: true,
    validate: (value: string | null | undefined) =>
      (value && slugify(value) === value) ||
      "Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung.",
    hooks: {
      beforeValidate: [
        ({ value, data }) => value || (data?.title ? slugify(String(data.title)) : value),
      ],
    },
    admin: {
      position: "sidebar",
      description: `Kosongkan untuk dibuat otomatis dari judul. Alamatnya: ${prefix}/slug. Mengubah slug artikel yang sudah tayang memutus link lama.`,
    },
  };
}
