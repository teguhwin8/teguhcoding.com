import type { CollectionConfig } from "payload";
import { loggedIn } from "../access";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Admin", plural: "Admin" },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 24 * 60 * 60,
    cookies: { sameSite: "Lax", secure: process.env.NODE_ENV === "production" },
  },
  admin: { useAsTitle: "email", group: "Pengaturan" },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [{ name: "name", label: "Nama", type: "text" }],
};
