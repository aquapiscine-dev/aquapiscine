import postgres from "postgres";

declare global {
  // eslint-disable-next-line no-var
  var __sql: postgres.Sql | undefined;
}

export function getSql(): postgres.Sql {
  if (!global.__sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL nu este setat");
    // Transaction mode (6543): Supavisor elibereaza slotul server-side dupa
    // fiecare tranzactie -> instantele lambda inghetate de Vercel (care nu
    // inchid conexiunea client) nu pot epuiza poolul. prepare:false e
    // obligatoriu — transaction mode nu suporta prepared statements.
    // Session mode (5432) era epuizat recurent de lambda-uri zombie
    // (pool_size=15, fiecare instanta inghetata tinea 1 conexiune).
    global.__sql = postgres(url, {
      ssl: "require",
      debug: process.env.DB_DEBUG === "1" ? (conn, query) => console.log(`[db ${conn}] ${String(query).slice(0, 140)}`) : undefined,
      max: 2,
      // transaction mode nu suporta pipelining (mai multe query-uri in-flight
      // pe aceeasi conexiune => QUERY_TIMEOUT). max_pipeline:1 le serializeaza.
      max_pipeline: 1,
      prepare: false,
      idle_timeout: 5,
      connect_timeout: 10,
      query_timeout: 30,
      queue_timeout: 15,
    });
  }
  return global.__sql;
}
