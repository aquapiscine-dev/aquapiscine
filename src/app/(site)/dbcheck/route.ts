import postgres from "postgres";

export const dynamic = "force-dynamic";

export async function GET() {
  const raw = process.env.DATABASE_URL;
  if (!raw) return Response.json({ ok: false, err: "DATABASE_URL lipsa" });
  const safe = raw.replace(/:[^:@/]+@/, ":***@");
  try {
    const sql = postgres(raw, { ssl: "require", max: 1, prepare: false, connect_timeout: 10 });
    const r = await sql`SELECT 1 as ok, count(*) c FROM products`;
    await sql.end();
    return Response.json({ ok: true, url: safe, result: r[0] });
  } catch (e) {
    return Response.json({ ok: false, url: safe, err: String((e as Error)?.message ?? e) });
  }
}
