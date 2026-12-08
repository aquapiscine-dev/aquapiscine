// Curata + restructureaza products.description:
//  - scoate imagini/link-uri moarte (89.44.124.119) si link-uri catre alte magazine
//  - scoate orice mentiune "total water"/"totalwater" si link totalwater.ro
//  - scoate junk: "*Pozele sunt cu scop informativ", butoane "Descarcați X" fara link
//  - "Caracteristici: - a - b" / liste cu liniute -> <h3> + <ul><li>
//  - "Cheie: valoare" -> <table class="specs">
//  - tabele HTML vechi -> <table class="specs"> reconstruit
//  - link-uri utile (PDF/manuale producator) -> sectiune "Documente"
// Rulare: node scripts/clean-descriptions.mjs --dry [limit]   |   node scripts/clean-descriptions.mjs
import { readFileSync } from "fs";
import { Client } from "pg";

const DRY = process.argv.includes("--dry-run") || process.argv.includes("--dry");
const limitArg = process.argv.find((a) => /^\d+$/.test(a));
const LIMIT = limitArg ? Number(limitArg) : (DRY ? 12 : 0);
const IDS = process.argv.find((a) => a.startsWith("--ids="))?.slice(6).split(",").map(Number);

const url = readFileSync(".env.local", "utf8").match(/DATABASE_URL="?([^"\n]+)"?/)[1]
  .replace(/postgres\.[a-z0-9]+:/, "postgres:")
  .replace("aws-0-eu-west-1.pooler.supabase.com:6543", "db.roilajdwojskvygebrmt.supabase.co:5432");

const KEEP_HOST = /amazonaws\.com|fluidra\.com|astralpool\.com|ccei-pool\.ro|betasglassmosaic\.com|vetromosaics\.net|google\.|zodiac|hayward|seko\.com|maytronics|dolphin|innowater|idegis|geho/i;
const BAD_LINK = /totalwater|piscine\.ro|piscinayspa|mpcshop|momentospiscina|magazinul-de-piscine|pooltotal|roinstal|89\.44\.124\.119/i;

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", deg: "°", reg: "®", copy: "©", hellip: "…", mdash: "—", ndash: "–", times: "×", sup2: "²", sup3: "³", oslash: "ø", egrave: "è", eacute: "é" };
const ent = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (_, n) => ENT[n.toLowerCase()] ?? `&${n};`);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function htmlToLines(html) {
  let h = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<img[^>]*>/gi, "")
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, txt) => {
      if (BAD_LINK.test(href)) return "";
      const t = ent(txt.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
      if (KEEP_HOST.test(href) || href.startsWith("/")) return `⟦${t || "Document"}|${href}⟧`;
      return t ? ` ${t} ` : "";
    })
    .replace(/<li[^>]*>/gi, "\n• ")
    .replace(/<\/tr>/gi, "\n⏎\n")
    .replace(/<\/table>/gi, "\n⏏\n")
    .replace(/<\/(p|li|div|h[1-6]|ul|ol|table|blockquote)>/gi, "\n")
    .replace(/<(br|hr)[^>]*>/gi, "\n")
    .replace(/<t[dh][^>]*>/gi, " ⑆")
    .replace(/<[^>]+>/g, "");
  return ent(h).split("\n").map((l) => l.replace(/\s+/g, " ").trim());
}

