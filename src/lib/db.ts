import postgres from "postgres";

declare global {
  // eslint-disable-next-line no-var
  var __sql: postgres.Sql | undefined;
}

export function getSql(): postgres.Sql {
  if (!global.__sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL nu este setat");
    global.__sql = postgres(url, {
      ssl: "require",
      max: process.env.NODE_ENV === "production" ? 2 : 5,
      prepare: false,
      idle_timeout: 5,
      connect_timeout: 10,
      query_timeout: 30,
      queue_timeout: 15,
    });
  }
  return global.__sql;
}
