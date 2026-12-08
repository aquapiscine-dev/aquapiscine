import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { ro } from "@payloadcms/translations/languages/ro";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { collections } from "./src/collections";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: "users",
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections,
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { ro },
    fallbackLanguage: "ro",
  },
  secret: process.env.PAYLOAD_SECRET || "payload-dev-secret-change-me",
  typescript: { outputFile: path.resolve(dirname, "src/payload-types.ts") },
  db: postgresAdapter({
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
    migrationDir: path.resolve(dirname, "src/migrations"),
  }),
  sharp,
});
