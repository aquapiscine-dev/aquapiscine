import postgres from "postgres"; import fs from "node:fs";
const env = fs.readFileSync(".env.local","utf8");
const sql = postgres(env.match(/DATABASE_URL="([^"]+)"/)[1], {max:2, connect_timeout:15});
const a = await sql`SELECT pid,state,wait_event_type,wait_event,left(query,80) q,now()-query_start age FROM pg_stat_activity WHERE datname=current_database() AND state<>'idle' ORDER BY query_start`;
a.forEach(r=>console.log(r));
const b = await sql`SELECT blocked.pid, blocking.pid AS blocker, left(blocking.query,60) bq FROM pg_stat_activity blocked JOIN pg_locks bl ON bl.pid=blocked.pid AND NOT bl.granted JOIN pg_locks kl ON kl.locktype=bl.locktype AND kl.relation=bl.relation AND kl.granted JOIN pg_stat_activity blocking ON blocking.pid=kl.pid`;
b.forEach(r=>console.log('BLOCKED:',r));
await sql.end();
