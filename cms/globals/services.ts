import type { GlobalConfig } from "payload";
import { loggedIn } from "../access";
import { revalidateGlobal } from "../hooks/revalidate";

export const Services: GlobalConfig = {
  slug: "services",
  label: "Layanan & Harga",
  admin: {
    group: "Bisnis",
    description:
      "Daftar layanan, harga, dan ketentuan hanya dipakai chatbot, dan chatbot hanya boleh menyebut harga dari sini. FAQ dan deskripsi Google dipakai halaman jasa.",
  },
  access: { read: loggedIn, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal("services")] },
  fields: [
    {
      name: "groups",
      label: "Daftar layanan",
      labels: { singular: "Kategori", plural: "Kategori" },
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "category", label: "Kategori", type: "text", required: true, localized: true },
        {
          name: "items",
          label: "Layanan",
          labels: { singular: "Layanan", plural: "Layanan" },
          type: "array",
          required: true,
          minRows: 1,
          fields: [
            {
              name: "name",
              label: "Nama layanan",
              type: "text",
              required: true,
              localized: true,
            },
            { name: "price", label: "Harga", type: "text", required: true, localized: true },
          ],
        },
      ],
    },
    {
      name: "terms",
      label: "Ketentuan",
      labels: { singular: "Ketentuan", plural: "Ketentuan" },
      type: "array",
      fields: [{ name: "text", label: "Isi", type: "textarea", required: true, localized: true }],
    },
    {
      name: "faq",
      label: "FAQ halaman jasa",
      labels: { singular: "Pertanyaan", plural: "Pertanyaan" },
      type: "array",
      admin: { description: "Kalau harga berubah, sesuaikan juga angka di jawaban ini." },
      fields: [
        { name: "question", label: "Pertanyaan", type: "text", required: true, localized: true },
        { name: "answer", label: "Jawaban", type: "textarea", required: true, localized: true },
      ],
    },
    {
      name: "metaDescription",
      label: "Deskripsi halaman jasa di Google",
      type: "textarea",
      required: true,
      localized: true,
    },
  ],
};
