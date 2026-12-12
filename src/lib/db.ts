import postgres from "postgres";

declare global {
  // eslint-disable-next-line no-var
  var __sql: postgres.Sql | undefined;
}

export function getSql(): postgres.Sql {
  if (!global.__sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL nu este setat");
    // Transaction mode (6543): cu prepare:false postgres.js e compatibil si
    // Supavisor elibereaza conexiunea server-side dupa fiecare tranzactie —
    // instantele lambda inghetate nu mai pot tine sloturi blocate (precedent:
    // session mode 5432 -> pool_size 15 epuizat -> 500 pe toate paginile).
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
