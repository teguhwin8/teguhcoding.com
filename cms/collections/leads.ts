import type { CollectionConfig } from "payload";
import { loggedIn, nobody } from "../access";

/** Prospective clients. Rows only come from lib/leads.ts, never from the public REST API. */
export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Calon klien", plural: "Calon klien" },
  defaultSort: "-createdAt",
  admin: {
    useAsTitle: "name",
    group: "Bisnis",
    defaultColumns: ["name", "contact", "need", "status", "createdAt"],
  },
  access: { read: loggedIn, create: nobody, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "baru",
      options: [
        { label: "Baru", value: "baru" },
        { label: "Sudah dihubungi", value: "dihubungi" },
        { label: "Deal", value: "deal" },
        { label: "Batal", value: "batal" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "source",
      label: "Asal",
      type: "select",
      required: true,
      options: [
        { label: "Chatbot", value: "chatbot" },
        { label: "Form kontak", value: "kontak" },
      ],
      admin: { position: "sidebar", readOnly: true },
    },
    { name: "name", label: "Nama", type: "text", required: true },
    { name: "contact", label: "Kontak", type: "text", required: true },
    { name: "need", label: "Kebutuhan", type: "text" },
    { name: "message", label: "Pesan", type: "textarea" },
    { name: "notes", label: "Catatan Teguh", type: "textarea" },
  ],
};
