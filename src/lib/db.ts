import postgres from "postgres";

declare global {
  // eslint-disable-next-line no-var
  var __sql: postgres.Sql | undefined;
}

export function getSql(): postgres.Sql {
  if (!global.__sql) {
    let url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL nu este setat");
    // Transaction mode (6543) desyncronizeaza postgres.js pe Vercel
    // (QUERY_TIMEOUT/CONNECTION_DESTROYED). Session mode (5432) e stabil,
    // dar pool_size=15 => max:1 per instanta lambda ca sa nu-l epuizam.
    if (url.includes("pooler.supabase.com:6543")) {
      url = url.replace(":6543", ":5432");
    }
    global.__sql = postgres(url, {
      ssl: "require",
      // pool_size=15 in session mode -> fiecare instanta lambda poate tine
      // doar 1 conexiune, altfel epuizam poolul Supavisor (500 pe toate paginile).
      max: 1,
      prepare: false,
      idle_timeout: 5,
      connect_timeout: 10,
      query_timeout: 30,
      queue_timeout: 15,
    });
  }
  return global.__sql;
}