// fraze butoane moarte ramase in text
const stripInlineJunk = (l) => l
  .replace(/\*?\s*pozele sunt cu scop informativ\.?\s*/gi, "")
  .replace(/\bdesc[aă]rca[țţt]?i?\s+[^⟦|.]{0,45}?(?=(?:\s*desc[aă]rca|\s*$|[.;]))/gi, "") // "Descarcați Dimensiuni" / "Descarca Fisa tehnica"
  .replace(/@[\w-]+[^{}]*\{(?:[^{}]|\{[^{}]*\})*\}/g, "")   // @media/@keyframes supravietuitori (entitati decodate)
  .replace(/[.#][\w-]+[^{};]*\{[^{}]*\}/g, "")                 // .clasa::before { ... } / #id { ... }
  .replace(/\/\*[\s\S]*?\*\//g, "")                          // comentarii CSS
  .replace(/total\s?water(?:\s?concept)?(\s?s\.?r\.?l\.?)?/gi, "Aquapiscine")
  .replace(/[–—\s-]*see more at:?.*$/i, "")
  .replace(/https?:\/\/(?:89\.44\.124\.119|(?:www\.)?totalwater\.ro|(?:www\.)?piscine\.ro)\S*/gi, "")
  .replace(/\(\s*(,[\s,]*)+\)/g, "")
  .replace(/,\s*(?=[.,;)])/g, "")
  .replace(/\s{2,}/g, " ")
  .replace(/[\s.,;:]+$/, "")
  .trim();

const CSS_DECL = /^(text-align|color|font-size|font-weight|font-family|font-style|line-height|margin|padding|border[\w-]*|background[\w-]*|width|height|display|position|left|right|top|bottom|mso-[\w-]+|vertical-align|white-space|text-decoration|list-style[\w-]*|content|z-index|float|clear|overflow[\w-]*|box-sizing|gap|flex[\w-]*|grid[\w-]*|align-items|align-content|justify-content|transform|transition|opacity|cursor|outline[\w-]*|max-width|min-width|max-height|min-height|border-radius|box-shadow|letter-spacing|text-transform|visibility|word-wrap|unicode-bidi)\s*:/i;
const isJunk = (l) => {
  const t = l.replace(/^[{}()\s*•·\-–—_.|:;\[\]]+/, "");
  return !t || t.length < 2 || CSS_DECL.test(t) || /^#[\w-]+\s*$/.test(t);
};

// cuvinte care introduc o sectiune/heading
const HEAD_WORD = /^(caracteristici(?:\s+[\wăâîșț-]+){0,4}|avantajele?(?:\s+[\wăâîșț-]+){0,4}|beneficii|date tehnice|specifica[țţ]ii(?:\s+tehnice)?|detalii tehnice|dimensiuni(?:\s+\w+){0,2}|con[țţ]inut\w*(?:\s+[\wăâîșț-]+){0,3}|con[țţ]ine|contine|montaj|instalare|între[țţ]inere|intretinere|garantie|garan[țţ]ie|observa[țţ]ii|aten[țţ]ie|atentie|descriere|recomand[aă]ri|mod de (?:utilizare|folosire|montaj|func[țţ]ionare)|parametri|performan[țţ]e|documente|accesorii incluse|dot[aă]ri|compozi[țţ]ie|tehnologie|func[țţ]ii|kit(?:\s+[\wăâîșț-]+){0,3}|se livreaz[aă](?:\s+\w+){0,3}|livrare|ambalare|utilizare|alimentare)/i;

// "Key: value" — cheie scurta, valoare rezonabila
const KV = /^([^:⟦|]{3,50}?)\s*[:=]\s*(.{1,130})$/;

function kvPairsIn(line) {
  return (line.match(/[^.:;|]{3,45}:\s*[^.:;]{1,110}(?=(?:[.;]\s|$))/g) || []).length;
}

function clean(desc) {
  const docs = []; // [[text,url]] -> coloana documents
  const specs = []; // [{k,v}] -> coloana specs
  const out = []; // {t:'p'|'h'|'li'|'row', ...}
  const seen = new Set(); // dedupe paragrafe/iteme identice
  let inListSection = false;
  let pendingRow = null; // celule de tabel accumulate peste mai multe linii
  let inTableCtx = false; // suntem intr-un tabel: textul urmator intra in celula curenta

  const emit = (o) => {
    if (o.t === "spec") {
      // spec-urile merg in coloana specs + apar ca item de lista in descriere (ca la totalwater)
      const key = `s${o.k}=${o.v}`;
      if (seen.has(key)) return;
      seen.add(key);
      specs.push({ k: o.k, v: o.v });
      out.push({ t: "li", v: `${o.k}: ${o.v}` });
      return;
    }
    const key = o.t === "row" ? `r${o.cells.join("|")}` : `${o.t}${o.v}`.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(o);
  };

  const flushRow = () => {
    if (pendingRow && pendingRow.length) emit({ t: "row", cells: pendingRow.filter(Boolean) });
    pendingRow = null;
  };

  const emitPart = (p, asList) => {
    p = p.trim().replace(/^[-•·*–—]\s*/, "").trim();
    if (!p || isJunk(p)) return;
    const kv = p.match(KV);
    if (kv && HEAD_WORD.test(kv[1].trim())) {
      emit({ t: "h", v: kv[1].trim() });
      inListSection = true;
      emitPart(kv[2], asList);
      return;
    }
    if (kv && p.length <= 170 && !/^https?/i.test(kv[2]) && !/^(nota|aten|vezi|click|aici)/i.test(kv[1].trim())) {
      const k = kv[1].trim(), v = kv[2].trim().replace(/[.;]+$/, "");
      emit({ t: "spec", k, v });
      return;
    }
    emit({ t: asList ? "li" : "p", v: p });
  };

  const pushText = (text) => {
    for (const seg of text.split(/\n/)) {
      let raw = stripInlineJunk(seg);
      if (isJunk(raw)) continue;
      // atribute pipe-joined: "Detalii tehnice:Alimentare:230|Detalii tehnice:Greutate:10"
      if (raw.includes("|") && !raw.includes("⑆")) {
        const segs = raw.split("|").map((s) => s.trim()).filter(Boolean);
        if (segs.length >= 2 && segs.every((s) => /^[^:]+:\s*[^:]+:/.test(s) || /^[^:]+:\s*\S/.test(s))) {
          for (const s of segs) {
            const inner = s.replace(/^[^:]+:\s*/, ""); // scoate prefixul repetat "Detalii tehnice:"
            const src = inner.includes(":") ? inner : s;
            const kv = src.match(KV);
            if (kv) emit({ t: "spec", k: kv[1].trim(), v: kv[2].trim().replace(/[.;]+$/, "") });
            else emitPart(src, false);
          }
          continue;
        }
      }
      // separa proza de dinaintea unui header mid-line: "text. Caracteristici X: rest"
      const hm = raw.match(/^(.*?[.;:!?)]\s+)?([A-ZĂÎȘȚÂ][^.]{0,90}?):\s+(.+)$/s);
      if (hm && HEAD_WORD.test(hm[2])) {
        if (hm[1] && stripInlineJunk(hm[1])) emit({ t: "p", v: stripInlineJunk(hm[1]) });
        emit({ t: "h", v: hm[2].trim() });
        inListSection = true;
        pushText(hm[3]);
        continue;
      }
      // linie care e doar header
      if (!raw.includes(":") || raw.endsWith(":")) {
        const h = raw.replace(/:\s*$/, "");
        if (HEAD_WORD.test(h) && h.length <= 90) {
          emit({ t: "h", v: h });
          inListSection = true;
          continue;
        }
      }
      // secventa de perechi "Cheie: valoare. Cheie2: valoare2." -> spec-uri (inainte de dash-split)
      if (kvPairsIn(raw) >= 2) {
        const parts = raw.split(/(?<=[.;])\s+(?=[A-ZĂÎȘȚÂ0-9][^:]{2,45}:\s*)/).map((s) => s.trim()).filter(Boolean);
        for (const p of parts) emitPart(p, false);
        continue;
      }
      // split pe " - " (liniuta cu spatii) cand e enumeratie
      const dashParts = raw.split(/\s+-\s+/).map((s) => s.trim()).filter(Boolean);
      if (dashParts.length >= 2 && (inListSection || /^[-•·*–—]/.test(raw) || dashParts.length >= 3)) {
        for (const p of dashParts) emitPart(p, true);
        continue;
      }
      emitPart(raw, /^[-•·*–—]/.test(raw));
    }
  };

  for (const raw0 of htmlToLines(desc)) {
    if (raw0 === "⏎") { flushRow(); continue; }
    if (raw0 === "⏏") { flushRow(); inTableCtx = false; continue; }
    if (isJunk(raw0)) continue;
    // extrage link-urile de documente de pe linie
    const raw = raw0.replace(/⟦([^|]*)\|([^\]]+)⟧/g, (m, t, u) => { docs.push([t.trim() || "Document", u]); return ""; }).trim();
    if (!raw) continue;
    // celule de tabel vechi (⑆ = <td>/<th>); pot veni cate una pe linie sau gol (<td><p>x)
    if (raw.includes("⑆")) {
      inTableCtx = true;
      if (!pendingRow) pendingRow = [];
      const segs = raw.split("⑆");
      const first = stripInlineJunk(segs[0] ?? "");
      if (first) pendingRow.push(stripInlineJunk(first));
      for (const s of segs.slice(1)) pendingRow.push(stripInlineJunk(s.replace(/^[|\s]+/, "")));
      continue;
    }
    // in interiorul unui tabel, textul fara marker continua celula curenta
    if (inTableCtx && pendingRow) {
      const t = stripInlineJunk(raw);
      if (t) {
        if (pendingRow.length === 0) pendingRow.push(t);
        else pendingRow[pendingRow.length - 1] += (pendingRow[pendingRow.length - 1] ? " " : "") + t;
      }
      continue;
    }
    flushRow();
    pushText(raw);
  }
  flushRow();

  // construieste HTML (spec-urile si doc-urile NU intra in descriere — merg in coloane separate)
  let html = "", inUl = false, inTable = false, tableFirstRow = false;
  const closeAll = () => {
    if (inUl) { html += "</ul>"; inUl = false; }
    if (inTable) { html += "</tbody></table>"; inTable = false; }
  };
  for (const o of out) {
    if (o.t === "row") {
      if (inUl) { html += "</ul>"; inUl = false; }
      if (!inTable) { html += `<table class="specs"><tbody>`; inTable = true; tableFirstRow = true; }
      const tag = tableFirstRow ? "th" : "td";
      html += `<tr>${o.cells.map((c) => `<${tag}>${esc(c)}</${tag}>`).join("")}</tr>`;
      tableFirstRow = false;
    } else if (o.t === "li") {
      if (inTable) { html += "</tbody></table>"; inTable = false; }
      if (!inUl) { html += "<ul>"; inUl = true; }
      html += `<li>${esc(o.v)}</li>`;
    } else {
      closeAll();
      html += o.t === "h" ? `<h3>${esc(o.v)}</h3>` : `<p>${esc(o.v)}</p>`;
    }
  }
  closeAll();

  const documents = [];
  const seenDocs = new Set();
  for (const [t, u] of docs) {
    if (seenDocs.has(u)) continue;
    seenDocs.add(u);
    const label = /^desc[aă]rca/i.test(t) ? t.replace(/^desc[aă]rca[țţt]?i?\s*/i, "") : t;
    documents.push({ label: label || "Document", url: u });
  }
  return { html, specs, documents };
}

