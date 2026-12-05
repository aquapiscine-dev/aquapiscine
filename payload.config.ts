import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { ro } from "@payloadcms/translations/languages/ro";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { collections } from "./src/collections";
import { creeazaColetDacaEsteCazul } from "./src/lib/colet";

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
  endpoints: [
    {
      path: "/colet/generate",
      method: "post",
      handler: async (req) => {
        // doar admini autentificati (utilizatori Payload)
        if (!req.user || req.user.collection !== "users") {
          return Response.json({ ok: false, error: "Neautorizat" }, { status: 401 });
        }
        try {
          const body = (await req.json?.()) ?? {};
          const id = Number(body.id);
          if (!id) return Response.json({ ok: false, error: "ID comandă lipsă" }, { status: 400 });
          const result = await creeazaColetDacaEsteCazul(req.payload, id);
          return Response.json(result, { status: result.ok ? 200 : 400 });
        } catch (e) {
          console.error("[colet/generate]", e);
          return Response.json({ ok: false, error: "Eroare la generarea coletului" }, { status: 500 });
        }
      },
    },
  ],
});
