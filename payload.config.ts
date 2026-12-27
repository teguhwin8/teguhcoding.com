import path from "path";
import tls from "tls";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { resendAdapter } from "@payloadcms/email-resend";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { id } from "@payloadcms/translations/languages/id";
import sharp from "sharp";
import { Leads } from "./cms/collections/leads";
import { Media } from "./cms/collections/media";
import { Posts } from "./cms/collections/posts";
import { Projects } from "./cms/collections/projects";
import { Users } from "./cms/collections/users";
import { Services } from "./cms/globals/services";
import { DEFAULT_LOCALE } from "./lib/i18n";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/** TLS options for the production database, whose self-signed certificate is pinned. */
function databaseSsl() {
  const ca = process.env.CMS_DATABASE_CA_CERT?.replace(/\\n/g, "\n");
  if (!ca) return undefined;
  const { hostname } = new URL(process.env.CMS_DATABASE_URL || "");
  return {
    ca,
    // pg does not pass an IP host on to Node, which would then check for "localhost".
    checkServerIdentity: (_host: string, cert: tls.PeerCertificate) =>
      tls.checkServerIdentity(hostname, cert),
  };
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  // The REST API lives outside /api so it never collides with the site's own routes.
  routes: { admin: "/admin", api: "/cms-api" },
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " · Teguh Coding", robots: "noindex, nofollow" },
    dateFormat: "d MMM yyyy HH:mm",
    timezones: { defaultTimezone: "Asia/Jakarta" },
    importMap: {
      baseDir: dirname,
      importMapFile: path.join(dirname, "app", "(payload)", "admin", "importMap.js"),
    },
  },
  i18n: { supportedLanguages: { id }, fallbackLanguage: "id" },
  // The languages of the content. Switched with the "Bahasa" menu at the top of the dashboard.
  localization: {
    locales: [
      { code: "id", label: "Indonesia" },
      { code: "en", label: "Inggris" },
    ],
    defaultLocale: DEFAULT_LOCALE,
    fallback: true,
  },
  collections: [Posts, Projects, Media, Leads, Users],
  globals: [Services],
  graphQL: { disable: true },
  // Used for the "forgot password" email.
  ...(process.env.RESEND_API_KEY
    ? {
        email: resendAdapter({
          apiKey: process.env.RESEND_API_KEY,
          defaultFromName: "Teguh Coding",
          defaultFromAddress: "contact@teguhcoding.com",
        }),
      }
    : {}),
  db: postgresAdapter({
    pool: {
      // Not DATABASE_URL: a Neon integration on the Vercel project injects its own value there.
      connectionString: process.env.CMS_DATABASE_URL || "",
      // Each serverless instance keeps its own pool, so keep it small.
      max: 5,
      ssl: databaseSsl(),
    },
    migrationDir: path.join(dirname, "cms", "migrations"),
    // Schema changes always go through migration files, never an automatic push.
    push: false,
  }),
  plugins: [
    // Vercel has no persistent disk. Without a token, uploads stay in ./media (local dev only).
    vercelBlobStorage({
      token: process.env.BLOB_READ_WRITE_TOKEN,
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { [Media.slug]: { disablePayloadAccessControl: true } },
      addRandomSuffix: true,
      alwaysInsertFields: true,
      clientUploads: true,
    }),
  ],
  sharp,
  telemetry: false,
  typescript: { outputFile: path.join(dirname, "payload-types.ts") },
});