const c = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await c.connect();
const q = IDS?.length
  ? `SELECT id, name, description FROM products WHERE id = ANY('{${IDS.join(",")}}')`
  : `SELECT id, name, description FROM products WHERE is_active=1 AND description IS NOT NULL AND description <> '' ORDER BY id ${LIMIT ? `LIMIT ${LIMIT}` : ""}`;
const { rows } = await c.query(q);
console.log(`Produse de procesat: ${rows.length}${DRY ? " (DRY-RUN)" : ""}`);

let changed = 0, errors = 0;
for (const row of rows) {
  try {
    const { html, specs, documents } = clean(row.description);
    if (DRY) {
      console.log(`\n${"=".repeat(70)}\n#${row.id} ${row.name.slice(0, 60)}\n--- INAINTE (${row.description.length} chars) ---\n${row.description.slice(0, 350)}\n--- DUPA ---\n${html.slice(0, 1200)}\n--- SPECS (${specs.length}) ---\n${specs.slice(0, 10).map(s => `${s.k}: ${s.v}`).join(" | ")}\n--- DOCS (${documents.length}) ---\n${documents.map(d => `${d.label} -> ${d.url.slice(0, 60)}`).join("\n")}`);
    } else {
      await c.query("UPDATE products SET description=$1, specs=$2::jsonb, documents=$3::jsonb WHERE id=$4", [html, JSON.stringify(specs), JSON.stringify(documents), row.id]);
      changed++;
    }
  } catch (e) {
    errors++;
    console.error(`#${row.id} EROARE: ${e.message}`);
  }
}
console.log(`\nGata: ${changed} actualizate, ${errors} erori, ${rows.length} total.`);
await c.end();
